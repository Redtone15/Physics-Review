[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$BaselineUrl,
  [Parameter(Mandatory = $true)][string]$AfterUrl,
  [string]$EdgePath = ""
)

$ErrorActionPreference = "Stop"
$script:CdpSocket = $null
$script:CdpNextId = 0

function Get-EdgePath {
  if ($EdgePath) { return (Resolve-Path -LiteralPath $EdgePath).Path }
  foreach ($c in @(
    (Join-Path ${env:ProgramFiles(x86)} "Microsoft\Edge\Application\msedge.exe"),
    (Join-Path $env:ProgramFiles "Microsoft\Edge\Application\msedge.exe"),
    (Join-Path $env:LOCALAPPDATA "Microsoft\Edge\Application\msedge.exe")
  )) { if ($c -and (Test-Path -LiteralPath $c)) { return $c } }
  throw "Edge not found."
}
function Get-FreePort {
  $l = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 0)
  $l.Start(); $p = ([System.Net.IPEndPoint]$l.LocalEndpoint).Port; $l.Stop(); return $p
}
function Receive-CdpMessage {
  param([int]$TimeoutMs = 30000)
  $ms = New-Object System.IO.MemoryStream
  $buf = New-Object byte[] 131072
  $cts = New-Object System.Threading.CancellationTokenSource
  $cts.CancelAfter($TimeoutMs)
  try {
    do {
      $seg = New-Object System.ArraySegment[byte](, $buf)
      $t = $script:CdpSocket.ReceiveAsync($seg, $cts.Token)
      $t.GetAwaiter().GetResult()
      $r = $t.Result
      if ($r.MessageType -eq [System.Net.WebSockets.WebSocketMessageType]::Close) { throw "CDP closed" }
      $ms.Write($buf, 0, $r.Count)
    } while (-not $r.EndOfMessage)
    return ([System.Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json)
  } finally { $cts.Dispose(); $ms.Dispose() }
}
function Invoke-Cdp {
  param([Parameter(Mandatory = $true)][string]$Method, [hashtable]$Params = @{})
  $script:CdpNextId += 1
  $id = $script:CdpNextId
  $payload = @{ id = $id; method = $Method; params = $Params } | ConvertTo-Json -Depth 20 -Compress
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
  $seg = New-Object System.ArraySegment[byte](, $bytes)
  $script:CdpSocket.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [System.Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null
  while ($true) {
    $msg = Receive-CdpMessage
    if ($msg.id -eq $id) {
      if ($msg.error) { throw "CDP $Method failed: $($msg.error | ConvertTo-Json -Compress)" }
      return $msg.result
    }
  }
}
function Wait-CdpEvent {
  param([Parameter(Mandatory = $true)][string]$Method, [int]$TimeoutMs = 60000)
  $watch = [System.Diagnostics.Stopwatch]::StartNew()
  while ($watch.ElapsedMilliseconds -lt $TimeoutMs) {
    $msg = Receive-CdpMessage -TimeoutMs ([Math]::Max(1, $TimeoutMs - [int]$watch.ElapsedMilliseconds))
    if ($msg.method -eq $Method) { return $msg }
  }
  throw "Timeout waiting for $Method"
}
function Invoke-PageScript {
  param([Parameter(Mandatory = $true)][string]$Expression)
  $r = Invoke-Cdp -Method "Runtime.evaluate" -Params @{ expression = $Expression; awaitPromise = $true; returnByValue = $true }
  if ($r.exceptionDetails) { throw "Page script failed: $($r.exceptionDetails | ConvertTo-Json -Compress)" }
  return $r.result.value
}
function Get-Hash {
  param([Parameter(Mandatory = $true)][string]$Text)
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($Text)
  $sha = [System.Security.Cryptography.SHA256]::Create()
  try { return ([System.BitConverter]::ToString($sha.ComputeHash($bytes)) -replace "-", "").ToLowerInvariant() }
  finally { $sha.Dispose() }
}

# Remove the readiness marker from every element before hashing so that the two
# snapshot variants (global marker vs per-chapter marker) can be compared.
$hashScript = @'
(async function () {
  "use strict";
  if (window.PR_RENDER && typeof window.PR_RENDER.whenComplete === "function") {
    await new Promise(function (resolve) { window.PR_RENDER.whenComplete(resolve); });
  } else {
    await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
  }
  var clone = document.getElementById("content").cloneNode(true);
  var marked = clone.querySelectorAll("[data-math-rendered]").length;
  var found = clone.querySelectorAll("*[data-math-rendered]");
  for (var i = 0; i < found.length; i += 1) found[i].removeAttribute("data-math-rendered");
  clone.removeAttribute("data-math-rendered");
  return {
    withMarkersSha: null,
    withoutMarkersHtml: clone.outerHTML.replace(/>\s+</g, "><"),
    markedElements: marked
  };
}());
'@

function Measure-Url {
  param([string]$Url)
  # Navigate via CDP to be safe with file:// paths.
  Invoke-Cdp -Method "Page.navigate" -Params @{ url = $Url } | Out-Null
  Wait-CdpEvent -Method "Page.loadEventFired" | Out-Null
  $res = Invoke-PageScript -Expression $hashScript
  return [ordered]@{
    url = $Url
    markedElements = $res.markedElements
    withoutMarkersSha256 = (Get-Hash $res.withoutMarkersHtml)
    withoutMarkersBytes = [System.Text.Encoding]::UTF8.GetByteCount($res.withoutMarkersHtml)
  }
}

$exe = Get-EdgePath
$port = Get-FreePort
$profile = Join-Path $env:TEMP ("pr-perf-equiv-" + [Guid]::NewGuid().ToString("N"))
$args = @(
  "--headless=new", "--no-first-run", "--no-default-browser-check",
  "--disable-extensions", "--remote-debugging-port=$port",
  "--user-data-dir=$profile", "about:blank"
)
$proc = Start-Process -FilePath $exe -ArgumentList $args -PassThru
try {
  $ws = $null
  for ($i = 0; $i -lt 100; $i += 1) {
    try {
      $list = Invoke-RestMethod -Uri "http://127.0.0.1:$port/json/list" -TimeoutSec 2
      $page = $list | Where-Object { $_.type -eq "page" } | Select-Object -First 1
      if ($page) { $ws = $page.webSocketDebuggerUrl; break }
    } catch { Start-Sleep -Milliseconds 100 }
  }
  if (-not $ws) { throw "Could not connect to Edge CDP." }
  $script:CdpSocket = New-Object System.Net.WebSockets.ClientWebSocket
  [void]$script:CdpSocket.ConnectAsync([Uri]$ws, [System.Threading.CancellationToken]::None).GetAwaiter().GetResult()
  Invoke-Cdp -Method "Page.enable" | Out-Null
  Invoke-Cdp -Method "Runtime.enable" | Out-Null

  $base = Measure-Url -Url $BaselineUrl
  $after = Measure-Url -Url $AfterUrl

  $result = [ordered]@{
    generatedAt = (Get-Date).ToString("o")
    normalization = "clone #content, remove all data-math-rendered attributes, outerHTML.replace(/>\\s+</g,'><'), SHA-256 UTF-8"
    baseline = $base
    after = $after
    equivalent = ($base.withoutMarkersSha256 -eq $after.withoutMarkersSha256)
  }
  $result | ConvertTo-Json -Depth 8
} finally {
  if ($script:CdpSocket) { try { $script:CdpSocket.Dispose() } catch {} }
  if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }
  if (Test-Path $profile) { Remove-Item -Recurse -Force $profile -ErrorAction SilentlyContinue }
}
