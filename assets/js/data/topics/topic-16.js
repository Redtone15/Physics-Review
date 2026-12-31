window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-16"] = {
  "id": "topic-16",
  "number": 16,
  "title": "Thermodynamics",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Internal energy is the sum of the random kinetic and potential energies of the particles of a system; it excludes the kinetic and potential energy of the system as a whole and is a function of state.",
    "A rise in temperature increases the mean random kinetic energy of the particles; during a change of state the potential energy changes while the temperature stays constant.",
    "An ideal gas has no intermolecular forces, so its internal energy is entirely kinetic and depends only on temperature: $U=\\frac{3}{2}NkT$ for a monatomic gas.",
    "The first law of thermodynamics is $\\Delta U=q+W$, where $q$ is the thermal energy supplied to the system and $W$ is the work done on the system; it is conservation of energy applied to a system.",
    "For a gas at constant pressure the work done by the gas is $p\\Delta V$ and the work done on the gas is $-p\\Delta V$; on a $p$-$V$ diagram the work is the area under the curve.",
    "Isothermal, isochoric, isobaric and adiabatic changes each reduce the first law to a simpler form, and over a complete cycle the net change in internal energy is zero."
  ],
  "subtopics": [
    {
      "id": "t16-1",
      "number": "16.1",
      "title": "Internal energy",
      "blocks": [
        {
          "type": "def",
          "term": "Internal energy",
          "text": "The sum of the random distribution of kinetic and potential energies of the particles that make up a system; it excludes the kinetic energy and gravitational potential energy of the system as a whole."
        },
        {
          "type": "def",
          "term": "Function of state",
          "text": "A quantity whose value is fixed by the current state of the system, so that its change depends only on the initial and final states and not on the path taken between them."
        },
        {
          "type": "formula",
          "tex": "U = \\tfrac{3}{2}NkT = \\tfrac{3}{2}nRT",
          "label": "Internal energy of a monatomic ideal gas",
          "units": "[U]=\\mathrm{J},\\quad [T]=\\mathrm{K},\\quad k=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}"
        },
        {
          "type": "formula",
          "tex": "\\left\\langle \\tfrac{1}{2}mc^2 \\right\\rangle = \\tfrac{3}{2}kT",
          "label": "Mean random kinetic energy of a molecule",
          "units": "[E_k]=\\mathrm{J},\\quad k=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}"
        },
        {
          "type": "p",
          "text": "The internal energy of a system is determined by its temperature and its physical state. The kinetic component is the random translational, rotational and vibrational kinetic energy of the particles and increases with temperature. The potential component arises from the intermolecular forces and depends on the separation of the particles, so it changes when the volume or the phase of the substance changes."
        },
        {
          "type": "facts",
          "items": [
            "A rise in temperature increases the mean random kinetic energy of the particles, so the internal energy of the system increases.",
            "During a change of state at constant temperature the mean kinetic energy stays the same while the potential energy increases, so the internal energy increases even though the temperature is constant.",
            "The internal energy of a system increases when thermal energy is supplied to it or when work is done on it.",
            "Moving a body to a higher level changes its gravitational potential energy but not its internal energy, provided its temperature and state are unchanged."
          ]
        },
        {
          "type": "facts",
          "items": [
            "An ideal gas has no intermolecular forces, so it has no intermolecular potential energy and its internal energy depends only on temperature.",
            "A real gas has intermolecular forces, so its internal energy depends on both temperature and volume.",
            "For a fixed mass of ideal gas, the internal energy is unchanged in an isothermal process and changes in proportion to the change in thermodynamic temperature.",
            "Two samples of different substances at the same temperature have different internal energies, because their particles have different masses and different intermolecular potential energies.",
            "One kilogram of steam at $100\\ \\degree\\mathrm{C}$ has more internal energy than one kilogram of water at $100\\ \\degree\\mathrm{C}$, because the potential energy of the molecules is greater in the vapour."
          ]
        },
        {
          "type": "p",
          "text": "Temperature and internal energy are not the same quantity: temperature is a measure of the mean random kinetic energy per particle, whereas internal energy includes the potential energy as well and depends on the amount of substance. A larger mass at a lower temperature can have more internal energy than a smaller mass at a higher temperature."
        },
        {
          "type": "p",
          "text": "Internal energy is a function of state, so a change in internal energy between two states is the same along every route between them, even though the thermal energy supplied and the work done depend on the route. The internal energy of a solid or liquid at a given temperature also includes the vibrational kinetic and potential energy of its particles about their equilibrium positions."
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
              "U",
              "Internal energy",
              "$\\mathrm{J}$"
            ],
            [
              "T",
              "Thermodynamic temperature",
              "$\\mathrm{K}$"
            ],
            [
              "N",
              "Number of molecules",
              "$\\text{dimensionless}$"
            ],
            [
              "n",
              "Amount of substance",
              "$\\mathrm{mol}$"
            ],
            [
              "k",
              "Boltzmann constant",
              "$\\mathrm{J\\,K^{-1}}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t16-2",
      "number": "16.2",
      "title": "The first law of thermodynamics",
      "blocks": [
        {
          "type": "def",
          "term": "The first law of thermodynamics",
          "text": "The change in internal energy of a system equals the sum of the thermal energy transferred to the system by heating and the work done on the system: $\\Delta U=q+W$; it is the principle of conservation of energy applied to a thermodynamic system."
        },
        {
          "type": "def",
          "term": "Heating (thermal energy transfer)",
          "text": "The transfer of energy from one body to another because of a temperature difference between them, measured in joules."
        },
        {
          "type": "formula",
          "tex": "\\Delta U = q + W",
          "label": "First law of thermodynamics",
          "units": "[\\Delta U]=\\mathrm{J},\\quad [q]=\\mathrm{J},\\quad [W]=\\mathrm{J}"
        },
        {
          "type": "formula",
          "tex": "W = p\\,\\Delta V \\qquad \\left(\\text{work done by a gas at constant pressure}\\right)",
          "label": "Work done by a gas at constant pressure",
          "units": "[W]=\\mathrm{J},\\quad [p]=\\mathrm{Pa},\\quad [\\Delta V]=\\mathrm{m^3}"
        },
        {
          "type": "formula",
          "tex": "\\Delta U = q - p\\,\\Delta V \\qquad \\left(\\text{constant pressure}\\right)",
          "label": "First law for a gas at constant pressure",
          "units": "[\\Delta U]=\\mathrm{J},\\quad [p\\,\\Delta V]=\\mathrm{J}"
        },
        {
          "type": "p",
          "text": "The sign convention is fixed by the equation: $q>0$ when thermal energy is supplied to the system and $q<0$ when it is removed; $W>0$ when work is done on the system, for example by compression, and $W<0$ when the system does work on its surroundings, for example by expansion. The work done on a gas is therefore $W=-p\\,\\Delta V$, where $\\Delta V$ is the increase in the volume of the gas."
        },
        {
          "type": "p",
          "text": "On a $p$-$V$ diagram the work done by the gas during a change is the area under the curve, because it is the sum of the contributions $p\\,\\Delta V$. Work depends on the path taken between two states, whereas the change in internal energy does not, because internal energy is a function of state."
        },
        {
          "type": "facts",
          "items": [
            "Isochoric process: constant volume, so $W=0$ and $\\Delta U=q$; all the thermal energy supplied changes the internal energy.",
            "Isobaric process: constant pressure, so $W=-p\\,\\Delta V$ and $\\Delta U=q-p\\,\\Delta V$.",
            "Isothermal process for an ideal gas: constant temperature, so $\\Delta U=0$ and $q=-W$; the thermal energy supplied equals the work done by the gas.",
            "Adiabatic process: no thermal energy transfer, so $q=0$ and $\\Delta U=W$.",
            "Free expansion of an ideal gas into a vacuum: $q=0$ and $W=0$, so $\\Delta U=0$ and the temperature is unchanged."
          ]
        },
        {
          "type": "table",
          "head": [
            "Process",
            "$q$",
            "$W$",
            "$\\Delta U$"
          ],
          "rows": [
            [
              "Isochoric (constant volume)",
              "$q=\\Delta U$",
              "$0$",
              "$q$"
            ],
            [
              "Isobaric (constant pressure)",
              "$q=\\Delta U+p\\,\\Delta V$",
              "$-p\\,\\Delta V$",
              "$q-p\\,\\Delta V$"
            ],
            [
              "Isothermal (ideal gas)",
              "$q=-W$",
              "$W$",
              "$0$"
            ],
            [
              "Adiabatic",
              "$0$",
              "$W$",
              "$W$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "An isochoric change is a vertical line on a $p$-$V$ diagram and an isobaric change is a horizontal line, so the work done in the isobaric case is found directly from the area of the rectangle under the line.",
            "An isothermal change of an ideal gas is a curve $p\\propto\\frac{1}{V}$ on a $p$-$V$ diagram, and an adiabatic change through the same point is the steeper curve.",
            "When water boils at constant pressure, the thermal energy supplied both separates the molecules and does work $p\\,\\Delta V$ against the atmosphere, so the increase in internal energy is less than the thermal energy supplied."
          ]
        },
        {
          "type": "p",
          "text": "Applying the first law to a chosen system requires the system boundary to be decided first, because both $q$ and $W$ are energy transfers across that boundary. A system that is thermally isolated and neither does work nor has work done on it therefore has constant internal energy."
        },
        {
          "type": "p",
          "text": "A rapid compression or expansion is approximately adiabatic, because there is insufficient time for appreciable thermal energy to be transferred. Slow changes allow the gas to remain in thermal equilibrium with its surroundings, so a slow isothermal change requires the gas to be in contact with a large thermal reservoir."
        },
        {
          "type": "facts",
          "items": [
            "A gas compressed quickly in a bicycle pump becomes warm because work is done on it and $q\\approx0$, so its internal energy and temperature rise.",
            "A gas expanding adiabatically against a piston cools because it does work on the piston at the expense of its internal energy.",
            "A gas heated at constant volume rises in temperature more than the same gas heated at constant pressure, because at constant pressure some of the thermal energy supplied becomes work done by the expanding gas.",
            "For a complete cycle returning a gas to its initial state, $\\Delta U=0$, so the net thermal energy supplied equals the net work done by the gas.",
            "On a closed loop on a $p$-$V$ diagram the enclosed area equals the net work done by the gas in one cycle.",
            "Heating alone does not necessarily raise the temperature, as during boiling, where the thermal energy supplied increases the potential energy of the particles."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The thermal energy needed to raise the temperature of a mass $m$ of a substance without a change of state is $q=mc\\,\\Delta\\theta$, where $c$ is the specific heat capacity of the substance.",
            "The thermal energy needed to change the state of a mass $m$ at constant temperature is $q=mL$, where $L$ is the specific latent heat of the substance.",
            "Thermal energy flows spontaneously from a region of higher temperature to a region of lower temperature until the two regions reach thermal equilibrium.",
            "Both work done on a system and thermal energy supplied to it increase the internal energy, but only heating requires a temperature difference between the system and its surroundings.",
            "Energy transferred by mechanical work requires a displacement against a force, whereas heating requires only a temperature difference and no displacement."
          ]
        },
        {
          "type": "table",
          "head": [
            "Situation",
            "$q$",
            "$W$",
            "$\\Delta U$"
          ],
          "rows": [
            [
              "Gas heated at constant volume",
              "$+$",
              "$0$",
              "$+$"
            ],
            [
              "Gas compressed isothermally",
              "$-$",
              "$+$",
              "$0$"
            ],
            [
              "Gas expands adiabatically",
              "$0$",
              "$-$",
              "$-$"
            ],
            [
              "Gas cooled at constant pressure",
              "$-$",
              "$+$",
              "$-$"
            ]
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
              "$\\Delta U$",
              "Change in internal energy",
              "$\\mathrm{J}$"
            ],
            [
              "q",
              "Thermal energy supplied to the system",
              "$\\mathrm{J}$"
            ],
            [
              "W",
              "Work done on the system",
              "$\\mathrm{J}$"
            ],
            [
              "p",
              "Pressure of the gas",
              "$\\mathrm{Pa}$"
            ],
            [
              "$\\Delta V$",
              "Change in volume of the gas",
              "$\\mathrm{m^3}$"
            ]
          ]
        }
      ]
    }
  ]
};
