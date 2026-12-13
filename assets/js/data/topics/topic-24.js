window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-24"] = {
  "id": "topic-24",
  "number": 24,
  "title": "Medical physics",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Ultrasound is generated and detected by a piezoelectric transducer; a pulse reflected at a tissue boundary returns after a time that gives the depth by $d=\\frac{ct}{2}$.",
    "The fraction of ultrasound intensity reflected at a boundary depends on the acoustic impedances: $\\frac{I_R}{I_0}=\\frac{(Z_2-Z_1)^2}{(Z_2+Z_1)^2}$, and a large mismatch reflects almost all of the pulse.",
    "X-rays are produced when electrons accelerated through a high voltage strike a metal target; the minimum wavelength is $\\lambda_{\\min}=\\frac{hc}{eV}$.",
    "X-ray attenuation follows $I=I_0e^{-\\mu x}$, and the half-value thickness is $x_{1/2}=\\frac{\\ln 2}{\\mu}$; contrast arises because bone attenuates more strongly than soft tissue.",
    "Positron emission tomography uses a positron-emitting tracer; annihilation produces two $511\\,\\mathrm{keV}$ photons emitted in opposite directions.",
    "Coincidence detection of the two annihilation photons locates the annihilation site along the line between detectors, and PET images show metabolic activity rather than anatomy alone."
  ],
  "subtopics": [
    {
      "id": "t24-1",
      "number": "24.1",
      "title": "Production and use of ultrasound",
      "blocks": [
        {
          "type": "p",
          "text": "Diagnostic ultrasound uses high-frequency sound waves to image soft tissue. A short pulse is sent into the body and the echoes reflected from boundaries between tissues are detected, so the technique is known as pulse-echo imaging."
        },
        {
          "type": "def",
          "term": "Ultrasound",
          "text": "Longitudinal sound waves with frequency above the upper limit of human hearing, about $20\\,\\mathrm{kHz}$; medical imaging uses frequencies from about $1\\,\\mathrm{MHz}$ to $10\\,\\mathrm{MHz}$."
        },
        {
          "type": "def",
          "term": "Piezoelectric effect",
          "text": "The change in shape of certain crystals when a potential difference is applied across them, and the production of a potential difference when their shape is changed."
        },
        {
          "type": "def",
          "term": "Specific acoustic impedance",
          "text": "The product of the density of a medium and the speed of sound in it: $Z=\\rho c$; it determines how much of an incident wave is reflected at a boundary."
        },
        {
          "type": "formula",
          "tex": "Z=\\rho c",
          "label": "Specific acoustic impedance",
          "units": "\\mathrm{kg\\,m^{-2}\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "\\frac{I_R}{I_0}=\\frac{(Z_2-Z_1)^2}{(Z_2+Z_1)^2}",
          "label": "Intensity reflection coefficient at a boundary",
          "units": "\\text{dimensionless}"
        },
        {
          "type": "formula",
          "tex": "d=\\frac{ct}{2}",
          "label": "Depth of a reflecting boundary from the echo delay",
          "units": "\\mathrm{m}"
        },
        {
          "type": "facts",
          "items": [
            "A piezoelectric crystal changes shape when an alternating p.d. is applied and produces an alternating p.d. when its shape is changed, so it both transmits and receives ultrasound.",
            "A pulse is reflected at a boundary between tissues of different acoustic impedance, and the delay of the echo gives the depth of the boundary.",
            "A coupling gel removes air between the transducer and the skin, because the large impedance mismatch between air and skin would reflect almost all of the ultrasound.",
            "The fraction of intensity reflected increases as the difference in acoustic impedance across the boundary increases.",
            "Ultrasound is attenuated as it travels through tissue, and higher frequencies are attenuated more strongly.",
            "A shorter wavelength gives better spatial resolution but penetrates less deeply.",
            "Ultrasound carries no ionising radiation, so it is used for fetal imaging and for examination of soft tissue.",
            "The speed of sound in soft tissue is about $1500\\,\\mathrm{m\\,s^{-1}}$."
          ]
        },
        {
          "type": "p",
          "text": "The transducer emits a short pulse and then detects the returning echoes. The depth is $d=\\frac{ct}{2}$, where $t$ is the time between emission and detection and $c$ is the speed of sound in the tissue, because the pulse travels to the boundary and back."
        },
        {
          "type": "table",
          "head": [
            "Mode",
            "Display",
            "Information"
          ],
          "rows": [
            [
              "A-scan",
              "amplitude against time on an oscilloscope",
              "depth of reflecting boundaries along one line"
            ],
            [
              "B-scan",
              "two-dimensional image",
              "cross-section built from many pulse directions"
            ]
          ]
        }
      ]
    },
    {
      "id": "t24-2",
      "number": "24.2",
      "title": "Production and use of X-rays",
      "blocks": [
        {
          "type": "p",
          "text": "X-rays are produced in an evacuated tube when electrons accelerated through a high potential difference strike a metal target. The transmitted beam is attenuated as it passes through matter, and the difference in attenuation produces the image."
        },
        {
          "type": "def",
          "term": "X-rays",
          "text": "Electromagnetic radiation of wavelength about $10^{-11}\\,\\mathrm{m}$ to $10^{-8}\\,\\mathrm{m}$, produced when high-energy electrons are decelerated in a metal target."
        },
        {
          "type": "def",
          "term": "Attenuation coefficient",
          "text": "The constant $\\mu$ in $I=I_0e^{-\\mu x}$ that measures the fractional decrease in X-ray intensity per unit thickness of a material."
        },
        {
          "type": "def",
          "term": "Half-value thickness",
          "text": "The thickness of material that reduces the intensity of an X-ray beam to half of its incident value."
        },
        {
          "type": "formula",
          "tex": "I=I_0e^{-\\mu x}",
          "label": "Attenuation of X-rays in matter",
          "units": "\\mathrm{W\\,m^{-2}}"
        },
        {
          "type": "formula",
          "tex": "x_{1/2}=\\frac{\\ln 2}{\\mu}",
          "label": "Half-value thickness",
          "units": "\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "\\lambda_{\\min}=\\frac{hc}{eV}",
          "label": "Minimum wavelength from an X-ray tube",
          "units": "\\mathrm{m}"
        },
        {
          "type": "facts",
          "items": [
            "Electrons are emitted from the heated cathode by thermionic emission and accelerated towards the anode.",
            "Most of the kinetic energy of the electrons becomes heat in the target; only a small fraction becomes X-ray photons.",
            "A rotating anode spreads the heat over a larger area and allows a higher power without melting the target.",
            "The continuous X-ray spectrum has a minimum wavelength set by the maximum photon energy, $\\frac{hc}{\\lambda_{\\min}}=eV$.",
            "Characteristic X-ray peaks are produced when an incident electron removes an inner-shell electron and an electron from a higher level fills the vacancy.",
            "Attenuation of X-rays depends on the density and atomic number of the material and on the photon energy.",
            "Bone attenuates X-rays more strongly than soft tissue, producing contrast on a radiograph.",
            "X-rays are ionising radiation, so exposure is limited and the beam is collimated and shielded.",
            "In computed tomography, images taken from many angles are reconstructed to give a cross-section."
          ]
        },
        {
          "type": "p",
          "text": "In a rotating-anode X-ray tube, electrons from the cathode are accelerated through a potential difference $V$ and strike a tungsten target. The maximum photon energy is $eV$, giving a minimum wavelength $\\lambda_{\\min}=\\frac{hc}{eV}$."
        },
        {
          "type": "table",
          "head": [
            "Material",
            "Attenuation",
            "Appearance on radiograph"
          ],
          "rows": [
            [
              "Bone",
              "high",
              "white"
            ],
            [
              "Soft tissue",
              "moderate",
              "grey"
            ],
            [
              "Air",
              "low",
              "black"
            ]
          ]
        }
      ]
    },
    {
      "id": "t24-3",
      "number": "24.3",
      "title": "PET scanning",
      "blocks": [
        {
          "type": "p",
          "text": "Positron emission tomography uses a positron-emitting radionuclide attached to a tracer that accumulates in metabolically active tissue. The annihilation of positrons with electrons produces pairs of gamma-ray photons that are detected outside the body."
        },
        {
          "type": "def",
          "term": "PET scanning",
          "text": "Positron emission tomography: an imaging technique in which gamma rays from positron annihilation are detected to map the distribution and activity of a radiotracer in the body."
        },
        {
          "type": "def",
          "term": "Positron",
          "text": "The antiparticle of the electron, with the same mass and opposite charge."
        },
        {
          "type": "def",
          "term": "Annihilation",
          "text": "The process in which a particle and its antiparticle combine and their total mass-energy is converted into radiation."
        },
        {
          "type": "formula",
          "tex": "E=2m_ec^2",
          "label": "Energy released in electron-positron annihilation",
          "units": "\\mathrm{J}\\;(1.02\\,\\mathrm{MeV})"
        },
        {
          "type": "formula",
          "tex": "E=hf",
          "label": "Energy of each annihilation photon",
          "units": "\\mathrm{J}\\;(511\\,\\mathrm{keV})"
        },
        {
          "type": "facts",
          "items": [
            "A positron-emitting radionuclide is introduced into the body as part of a tracer, commonly fluorine-18 in fluorodeoxyglucose.",
            "The positron travels a short distance in tissue before annihilating with an electron.",
            "Annihilation produces two gamma-ray photons of equal energy, $511\\,\\mathrm{keV}$ each, emitted in opposite directions.",
            "The two photons are detected in coincidence by a ring of detectors surrounding the patient.",
            "The line joining the two detection points passes through the site of annihilation, so the position can be reconstructed in three dimensions.",
            "The tracer accumulates in regions of high metabolic activity, so PET reveals organ function as well as structure.",
            "The short half-life of fluorine-18, about $110\\,\\mathrm{minutes}$, requires the tracer to be produced close to the scanner.",
            "PET images are often combined with CT images to relate function to anatomy.",
            "PET uses ionising radiation, so the radiation dose to the patient is kept as low as reasonably practicable."
          ]
        },
        {
          "type": "p",
          "text": "Each annihilation photon has energy $E=hf=511\\,\\mathrm{keV}$, corresponding to the rest energy of an electron. The two photons are emitted at $180^\\circ$ to each other, and coincidence detection requires both to arrive within a very short time window."
        },
        {
          "type": "table",
          "head": [
            "Feature",
            "PET",
            "CT"
          ],
          "rows": [
            [
              "Radiation",
              "annihilation gamma photons",
              "transmitted X-rays"
            ],
            [
              "Image shows",
              "metabolic activity",
              "anatomical structure"
            ],
            [
              "Spatial resolution",
              "lower",
              "higher"
            ]
          ]
        }
      ]
    }
  ]
};
