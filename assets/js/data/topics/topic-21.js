window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-21"] = {
  "id": "topic-21",
  "number": 21,
  "title": "Alternating currents",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "An alternating current reverses its direction periodically; a sinusoidal quantity is written $x=x_0\\sin\\omega t$ with $\\omega=2\\pi f=\\frac{2\\pi}{T}$.",
    "For a sinusoidal supply $I_{\\text{rms}}=\\frac{I_0}{\\sqrt{2}}$ and $V_{\\text{rms}}=\\frac{V_0}{\\sqrt{2}}$; the r.m.s. value gives the same mean power in a resistor as a steady direct current.",
    "The mean power in a resistor is $P=\\frac{1}{2}I_0^{\\,2}R=I_{\\text{rms}}^{\\,2}R$, which is half the maximum power.",
    "A diode conducts only when forward biased, so a single diode gives half-wave rectification and a bridge of four diodes gives full-wave rectification.",
    "Full-wave rectification reverses the negative half-cycles instead of removing them, so the ripple frequency is twice the supply frequency.",
    "A capacitor in parallel with the load charges to the peak voltage and discharges through the load between peaks, reducing the ripple.",
    "A larger capacitance or a larger load resistance increases the time constant $RC$, slows the discharge and gives smoother output."
  ],
  "subtopics": [
    {
      "id": "t21-1",
      "number": "21.1",
      "title": "Characteristics of alternating currents",
      "blocks": [
        {
          "type": "p",
          "text": "An alternating current changes direction periodically, so its value is positive for part of each cycle and negative for the rest. A sinusoidal current or voltage is described by its peak value, its period or frequency, and its root-mean-square value."
        },
        {
          "type": "def",
          "term": "Alternating current",
          "text": "A current that reverses its direction periodically, so that it is positive for part of each cycle and negative for the rest."
        },
        {
          "type": "def",
          "term": "Peak value",
          "text": "The maximum magnitude $I_0$ or $V_0$ of an alternating current or voltage, measured from zero to the crest of the waveform."
        },
        {
          "type": "def",
          "term": "Root-mean-square value",
          "text": "The steady direct current or potential difference that would dissipate the same mean power in a resistor as the alternating quantity; it is the square root of the mean of the squares of the instantaneous values."
        },
        {
          "type": "formula",
          "tex": "I_{\\text{rms}}=\\frac{I_0}{\\sqrt{2}},\\qquad V_{\\text{rms}}=\\frac{V_0}{\\sqrt{2}}",
          "label": "r.m.s. values of a sinusoidal current and voltage",
          "units": "\\mathrm{A},\\;\\mathrm{V}"
        },
        {
          "type": "formula",
          "tex": "P_{\\text{mean}}=\\frac{1}{2}I_0^{\\,2}R=I_{\\text{rms}}^{\\,2}R=\\frac{V_{\\text{rms}}^{\\,2}}{R}",
          "label": "Mean power in a resistor",
          "units": "\\mathrm{W}"
        },
        {
          "type": "formula",
          "tex": "x=x_0\\sin\\omega t,\\qquad \\omega=2\\pi f=\\frac{2\\pi}{T}",
          "label": "Sinusoidal alternating quantity",
          "units": "\\omega\\ \\mathrm{in\\ rad\\,s^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "The mean value of an alternating current over a complete cycle is zero, so it cannot describe the heating effect.",
            "The r.m.s. value of a sinusoidal quantity is $\\frac{1}{\\sqrt{2}}$ of its peak value.",
            "The mean power in a resistor is half the maximum power: $P_{\\text{mean}}=\\frac{1}{2}I_0^{\\,2}R$.",
            "The peak-to-peak value of an alternating quantity is twice its peak value.",
            "A supply quoted as $230\\,\\mathrm{V}$ r.m.s. has a peak value of about $325\\,\\mathrm{V}$.",
            "Power in a resistor is always positive because $P=I^2R$, and it reaches a maximum twice per cycle.",
            "The r.m.s. relations apply to sinusoidal quantities; a non-sinusoidal waveform requires the general definition from the mean of $I^2$."
          ]
        },
        {
          "type": "p",
          "text": "An oscilloscope displays the alternating voltage. The peak value is read from the centre line to the highest point using the voltage scale, and the period is read from the time-base setting over one complete cycle, giving $f=\\frac{1}{T}$."
        },
        {
          "type": "table",
          "head": [
            "Symbol",
            "Quantity",
            "SI unit"
          ],
          "rows": [
            [
              "$I_0$",
              "peak current",
              "$\\mathrm{A}$"
            ],
            [
              "$I_{\\text{rms}}$",
              "r.m.s. current",
              "$\\mathrm{A}$"
            ],
            [
              "$V_0$",
              "peak voltage",
              "$\\mathrm{V}$"
            ],
            [
              "$V_{\\text{rms}}$",
              "r.m.s. voltage",
              "$\\mathrm{V}$"
            ],
            [
              "$T$",
              "period",
              "$\\mathrm{s}$"
            ],
            [
              "$f$",
              "frequency",
              "$\\mathrm{Hz}$"
            ],
            [
              "$\\omega$",
              "angular frequency",
              "$\\mathrm{rad\\,s^{-1}}$"
            ],
            [
              "$P$",
              "power",
              "$\\mathrm{W}$"
            ],
            [
              "$R$",
              "resistance",
              "$\\Omega$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t21-2",
      "number": "21.2",
      "title": "Rectification and smoothing",
      "blocks": [
        {
          "type": "p",
          "text": "Rectification converts an alternating current into a current that flows in one direction only through the load. The output is a varying direct current rather than a steady one."
        },
        {
          "type": "def",
          "term": "Rectification",
          "text": "The conversion of an alternating current into a current that flows in one direction only through the load."
        },
        {
          "type": "def",
          "term": "Half-wave rectification",
          "text": "Rectification with a single diode in series with the load, so that current flows only during the half-cycles in which the diode is forward biased."
        },
        {
          "type": "def",
          "term": "Full-wave rectification",
          "text": "Rectification in which both half-cycles drive current through the load in the same direction, usually by means of a bridge of four diodes."
        },
        {
          "type": "formula",
          "tex": "f_{\\text{out}}=2f",
          "label": "Ripple frequency of a full-wave rectified output",
          "units": "\\mathrm{Hz}"
        },
        {
          "type": "facts",
          "items": [
            "A diode conducts when forward biased and passes negligible current when reverse biased, so it allows current through the load in one direction only.",
            "A single diode in series with the load gives half-wave rectification: current flows in one half-cycle and is zero in the other.",
            "A bridge rectifier uses four diodes; in each half-cycle two diagonally opposite diodes conduct and the other two are reverse biased.",
            "The current through the load of a bridge rectifier is in the same direction in both half-cycles.",
            "The output of a half-wave rectifier has gaps of zero current between the conducting half-cycles.",
            "A full-wave rectified output has twice the ripple frequency of the supply.",
            "Diodes are treated as ideal in rectification discussions: zero resistance when conducting and infinite resistance when reverse biased."
          ]
        },
        {
          "type": "table",
          "head": [
            "Feature",
            "Half-wave",
            "Full-wave bridge"
          ],
          "rows": [
            [
              "Diodes",
              "one",
              "four"
            ],
            [
              "Output during negative half-cycle",
              "zero",
              "positive"
            ],
            [
              "Ripple frequency",
              "$f$",
              "$2f$"
            ],
            [
              "Part of supply cycle used",
              "one half",
              "both halves"
            ]
          ]
        },
        {
          "type": "p",
          "text": "In a bridge rectifier the alternating supply is connected across one diagonal of the diode network and the load across the other. All diodes point towards the positive output terminal, so the current through the load always has the same direction."
        },
        {
          "type": "facts",
          "items": [
            "The conducting pair of diodes changes every half-cycle, so the current through the load keeps the same direction.",
            "The output peak is slightly below the supply peak because of the forward voltage drop across two conducting diodes.",
            "A diode must withstand a reverse voltage equal to the peak supply voltage without conducting."
          ]
        },
        {
          "type": "p",
          "text": "A smoothing capacitor connected in parallel with the load reduces the variation of the rectified output. The capacitor stores charge at the peaks and delivers it to the load between peaks."
        },
        {
          "type": "def",
          "term": "Smoothing",
          "text": "The reduction of the ripple in a rectified output by a capacitor connected in parallel with the load, which charges at the peaks and discharges through the load between them."
        },
        {
          "type": "formula",
          "tex": "V=V_0e^{-t/RC}",
          "label": "Discharge of the smoothing capacitor through the load",
          "units": "\\mathrm{V}"
        },
        {
          "type": "formula",
          "tex": "\\tau=RC",
          "label": "Time constant of the smoothing circuit",
          "units": "\\mathrm{s}"
        },
        {
          "type": "facts",
          "items": [
            "The smoothing capacitor is connected in parallel with the load, not in series.",
            "The capacitor charges to the peak voltage when the rectified output rises, then discharges through the load when the output falls.",
            "The diode is reverse biased while the capacitor voltage exceeds the supply voltage, so the capacitor cannot discharge back through the supply.",
            "The output is a direct voltage with a small ripple; a smaller ripple means a steadier supply.",
            "A larger capacitance or a larger load resistance increases the time constant $RC$ and reduces the ripple.",
            "A larger load current discharges the capacitor faster and increases the ripple.",
            "Full-wave rectification is easier to smooth than half-wave rectification because the interval between peaks is $\\frac{T}{2}$ rather than $T$.",
            "Good smoothing requires $RC$ to be much larger than the time between successive peaks."
          ]
        },
        {
          "type": "p",
          "text": "The smoothed output rises with each peak of the rectified input and decays exponentially between peaks. The minimum output occurs just before the next peak, and the difference between the maximum and minimum values is the ripple voltage."
        },
        {
          "type": "table",
          "head": [
            "Change",
            "Time constant",
            "Ripple"
          ],
          "rows": [
            [
              "Increase capacitance $C$",
              "increases",
              "decreases"
            ],
            [
              "Increase load resistance $R$",
              "increases",
              "decreases"
            ],
            [
              "Increase load current",
              "effectively decreases",
              "increases"
            ],
            [
              "Use full-wave rectification",
              "interval between peaks halves",
              "decreases"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "The capacitor must have a working voltage at least equal to the peak voltage of the rectified output.",
            "A larger capacitance stores more charge for the same voltage, so the output falls less between peaks.",
            "The smoothed output is a direct level with a small alternating component, not a perfectly constant voltage."
          ]
        }
      ]
    }
  ]
};
