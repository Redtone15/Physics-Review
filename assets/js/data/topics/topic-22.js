window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-22"] = {
  "id": "topic-22",
  "number": 22,
  "title": "Quantum physics",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Electromagnetic radiation is quantised into photons of energy $E=hf=\\frac{hc}{\\lambda}$ and momentum $p=\\frac{E}{c}=\\frac{h}{\\lambda}$.",
    "The photoelectric effect occurs only above a threshold frequency; the maximum kinetic energy of the emitted electrons is $E_{K(\\max)}=hf-\\Phi$.",
    "The stopping potential gives the maximum kinetic energy by $E_{K(\\max)}=eV_s$, and a graph of $E_{K(\\max)}$ against $f$ has gradient $h$.",
    "The de Broglie wavelength of a particle is $\\lambda=\\frac{h}{p}$, and electron diffraction confirms the wave nature of particles.",
    "Electrons in atoms occupy discrete energy levels, so atoms emit and absorb photons of energy equal to the difference between two levels.",
    "A line spectrum is characteristic of the element; emission lines are bright lines on a dark background and absorption lines are dark lines on a continuous spectrum."
  ],
  "subtopics": [
    {
      "id": "t22-1",
      "number": "22.1",
      "title": "Energy and momentum of a photon",
      "blocks": [
        {
          "type": "p",
          "text": "Electromagnetic radiation is emitted and absorbed in discrete packets called photons. The energy of a photon depends on the frequency of the radiation, and the intensity of a beam depends on the number of photons passing per unit area per unit time."
        },
        {
          "type": "def",
          "term": "Photon",
          "text": "A quantum of electromagnetic radiation, carrying energy $E=hf$ and momentum $p=\\frac{h}{\\lambda}$."
        },
        {
          "type": "def",
          "term": "Electronvolt",
          "text": "The energy gained by an electron when it moves through a potential difference of one volt: $1\\,\\mathrm{eV}=1.60\\times10^{-19}\\,\\mathrm{J}$."
        },
        {
          "type": "formula",
          "tex": "E=hf=\\frac{hc}{\\lambda}",
          "label": "Energy of a photon",
          "units": "\\mathrm{J}"
        },
        {
          "type": "formula",
          "tex": "p=\\frac{E}{c}=\\frac{h}{\\lambda}",
          "label": "Momentum of a photon",
          "units": "\\mathrm{kg\\,m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "N=\\frac{P}{hf}",
          "label": "Number of photons emitted per second by a source of power $P$",
          "units": "\\mathrm{s^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "$h=6.63\\times10^{-34}\\,\\mathrm{J\\,s}$ and $c=3.00\\times10^{8}\\,\\mathrm{m\\,s^{-1}}$.",
            "An energy in electronvolts is obtained by dividing the energy in joules by $1.60\\times10^{-19}$.",
            "A photon has zero rest mass and travels at the speed of light in a vacuum.",
            "The energy of a photon is proportional to its frequency and inversely proportional to its wavelength.",
            "The intensity of monochromatic radiation is proportional to the number of photons passing per unit area per unit time.",
            "Doubling the intensity of monochromatic light doubles the number of photons but does not change the energy of each photon.",
            "A photon of energy $E$ carries momentum $\\frac{E}{c}$, which accounts for radiation pressure."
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
              "$E$",
              "photon energy",
              "$\\mathrm{J}$"
            ],
            [
              "$h$",
              "Planck constant",
              "$\\mathrm{J\\,s}$"
            ],
            [
              "$f$",
              "frequency",
              "$\\mathrm{Hz}$"
            ],
            [
              "$\\lambda$",
              "wavelength",
              "$\\mathrm{m}$"
            ],
            [
              "$p$",
              "momentum",
              "$\\mathrm{kg\\,m\\,s^{-1}}$"
            ],
            [
              "$P$",
              "power",
              "$\\mathrm{W}$"
            ],
            [
              "$c$",
              "speed of light",
              "$\\mathrm{m\\,s^{-1}}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "A beam of power $P$ and frequency $f$ delivers $\\frac{P}{hf}$ photons per second. For a given power, radiation of higher frequency delivers fewer photons, each carrying more energy."
        }
      ]
    },
    {
      "id": "t22-2",
      "number": "22.2",
      "title": "Photoelectric effect",
      "blocks": [
        {
          "type": "p",
          "text": "When electromagnetic radiation of sufficiently high frequency strikes a metal surface, electrons are emitted from the surface. The effect provides direct evidence that light delivers energy in discrete quanta."
        },
        {
          "type": "def",
          "term": "Photoelectric effect",
          "text": "The emission of electrons from a metal surface when electromagnetic radiation of frequency above a threshold value is incident on it."
        },
        {
          "type": "def",
          "term": "Work function",
          "text": "The minimum energy required to remove an electron from the surface of a metal: $\\Phi=hf_0$."
        },
        {
          "type": "def",
          "term": "Threshold frequency",
          "text": "The lowest frequency of incident radiation that can cause photoelectric emission from a given metal surface."
        },
        {
          "type": "formula",
          "tex": "hf=\\Phi+E_{K(\\max)}",
          "label": "Einstein photoelectric equation",
          "units": "\\mathrm{J}"
        },
        {
          "type": "formula",
          "tex": "E_{K(\\max)}=eV_s",
          "label": "Maximum kinetic energy from the stopping potential",
          "units": "\\mathrm{J}"
        },
        {
          "type": "facts",
          "items": [
            "Electrons are emitted only when the frequency of the incident radiation exceeds the threshold frequency of the metal.",
            "Below the threshold frequency no electrons are emitted, however large the intensity of the radiation.",
            "The maximum kinetic energy of the emitted electrons increases linearly with the frequency of the radiation.",
            "The photoelectric current is proportional to the intensity of the radiation when the frequency is above the threshold.",
            "Emission begins within about $10^{-9}\\,\\mathrm{s}$ of illumination, with no measurable delay.",
            "Each electron absorbs a single photon; the photon energy is used to overcome the work function and the remainder becomes kinetic energy.",
            "The work function differs between metals, so the threshold frequency differs between metals.",
            "Emitted electrons have a range of kinetic energies up to $E_{K(\\max)}$ because electrons from below the surface lose energy before escaping."
          ]
        },
        {
          "type": "p",
          "text": "A wave model predicts that electrons would be emitted at any frequency once enough energy had been absorbed, and that bright low-frequency light would eventually eject electrons. The observed threshold frequency and instantaneous emission require the photon model."
        },
        {
          "type": "table",
          "head": [
            "Observation",
            "Explanation"
          ],
          "rows": [
            [
              "Current increases with intensity",
              "more photons per second release more electrons"
            ],
            [
              "Maximum kinetic energy increases with frequency",
              "each photon carries more energy"
            ],
            [
              "No emission below $f_0$",
              "photon energy is less than the work function"
            ],
            [
              "Emission is immediate",
              "one photon is absorbed by one electron"
            ]
          ]
        },
        {
          "type": "p",
          "text": "A graph of maximum kinetic energy against frequency is a straight line of gradient $h$. The intercept on the frequency axis is $f_0$, and the intercept on the energy axis is $-\\Phi$."
        }
      ]
    },
    {
      "id": "t22-3",
      "number": "22.3",
      "title": "Wave-particle duality",
      "blocks": [
        {
          "type": "p",
          "text": "Radiation and matter show both wave behaviour and particle behaviour, depending on the experiment. Interference and diffraction reveal wave behaviour, while the photoelectric effect reveals the particle nature of light."
        },
        {
          "type": "def",
          "term": "Wave-particle duality",
          "text": "The property of radiation and matter that they exhibit both wave behaviour and particle behaviour, with the description used depending on the experiment."
        },
        {
          "type": "def",
          "term": "de Broglie wavelength",
          "text": "The wavelength associated with a moving particle, given by $\\lambda=\\frac{h}{p}$, where $p$ is the momentum of the particle."
        },
        {
          "type": "formula",
          "tex": "\\lambda=\\frac{h}{p}",
          "label": "de Broglie wavelength",
          "units": "\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "p=\\sqrt{2mE_K}",
          "label": "Momentum from kinetic energy",
          "units": "\\mathrm{kg\\,m\\,s^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "Electrons accelerated through a potential difference $V$ gain kinetic energy $eV$, so their de Broglie wavelength is $\\lambda=\\frac{h}{\\sqrt{2meV}}$.",
            "A beam of electrons diffracted by a thin graphite film forms a pattern of concentric rings, confirming the wave nature of electrons.",
            "The ring radius depends on the electron wavelength, which depends on the accelerating voltage.",
            "Photons show particle behaviour in the photoelectric effect and wave behaviour in diffraction and interference.",
            "The de Broglie wavelength of a macroscopic object is far too small to detect because its momentum is large.",
            "The de Broglie wavelength is inversely proportional to momentum, so faster particles have shorter wavelengths.",
            "Electron diffraction is used to determine atomic spacing in crystals because the electron wavelength is comparable to atomic dimensions."
          ]
        },
        {
          "type": "p",
          "text": "The wave associated with a moving particle has wavelength $\\lambda=\\frac{h}{p}$. Wave behaviour becomes observable when this wavelength is comparable to the size of the diffracting object or aperture."
        },
        {
          "type": "p",
          "text": "In an electron diffraction tube, electrons accelerated from a hot cathode pass through a thin graphite film and strike a fluorescent screen. The rings are produced by constructive interference from planes of atoms, and the pattern changes when the accelerating voltage changes."
        }
      ]
    },
    {
      "id": "t22-4",
      "number": "22.4",
      "title": "Energy levels in atoms and line spectra",
      "blocks": [
        {
          "type": "p",
          "text": "Electrons in an isolated atom can occupy only certain allowed energy levels. Transitions between levels involve the emission or absorption of a photon whose energy equals the difference between the levels."
        },
        {
          "type": "def",
          "term": "Energy level",
          "text": "One of the discrete allowed energies that an electron in an atom can have."
        },
        {
          "type": "def",
          "term": "Ground state",
          "text": "The lowest energy level occupied by an electron in an atom; all higher occupied levels are excited states."
        },
        {
          "type": "def",
          "term": "Ionisation energy",
          "text": "The minimum energy required to remove an electron from the ground state of an atom to infinity."
        },
        {
          "type": "def",
          "term": "Line spectrum",
          "text": "A spectrum consisting of sharp bright lines at discrete wavelengths, produced by photons emitted in transitions between energy levels."
        },
        {
          "type": "formula",
          "tex": "hf=E_2-E_1",
          "label": "Photon frequency from an energy-level transition",
          "units": "E\\ \\mathrm{in\\ J},\\;f\\ \\mathrm{in\\ Hz}"
        },
        {
          "type": "facts",
          "items": [
            "An electron in an atom can occupy only discrete energy levels; intermediate energies are not allowed.",
            "A photon is emitted when an electron moves from a higher level to a lower level, with energy equal to the difference.",
            "A photon is absorbed only if its energy equals the difference between two levels.",
            "The emission spectrum of an element consists of sharp bright lines at fixed wavelengths and is unique to that element.",
            "An absorption spectrum consists of dark lines on a continuous spectrum at the same wavelengths as the element's emission lines.",
            "The ionisation energy is the energy required to move an electron from the ground state to infinity.",
            "The energy levels of a hydrogen atom become closer together at higher energies and converge to the ionisation limit.",
            "Transitions between levels produce photons in the visible, ultraviolet and infrared regions."
          ]
        },
        {
          "type": "p",
          "text": "An energy-level diagram shows allowed energies as horizontal lines. A downward arrow represents emission of a photon of energy $\\Delta E$, and an upward arrow represents absorption of a photon of the same energy."
        },
        {
          "type": "table",
          "head": [
            "Feature",
            "Emission spectrum",
            "Absorption spectrum"
          ],
          "rows": [
            [
              "Background",
              "dark",
              "continuous bright spectrum"
            ],
            [
              "Lines",
              "bright lines",
              "dark lines"
            ],
            [
              "Cause",
              "transitions to lower levels",
              "transitions to higher levels"
            ],
            [
              "Wavelengths",
              "fixed values",
              "same fixed values"
            ]
          ]
        }
      ]
    }
  ]
};
