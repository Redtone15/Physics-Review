window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-08"] = {
  "id": "topic-08",
  "number": 8,
  "title": "Superposition",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "The principle of superposition states that the resultant displacement at a point is the vector sum of the displacements of the individual waves.",
    "A stationary wave is formed by two progressive waves of the same frequency travelling in opposite directions; nodes and antinodes are fixed, with adjacent nodes separated by $\\lambda/2$.",
    "For a string fixed at both ends, $f_n = nv/2L$; a pipe closed at one end has fundamental frequency $v/4L$ and only odd harmonics.",
    "Diffraction is the spreading of waves at a gap or around an edge, and is most marked when the wavelength is comparable to the size of the gap or obstacle.",
    "Stable two-source interference requires coherent sources, which have the same frequency and a constant phase difference; the fringe spacing is $x = \\lambda D/a$.",
    "A diffraction grating produces sharp maxima at angles given by $d\\sin\\theta = n\\lambda$, with $d = 1/N$ for $N$ lines per metre."
  ],
  "subtopics": [
    {
      "id": "t08-1",
      "number": "8.1",
      "title": "Stationary waves",
      "blocks": [
        {
          "type": "p",
          "text": "When two identical progressive waves travel in opposite directions through the same region, their superposition produces a stationary wave. The pattern does not travel along the medium: points of zero amplitude, the nodes, and points of maximum amplitude, the antinodes, remain at fixed positions."
        },
        {
          "type": "def",
          "term": "Principle of superposition",
          "text": "When two or more waves meet at a point, the resultant displacement at that point is the vector sum of the displacements that each wave would produce there on its own."
        },
        {
          "type": "def",
          "term": "Stationary wave",
          "text": "A stationary wave is a wave pattern formed by two progressive waves of the same frequency and speed travelling in opposite directions through the same region, in which nodes and antinodes remain at fixed positions."
        },
        {
          "type": "formula",
          "tex": "\\lambda_n = \\frac{2L}{n},\\qquad f_n = \\frac{nv}{2L}",
          "label": "Harmonics on a string fixed at both ends",
          "units": "[f] = \\mathrm{Hz},\\; [L] = \\mathrm{m},\\; [v] = \\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "Adjacent nodes are separated by $\\lambda/2$; the distance from a node to the nearest antinode is $\\lambda/4$.",
            "All particles between two adjacent nodes oscillate in phase; particles on either side of a node oscillate in antiphase.",
            "The amplitude of a particle in a stationary wave varies with its position, from zero at a node to a maximum at an antinode.",
            "A stationary wave does not transfer energy along the medium; energy is stored in the oscillating particles between the nodes."
          ]
        },
        {
          "type": "facts",
          "items": [
            "A stationary wave is produced when a progressive wave is reflected back on itself, so that the incident and reflected waves have the same frequency and travel in opposite directions.",
            "Reflection at a fixed end produces a phase change of $\\pi$, so a node forms at the fixed end; reflection at a free end produces no phase change, so an antinode forms there.",
            "Stationary waves can be demonstrated with microwaves reflected from a metal plate, with a stretched string, and with air columns in tubes.",
            "For a pipe closed at one end the fundamental wavelength is $4L$ and the fundamental frequency is $v/4L$; only odd harmonics occur. For a pipe open at both ends the wavelengths are $2L/n$."
          ]
        },
        {
          "type": "p",
          "text": "A progressive wave carries energy through the medium and its crests move; every particle oscillates with the same amplitude. A stationary wave confines energy, has fixed nodes, and its particles oscillate with amplitudes that depend on position."
        },
        {
          "type": "table",
          "head": [
            "Property",
            "Progressive wave",
            "Stationary wave"
          ],
          "rows": [
            [
              "Energy transfer",
              "transferred along the medium",
              "no net transfer along the medium"
            ],
            [
              "Amplitude",
              "same for all particles",
              "zero at nodes, maximum at antinodes"
            ],
            [
              "Phase",
              "varies continuously along the wave",
              "constant between adjacent nodes"
            ],
            [
              "Pattern",
              "crests and troughs move forward",
              "nodes and antinodes stay fixed"
            ]
          ]
        }
      ]
    },
    {
      "id": "t08-2",
      "number": "8.2",
      "title": "Diffraction",
      "blocks": [
        {
          "type": "def",
          "term": "Diffraction",
          "text": "Diffraction is the spreading of a wave as it passes through a gap or around the edge of an obstacle, so that energy reaches regions beyond the geometrical shadow."
        },
        {
          "type": "p",
          "text": "Diffraction occurs for every wave and at every aperture; its size depends on the ratio of the wavelength to the width of the gap or obstacle. When the wavelength is comparable to the gap width the spreading is pronounced, and when the wavelength is much smaller the wave travels almost in straight lines."
        },
        {
          "type": "facts",
          "items": [
            "Sound waves have long wavelengths and diffract appreciably around doors, walls and hills; light has a very short wavelength and its diffraction is only noticeable at narrow slits or fine edges.",
            "Narrowing the gap increases the angular spread of the diffracted wave; widening the gap makes the beam more nearly straight.",
            "Radio waves diffract around hills and buildings, which allows reception where there is no direct line of sight.",
            "Diffraction does not change the frequency or the wavelength of a wave; it redistributes the energy over a wider range of directions."
          ]
        },
        {
          "type": "p",
          "text": "Diffraction of light at a single slit produces a central maximum that is the brightest and the widest part of the pattern, flanked by weaker subsidiary maxima of about half the width. Monochromatic light gives a pattern of alternate bright and dark bands; white light gives a central white fringe with coloured fringes on each side."
        },
        {
          "type": "formula",
          "tex": "\\sin\\theta \\approx \\frac{\\lambda}{b}",
          "label": "Angular position of the first minimum of a single slit",
          "units": "[\\theta] = \\mathrm{rad},\\; [\\lambda] = \\mathrm{m},\\; [b] = \\mathrm{m}"
        },
        {
          "type": "table",
          "head": [
            "Gap width relative to wavelength",
            "Diffraction observed"
          ],
          "rows": [
            [
              "$b \\approx \\lambda$",
              "wide spreading; pattern fills most of the region beyond the gap"
            ],
            [
              "$b \\gg \\lambda$",
              "narrow spreading; the wave travels almost straight through"
            ],
            [
              "$b \\ll \\lambda$",
              "the gap behaves almost as a point source of circular waves"
            ]
          ]
        }
      ]
    },
    {
      "id": "t08-3",
      "number": "8.3",
      "title": "Interference",
      "blocks": [
        {
          "type": "def",
          "term": "Interference",
          "text": "Interference is the superposition of two or more waves at a point, giving a resultant displacement whose amplitude depends on the phase difference between the waves."
        },
        {
          "type": "def",
          "term": "Coherence",
          "text": "Two waves are coherent when they have the same frequency and a constant phase difference; coherent sources therefore produce a stable interference pattern."
        },
        {
          "type": "formula",
          "tex": "\\Delta x = n\\lambda \\quad \\text{or} \\quad \\Delta x = \\left(n + \\tfrac{1}{2}\\right)\\lambda",
          "label": "Path difference for constructive and destructive interference",
          "units": "[\\Delta x] = \\mathrm{m},\\; [\\lambda] = \\mathrm{m},\\; n = 0,\\,1,\\,2,\\,\\ldots"
        },
        {
          "type": "formula",
          "tex": "x = \\frac{\\lambda D}{a}",
          "label": "Fringe spacing in two-source interference",
          "units": "[x] = \\mathrm{m},\\; [\\lambda] = \\mathrm{m},\\; [D] = \\mathrm{m},\\; [a] = \\mathrm{m}"
        },
        {
          "type": "p",
          "text": "In a Young double-slit arrangement, light from a single slit falls on two close parallel slits, which then act as coherent sources. The two sets of waves overlap and produce alternate bright and dark fringes on a screen, with a bright fringe where the path difference is a whole number of wavelengths."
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
              "$a$",
              "separation of the two slits",
              "$\\mathrm{m}$"
            ],
            [
              "$D$",
              "distance from the slits to the screen",
              "$\\mathrm{m}$"
            ],
            [
              "$x$",
              "fringe spacing",
              "$\\mathrm{m}$"
            ],
            [
              "$\\lambda$",
              "wavelength",
              "$\\mathrm{m}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Fringe spacing increases with wavelength and with the slit-to-screen distance, and decreases as the slit separation increases.",
            "Two independent light sources are not coherent, because their phase difference changes rapidly and the pattern shifts too fast to be observed.",
            "A monochromatic source gives fringes of a single colour; white light gives a white central fringe with coloured fringes on both sides, because the fringe spacing depends on wavelength.",
            "The condition for a stable pattern is that the path difference stays constant during observation."
          ]
        }
      ]
    },
    {
      "id": "t08-4",
      "number": "8.4",
      "title": "The diffraction grating",
      "blocks": [
        {
          "type": "def",
          "term": "Diffraction grating",
          "text": "A diffraction grating is a device with a large number of equally spaced parallel slits or lines, which diffracts transmitted light into narrow maxima at angles determined by the slit spacing and the wavelength."
        },
        {
          "type": "formula",
          "tex": "d\\sin\\theta = n\\lambda",
          "label": "Diffraction grating equation",
          "units": "[d] = \\mathrm{m},\\; [\\theta] = \\mathrm{rad},\\; [\\lambda] = \\mathrm{m},\\; n = 0,\\,1,\\,2,\\,\\ldots"
        },
        {
          "type": "formula",
          "tex": "d = \\frac{1}{N}",
          "label": "Grating spacing from the line density",
          "units": "[N] = \\mathrm{m^{-1}},\\; [d] = \\mathrm{m}"
        },
        {
          "type": "p",
          "text": "The equation follows from the path difference between waves from adjacent slits, which is $d\\sin\\theta$. When that path difference is a whole number of wavelengths, waves from all the slits arrive in phase and a bright maximum is formed."
        },
        {
          "type": "facts",
          "items": [
            "A grating produces much sharper maxima than two slits, because the superposition of many slits cancels the waves in all directions except those that satisfy the grating equation.",
            "The order $n = 0$ gives the central maximum at $\\theta = 0$, where all wavelengths overlap and the light is white for a white source.",
            "For higher orders the angle depends on wavelength, so white light is dispersed into spectra and violet is deviated less than red.",
            "The largest possible order satisfies $n_{max} = d/\\lambda$, because $\\sin\\theta$ cannot exceed 1.",
            "The slit spacing $d$ is the reciprocal of the number of lines per unit length; a grating marked with $N$ lines per metre has $d = 1/N$."
          ]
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
              "$d$",
              "spacing between adjacent slits",
              "$\\mathrm{m}$"
            ],
            [
              "$\\theta$",
              "angle of the maximum from the central axis",
              "$\\mathrm{rad}$"
            ],
            [
              "$n$",
              "order of the maximum",
              "dimensionless"
            ],
            [
              "$\\lambda$",
              "wavelength",
              "$\\mathrm{m}$"
            ],
            [
              "$N$",
              "line density",
              "$\\mathrm{m^{-1}}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "A grating is used to measure wavelength: the angles of the maxima are measured with a spectrometer and $\\lambda = d\\sin\\theta/n$ follows. The wider the grating, the narrower each maximum and the more precisely its angle can be located."
        }
      ]
    }
  ]
};
