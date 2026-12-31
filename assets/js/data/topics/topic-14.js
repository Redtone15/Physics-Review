window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-14"] = {
  "id": "topic-14",
  "number": 14,
  "title": "Temperature",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Thermal energy flows from a region of higher temperature to a region of lower temperature; two bodies in thermal equilibrium have the same temperature.",
    "The SI unit of temperature is the kelvin; $T(\\mathrm{K})=\\theta(\\degree\\mathrm{C})+273.15$.",
    "Absolute zero, $0\\ \\mathrm{K}$, is the temperature at which particles have minimum kinetic energy and a gas extrapolates to zero pressure at constant volume.",
    "Internal energy is the sum of the random kinetic and potential energies of the particles of a system; a temperature change alters the kinetic part.",
    "Specific heat capacity $c$ relates thermal energy to temperature rise: $Q=mc\\Delta\\theta$, with $c$ in $\\mathrm{J\\,kg^{-1}\\,K^{-1}}$.",
    "Specific latent heat $L$ relates thermal energy to mass change of state at constant temperature: $Q=mL$, with $L$ in $\\mathrm{J\\,kg^{-1}}$."
  ],
  "subtopics": [
    {
      "id": "t14-1",
      "number": "14.1",
      "title": "Thermal equilibrium",
      "blocks": [
        {
          "type": "def",
          "term": "Thermal equilibrium",
          "text": "The state of two or more bodies connected by a path through which thermal energy can flow, when there is no net flow of thermal energy between them; the bodies have the same temperature."
        },
        {
          "type": "def",
          "term": "Internal energy",
          "text": "The sum of the random distribution of kinetic and potential energies of the particles that make up a system."
        },
        {
          "type": "p",
          "text": "When bodies at different temperatures are placed in contact, thermal energy transfers from the body at higher temperature to the body at lower temperature until thermal equilibrium is reached. Energy transfer driven by a temperature difference is called thermal energy (heat)."
        },
        {
          "type": "facts",
          "items": [
            "Temperature determines the direction of net thermal energy transfer: energy flows spontaneously from higher to lower temperature, never the reverse.",
            "A thermometer placed in contact with a body reads the body's temperature only after reaching thermal equilibrium with it.",
            "Rising temperature corresponds to increased average kinetic energy of the particles; the potential energy component changes during changes of state.",
            "Internal energy increases when thermal energy is supplied or when work is done on the system."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The kinetic component of internal energy is random translational kinetic energy of the particles; it is proportional to thermodynamic temperature for an ideal gas.",
            "The potential component of internal energy arises from intermolecular forces and depends on the separation of the particles.",
            "The First Law of Thermodynamics, $\\Delta U=Q+W$, connects thermal energy supplied, work done and the change in internal energy."
          ]
        },
        {
          "type": "p",
          "text": "At the same temperature, all bodies have the same average kinetic energy per particle, although their internal energies differ because the potential energy components depend on the substance and its state."
        }
      ]
    },
    {
      "id": "t14-2",
      "number": "14.2",
      "title": "Temperature scales",
      "blocks": [
        {
          "type": "def",
          "term": "The kelvin",
          "text": "One kelvin is the fraction $\\frac{1}{273.16}$ of the thermodynamic temperature of the triple point of water; the kelvin is the SI base unit of temperature."
        },
        {
          "type": "def",
          "term": "Absolute zero",
          "text": "The temperature $0\\ \\mathrm{K}$ ($-273.15\\ \\degree\\mathrm{C}$) at which particles have minimum possible kinetic energy; no temperature can be lower."
        },
        {
          "type": "formula",
          "tex": "T(\\mathrm{K}) = \\theta(\\degree\\mathrm{C}) + 273.15",
          "label": "Conversion between kelvin and degrees Celsius",
          "units": "[T]=\\mathrm{K},\\quad [\\theta]=\\degree\\mathrm{C}"
        },
        {
          "type": "p",
          "text": "Temperature changes of one kelvin and one degree Celsius are equal in size, so temperature differences and intervals such as $\\Delta T$ or $\\Delta\\theta$ have the same numerical value in both scales."
        },
        {
          "type": "table",
          "head": [
            "Reference point",
            "Temperature in K",
            "Temperature in degree Celsius"
          ],
          "rows": [
            [
              "Absolute zero",
              "0",
              "-273.15"
            ],
            [
              "Melting point of water at standard pressure",
              "273.15",
              "0"
            ],
            [
              "Triple point of water",
              "273.16",
              "0.01"
            ],
            [
              "Boiling point of water at standard pressure",
              "373.15",
              "100"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "At constant volume, the pressure of a fixed mass of gas extrapolates linearly to zero at $0\\ \\mathrm{K}$; extrapolated measurements of $p$ versus $\\theta$ provide one experimental route to absolute zero.",
            "The triple point of water, where solid, liquid and vapour coexist in equilibrium, is a fixed point used to define the temperature scale.",
            "Temperatures below absolute zero cannot be reached because $0\\ \\mathrm{K}$ is the minimum of internal kinetic energy."
          ]
        },
        {
          "type": "facts",
          "items": [
            "A physical property that varies continuously and reproducibly with temperature, such as electrical resistance, thermoelectric e.m.f. or gas pressure at constant volume, can serve as a thermometric property.",
            "Different thermometers calibrated at the same fixed points disagree at intermediate temperatures; the thermodynamic (absolute) scale is independent of the properties of any substance.",
            "A centigrade scale between two fixed points $\\theta=\\frac{X-X_0}{X_{100}-X_0}\\times100$ uses a linear thermometric property $X$."
          ]
        },
        {
          "type": "p",
          "text": "A constant-volume gas thermometer uses the pressure of a fixed mass of gas at constant volume as its thermometric property; extrapolating the pressure-temperature line to zero pressure gives a value of $-273.15\\ \\degree\\mathrm{C}$ almost independent of the gas used, identifying absolute zero."
        }
      ]
    },
    {
      "id": "t14-3",
      "number": "14.3",
      "title": "Specific heat capacity and specific latent heat",
      "blocks": [
        {
          "type": "def",
          "term": "Specific heat capacity",
          "text": "The thermal energy required per unit mass of a substance to raise its temperature by one kelvin, without change of state."
        },
        {
          "type": "def",
          "term": "Specific latent heat of fusion",
          "text": "The thermal energy required per unit mass to change a substance from solid to liquid without change of temperature."
        },
        {
          "type": "def",
          "term": "Specific latent heat of vaporisation",
          "text": "The thermal energy required per unit mass to change a substance from liquid to gas without change of temperature."
        },
        {
          "type": "formula",
          "tex": "Q = mc\\,\\Delta\\theta",
          "label": "Thermal energy for a temperature change",
          "units": "[Q]=\\mathrm{J},\\quad [c]=\\mathrm{J\\,kg^{-1}\\,K^{-1}}"
        },
        {
          "type": "formula",
          "tex": "Q = mL",
          "label": "Thermal energy for a change of state",
          "units": "[L]=\\mathrm{J\\,kg^{-1}}"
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
              "Q",
              "Thermal energy supplied",
              "$\\mathrm{J}$"
            ],
            [
              "m",
              "Mass",
              "$\\mathrm{kg}$"
            ],
            [
              "c",
              "Specific heat capacity",
              "$\\mathrm{J\\,kg^{-1}\\,K^{-1}}$"
            ],
            [
              "$\\Delta\\theta$",
              "Temperature change",
              "$\\mathrm{K}$"
            ],
            [
              "L",
              "Specific latent heat",
              "$\\mathrm{J\\,kg^{-1}}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "During a change of state the temperature stays constant while particles gain or lose potential energy; the supplied energy does not change the average kinetic energy.",
            "Specific latent heat of vaporisation is much larger than specific latent heat of fusion for the same substance because separating molecules completely requires more energy than weakening the bonds of a solid.",
            "Melting and freezing involve the same latent heat magnitude: energy absorbed on melting is released on freezing.",
            "For an electrical method measuring $c$, the energy supplied is $Q=VIt$; a cooling correction accounts for heat loss to the surroundings during heating.",
            "Continuous-flow calorimetry avoids corrections for the heat capacity of the apparatus: with constant flow rate, $VIt = mc\\,\\Delta\\theta$ plus a constant loss term that cancels when the power is changed and readings differenced."
          ]
        },
        {
          "type": "p",
          "text": "Mixtures: in an insulated container, energy lost by the hot component equals energy gained by the cold component, so $m_{\\text{hot}}c_{\\text{hot}}\\,\\Delta\\theta_{\\text{hot}} = m_{\\text{cold}}c_{\\text{cold}}\\,\\Delta\\theta_{\\text{cold}}$ when no change of state occurs. When a change of state is involved, latent heat terms must be added to the energy balance."
        },
        {
          "type": "facts",
          "items": [
            "Water has a high specific heat capacity, $4180\\ \\mathrm{J\\,kg^{-1}\\,K^{-1}}$, which moderates temperature changes in climate and in cooling systems.",
            "Electrical heating of a sample gives $mc\\,\\Delta\\theta=VIt$ for the temperature rise only; losses are estimated by the extrapolated (cooling-correction) method.",
            "Latent heat of vaporisation of water is about $2.26\\times10^{6}\\ \\mathrm{J\\,kg^{-1}}$, which explains the cooling effect of evaporation."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The specific latent heat of a substance equals the gradient of a graph of thermal energy supplied against mass changed at constant temperature.",
            "Energy supplied to a substance between two temperatures passes through three stages: heating one phase, latent heat at the transition, and heating the next phase.",
            "Evaporation differs from boiling: evaporation occurs at any temperature from the liquid surface, while boiling occurs throughout the liquid at the boiling point."
          ]
        }
      ]
    }
  ]
};
