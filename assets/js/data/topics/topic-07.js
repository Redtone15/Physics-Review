window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-07"] = {
  "id": "topic-07",
  "number": 7,
  "title": "Waves",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "A progressive wave transfers energy through a medium or through a vacuum while particles or fields oscillate about fixed positions; no matter travels with the wave.",
    "Wave quantities are linked by $v = f\\lambda$ and $f = 1/T$; the phase difference between two points is $2\\pi\\,\\Delta x/\\lambda$.",
    "Intensity is power per unit area normal to the direction of travel, and for a given wave it is proportional to the square of the amplitude.",
    "In a transverse wave the oscillation is perpendicular to the direction of energy transfer; in a longitudinal wave it is parallel.",
    "The observed frequency from a moving sound source is shifted: $f_o = f_s\\,v/(v \\mp u)$, higher as the source approaches and lower as it recedes.",
    "All electromagnetic waves travel at $c = 3.0 \\times 10^{8}\\,\\mathrm{m\\,s^{-1}}$ in vacuum and form a continuous spectrum from radio to gamma rays.",
    "Polarisation is possible only for transverse waves; the intensity transmitted by an analyser follows $I = I_0\\cos^2\\theta$."
  ],
  "subtopics": [
    {
      "id": "t07-1",
      "number": "7.1",
      "title": "Progressive waves",
      "blocks": [
        {
          "type": "p",
          "text": "A wave is a disturbance that travels through space and transfers energy from one place to another without bulk movement of the medium. In a mechanical wave the particles of the medium oscillate about equilibrium positions; in an electromagnetic wave the electric and magnetic fields oscillate. What travels is the pattern of disturbance, not the material."
        },
        {
          "type": "def",
          "term": "Wave",
          "text": "A wave is a periodic disturbance that transfers energy from one point to another without a net transfer of matter between those points."
        },
        {
          "type": "def",
          "term": "Phase difference",
          "text": "The phase difference between two oscillating points is the fraction of a cycle by which one oscillation leads or lags the other, measured in radians or degrees."
        },
        {
          "type": "formula",
          "tex": "v = f\\lambda",
          "label": "Wave speed",
          "units": "[v] = \\mathrm{m\\,s^{-1}},\\; [f] = \\mathrm{Hz},\\; [\\lambda] = \\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "f = \\frac{1}{T}",
          "label": "Frequency and period",
          "units": "[f] = \\mathrm{Hz},\\; [T] = \\mathrm{s}"
        },
        {
          "type": "formula",
          "tex": "\\Delta\\varphi = \\frac{2\\pi\\,\\Delta x}{\\lambda}",
          "label": "Phase difference from path difference",
          "units": "[\\Delta\\varphi] = \\mathrm{rad}"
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
              "$f$",
              "frequency",
              "$\\mathrm{Hz}$"
            ],
            [
              "$T$",
              "period",
              "$\\mathrm{s}$"
            ],
            [
              "$\\lambda$",
              "wavelength",
              "$\\mathrm{m}$"
            ],
            [
              "$A$",
              "amplitude",
              "$\\mathrm{m}$"
            ],
            [
              "$\\Delta\\varphi$",
              "phase difference",
              "$\\mathrm{rad}$"
            ],
            [
              "$v$",
              "wave speed",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "$I$",
              "intensity",
              "$\\mathrm{W\\,m^{-2}}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Displacement is the distance of an oscillating point from its equilibrium position in a stated direction; amplitude is the maximum magnitude of displacement.",
            "Wavelength is the shortest distance between two points on the wave that oscillate in phase; period is the time for one complete oscillation; frequency is the number of complete oscillations per unit time.",
            "Two points one wavelength apart have a phase difference of $2\\pi$; two points half a wavelength apart are in antiphase, with a phase difference of $\\pi$."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The speed of a mechanical wave is set by the medium. Changing the frequency changes the wavelength, not the speed.",
            "On entering a new medium the frequency of a wave is unchanged, so its wavelength changes in proportion to the change in speed.",
            "On a cathode-ray oscilloscope the time-base setting gives the time for one horizontal division and the y-gain gives the voltage for one vertical division; the period is read from the trace and the frequency follows from $f = 1/T$.",
            "The energy transferred by a wave is proportional to the square of its amplitude."
          ]
        },
        {
          "type": "formula",
          "tex": "I = \\frac{P}{A}",
          "label": "Intensity",
          "units": "[I] = \\mathrm{W\\,m^{-2}},\\; [P] = \\mathrm{W},\\; [A] = \\mathrm{m^2}"
        },
        {
          "type": "facts",
          "items": [
            "Intensity is the rate of energy transfer per unit area perpendicular to the direction of propagation.",
            "For a given wave in a given medium, $I \\propto A^2$ at constant frequency.",
            "Radiation from a point source spread uniformly in three dimensions obeys $I \\propto 1/r^2$."
          ]
        }
      ]
    },
    {
      "id": "t07-2",
      "number": "7.2",
      "title": "Transverse and longitudinal waves",
      "blocks": [
        {
          "type": "p",
          "text": "The two classes of wave are distinguished by the direction of oscillation relative to the direction of energy transfer. In both classes the wave travels forward while the particles or fields oscillate about fixed positions; the difference is the axis of the oscillation."
        },
        {
          "type": "def",
          "term": "Transverse wave",
          "text": "In a transverse wave the oscillations of the medium, or of the fields, are perpendicular to the direction in which energy is transferred."
        },
        {
          "type": "def",
          "term": "Longitudinal wave",
          "text": "In a longitudinal wave the oscillations are parallel to the direction of energy transfer, producing compressions and rarefactions."
        },
        {
          "type": "formula",
          "tex": "v = f\\lambda",
          "label": "Wave equation, valid for both classes",
          "units": "[v] = \\mathrm{m\\,s^{-1}},\\; [f] = \\mathrm{Hz},\\; [\\lambda] = \\mathrm{m}"
        },
        {
          "type": "table",
          "head": [
            "Class",
            "Oscillation relative to propagation",
            "Examples",
            "Can be polarised"
          ],
          "rows": [
            [
              "Transverse",
              "perpendicular",
              "light, waves on a string, S-waves",
              "yes"
            ],
            [
              "Longitudinal",
              "parallel",
              "sound in air, compression wave in a spring, P-waves",
              "no"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Both classes can be reflected, refracted, diffracted and superposed, and both obey $v = f\\lambda$.",
            "A longitudinal wave has compressions where particles are closest together and rarefactions where they are furthest apart; the wavelength is the distance between successive compressions.",
            "The amplitude of a longitudinal wave is the maximum displacement of a particle from its equilibrium position, measured along the direction of travel."
          ]
        },
        {
          "type": "p",
          "text": "A stretched spring shows both classes. A sideways flick of one end sends a transverse wave along the spring; pushing and releasing the end sends a longitudinal compression along it. A sound wave in air is longitudinal and the air particles do not move bodily from the source to the listener."
        },
        {
          "type": "facts",
          "items": [
            "Sound needs a material medium, so it cannot travel through vacuum; electromagnetic waves need no medium.",
            "In an earthquake, primary (P) waves are longitudinal and reach a detector first, while secondary (S) waves are transverse and cannot pass through a liquid."
          ]
        }
      ]
    },
    {
      "id": "t07-3",
      "number": "7.3",
      "title": "Doppler effect for sound waves",
      "blocks": [
        {
          "type": "def",
          "term": "Doppler effect",
          "text": "The Doppler effect is the apparent change in the observed frequency of a wave caused by relative motion between the source and the observer along the line joining them."
        },
        {
          "type": "p",
          "text": "The observed frequency is higher when the source moves towards the observer and lower when it moves away. The source emits one complete wave in each period; during that period it moves forward, so crests ahead of it are closer together and crests behind it are further apart. The wave speed in the medium is unchanged; only the observed wavelength and frequency change."
        },
        {
          "type": "formula",
          "tex": "f_o = f_s\\,\\frac{v}{v - u}",
          "label": "Source approaching a stationary observer",
          "units": "[f] = \\mathrm{Hz},\\; [v] = \\mathrm{m\\,s^{-1}},\\; [u] = \\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "f_o = f_s\\,\\frac{v}{v + u}",
          "label": "Source moving away from a stationary observer",
          "units": "[f] = \\mathrm{Hz},\\; [v] = \\mathrm{m\\,s^{-1}},\\; [u] = \\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "\\frac{\\Delta f}{f_s} \\approx \\frac{u}{v}",
          "label": "Small Doppler shift",
          "units": "valid when u is much less than v"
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
              "$v$",
              "speed of sound in the medium",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "$u$",
              "speed of the source relative to the medium",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "$f_s$",
              "frequency emitted by the source",
              "$\\mathrm{Hz}$"
            ],
            [
              "$f_o$",
              "frequency observed",
              "$\\mathrm{Hz}$"
            ],
            [
              "$\\Delta f$",
              "Doppler shift",
              "$\\mathrm{Hz}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "The symbol $v$ is the speed of the sound through the air, not the speed of the source or of the observer.",
            "The expressions assume a stationary observer and a source moving directly towards or away from the observer; for motion at an angle only the velocity component along the line of sight contributes.",
            "At everyday speeds the shift is a small fraction of the source frequency and becomes significant only when $u$ is a few per cent of $v$.",
            "When the source passes the observer the observed frequency falls abruptly from the higher to the lower value, and the pitch is heard to drop.",
            "Applications include radar speed guns, ultrasound measurement of blood flow and the shift of light from receding galaxies."
          ]
        }
      ]
    },
    {
      "id": "t07-4",
      "number": "7.4",
      "title": "Electromagnetic spectrum",
      "blocks": [
        {
          "type": "def",
          "term": "Electromagnetic wave",
          "text": "An electromagnetic wave is a transverse wave of oscillating electric and magnetic fields that are perpendicular to each other and to the direction of energy transfer; it needs no medium and travels through vacuum."
        },
        {
          "type": "p",
          "text": "The electromagnetic spectrum is continuous. Its named regions are conventional bands ordered by frequency. Frequency is fixed by the source and does not change when the radiation enters a different medium, whereas speed and wavelength do change."
        },
        {
          "type": "formula",
          "tex": "c = f\\lambda",
          "label": "Electromagnetic wave speed",
          "units": "[c] = \\mathrm{m\\,s^{-1}},\\; [f] = \\mathrm{Hz},\\; [\\lambda] = \\mathrm{m}"
        },
        {
          "type": "table",
          "head": [
            "Region",
            "Typical wavelength in vacuum",
            "Principal use"
          ],
          "rows": [
            [
              "Radio",
              "longer than $0.1\\,\\mathrm{m}$",
              "broadcasting, communication"
            ],
            [
              "Microwave",
              "$1\\,\\mathrm{mm}$ to $0.1\\,\\mathrm{m}$",
              "radar, satellite links, cooking"
            ],
            [
              "Infrared",
              "$700\\,\\mathrm{nm}$ to $1\\,\\mathrm{mm}$",
              "thermal imaging, remote controls"
            ],
            [
              "Visible",
              "$400\\,\\mathrm{nm}$ to $700\\,\\mathrm{nm}$",
              "vision, photography, illumination"
            ],
            [
              "Ultraviolet",
              "$10\\,\\mathrm{nm}$ to $400\\,\\mathrm{nm}$",
              "sterilisation, fluorescence"
            ],
            [
              "X-ray",
              "$0.01\\,\\mathrm{nm}$ to $10\\,\\mathrm{nm}$",
              "medical imaging, crystallography"
            ],
            [
              "Gamma",
              "shorter than $0.01\\,\\mathrm{nm}$",
              "radiotherapy, sterilisation"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "In vacuum every electromagnetic wave travels at $c = 3.0 \\times 10^{8}\\,\\mathrm{m\\,s^{-1}}$.",
            "In a medium of refractive index $n$ the speed is $c/n$ and the wavelength is correspondingly shorter, while the frequency is unchanged.",
            "All electromagnetic waves are transverse, so they can be polarised; they can also be reflected, refracted, diffracted and superposed.",
            "The energy carried by one photon increases with frequency, so ultraviolet, X-rays and gamma rays are the ionising parts of the spectrum."
          ]
        },
        {
          "type": "facts",
          "items": [
            "Microwaves are absorbed strongly by water molecules, which is the basis of microwave cooking and of the heating of food.",
            "Infrared radiation is emitted by all objects above absolute zero and is used in thermal imaging and in remote controls.",
            "Ultraviolet causes fluorescence and ionises atoms, so it is used for sterilisation and causes sunburn.",
            "X-rays penetrate soft tissue and are used in medical imaging; gamma radiation is used in radiotherapy and in sterilisation."
          ]
        },
        {
          "type": "p",
          "text": "The visible region extends from about $400\\,\\mathrm{nm}$ (violet) to about $700\\,\\mathrm{nm}$ (red); the eye is most sensitive near $550\\,\\mathrm{nm}$. Wavelengths just longer than the red end are infrared; wavelengths just shorter than the violet end are ultraviolet."
        }
      ]
    },
    {
      "id": "t07-5",
      "number": "7.5",
      "title": "Polarisation",
      "blocks": [
        {
          "type": "def",
          "term": "Polarisation",
          "text": "Polarisation is the restriction of the oscillations of a transverse wave to a single plane containing the direction of propagation."
        },
        {
          "type": "def",
          "term": "Unpolarised wave",
          "text": "A wave is unpolarised when its oscillations occur in all planes perpendicular to the direction of propagation, with no preferred plane."
        },
        {
          "type": "p",
          "text": "A polarising filter transmits the component of the electric field oscillation parallel to its transmission axis and absorbs the perpendicular component. Unpolarised light passing through one ideal filter therefore emerges polarised with half its original intensity. A second filter, the analyser, transmits the fraction $\\cos^2\\theta$ of that intensity."
        },
        {
          "type": "formula",
          "tex": "I = I_0\\cos^2\\theta",
          "label": "Malus's law",
          "units": "[I] = \\mathrm{W\\,m^{-2}},\\; [\\theta] = \\mathrm{rad}"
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
              "$I$",
              "intensity after the analyser",
              "$\\mathrm{W\\,m^{-2}}$"
            ],
            [
              "$I_0$",
              "intensity incident on the analyser",
              "$\\mathrm{W\\,m^{-2}}$"
            ],
            [
              "$\\theta$",
              "angle between polariser and analyser axes",
              "$\\mathrm{rad}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Only transverse waves can be polarised; longitudinal waves such as sound show no polarisation.",
            "Two ideal polarising filters with transmission axes at $90^\\circ$ transmit no light; rotating the analyser through $360^\\circ$ gives two maxima and two minima of transmitted intensity.",
            "Reflection at a non-metallic surface partly polarises light; at the polarising angle the reflected light is completely polarised and the reflected and refracted rays are at $90^\\circ$ to each other.",
            "Scattering by molecules in the atmosphere also polarises light, which is why scattered skylight is polarised at right angles to the direction of the Sun."
          ]
        },
        {
          "type": "facts",
          "items": [
            "Polarising sunglasses reduce glare from horizontal surfaces such as water because reflected light is partly polarised in the horizontal plane.",
            "Liquid crystal displays use a polarising filter, a liquid crystal layer that rotates the plane of polarisation when a voltage is applied, and a second filter.",
            "Photoelastic stress analysis uses polarised light: stressed transparent plastic rotates the plane of polarisation and shows coloured fringes."
          ]
        },
        {
          "type": "p",
          "text": "The plane of polarisation contains the electric field oscillations; the magnetic field oscillations are perpendicular to that plane and to the direction of propagation. Rotating a polariser by $180^\\circ$ restores the same transmission plane."
        }
      ]
    }
  ]
};
