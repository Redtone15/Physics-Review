window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-15"] = {
  "id": "topic-15",
  "number": 15,
  "title": "Ideal gases",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "One mole contains $N_A=6.02\\times10^{23}$ elementary entities; the number of moles is $n=\\frac{N}{N_A}$.",
    "The equation of state for $n$ moles is $pV=nRT$ with $R=8.31\\ \\mathrm{J\\,K^{-1}\\,mol^{-1}}$; for $N$ molecules it is $pV=NkT$ with $k=\\frac{R}{N_A}=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}$.",
    "Ideal gas assumptions: negligible molecular volume, random elastic collisions, no intermolecular forces except during collisions, and a time between collisions long compared with the collision duration.",
    "Gas pressure arises from molecular collisions with the container walls, each collision transferring momentum $2mv_x$.",
    "Kinetic theory gives $p=\\frac{1}{3}\\rho\\langle c^2\\rangle$ and $\\langle\\frac{1}{2}mc^2\\rangle=\\frac{3}{2}kT$.",
    "Thermodynamic temperature is proportional to the mean random kinetic energy of the gas molecules."
  ],
  "subtopics": [
    {
      "id": "t15-1",
      "number": "15.1",
      "title": "The mole",
      "blocks": [
        {
          "type": "def",
          "term": "The mole",
          "text": "One mole of a substance contains as many elementary entities as there are atoms in $0.012\\ \\mathrm{kg}$ of carbon-12."
        },
        {
          "type": "def",
          "term": "Avogadro constant",
          "text": "The number of elementary entities in one mole, $N_A=6.02\\times10^{23}\\ \\mathrm{mol^{-1}}$."
        },
        {
          "type": "formula",
          "tex": "n = \\frac{N}{N_A} = \\frac{m}{M_r \\times 10^{-3}\\ \\mathrm{kg}}",
          "label": "Amount of substance",
          "units": "[n]=\\mathrm{mol},\\quad [N_A]=\\mathrm{mol^{-1}}"
        },
        {
          "type": "p",
          "text": "For a gas, $N$ is the total number of molecules and $n$ the number of moles; the two are linked by $N=nN_A$. The molar mass in kilograms per mole is numerically equal to the relative molecular mass divided by 1000."
        },
        {
          "type": "facts",
          "items": [
            "The mass of one molecule is approximately $m=\\frac{M_r\\times10^{-3}\\ \\mathrm{kg\\,mol^{-1}}}{N_A}$.",
            "One mole of any ideal gas occupies the same volume at the same temperature and pressure: $22.4\\ \\mathrm{dm^3}$ at $0\\ \\degree\\mathrm{C}$ and $1\\ \\mathrm{atm}$.",
            "Avogadro's constant links the macroscopic scale (moles, grams) to the microscopic scale (individual molecules)."
          ]
        },
        {
          "type": "facts",
          "items": [
            "For gases, the amount of substance $n$ can be found from the mass of the sample and the molar mass of the gas, for example $M_r=2$ for hydrogen, $M_r=32$ for oxygen, $M_r=29$ for air on average.",
            "The number of atoms in a diatomic gas sample of $n$ moles is $2nN_A$ molecules' worth of atoms.",
            "One mole of an ideal monatomic gas at room temperature stores internal kinetic energy $\\frac{3}{2}RT$ per mole."
          ]
        }
      ]
    },
    {
      "id": "t15-2",
      "number": "15.2",
      "title": "Equation of state",
      "blocks": [
        {
          "type": "def",
          "term": "Ideal gas",
          "text": "A gas that obeys the equation of state $pV=nRT$ exactly at all temperatures and pressures; real gases behave approximately ideally at low pressure and high temperature."
        },
        {
          "type": "formula",
          "tex": "pV = nRT = NkT",
          "label": "Equation of state of an ideal gas",
          "units": "[p]=\\mathrm{Pa},\\quad [V]=\\mathrm{m^3},\\quad [T]=\\mathrm{K}"
        },
        {
          "type": "formula",
          "tex": "k = \\frac{R}{N_A}",
          "label": "Boltzmann constant",
          "units": "k=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}},\\quad R=8.31\\ \\mathrm{J\\,K^{-1}\\,mol^{-1}}"
        },
        {
          "type": "p",
          "text": "The equation of state combines the empirical gas laws for a fixed mass of gas: Boyle's law $pV=\\text{constant}$ at constant temperature; the pressure law $\\frac{p}{T}=\\text{constant}$ at constant volume; and Charles's law $\\frac{V}{T}=\\text{constant}$ at constant pressure."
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
              "p",
              "Pressure",
              "$\\mathrm{Pa}$"
            ],
            [
              "V",
              "Volume",
              "$\\mathrm{m^3}$"
            ],
            [
              "n",
              "Amount of substance",
              "$\\mathrm{mol}$"
            ],
            [
              "R",
              "Molar gas constant",
              "$\\mathrm{J\\,K^{-1}\\,mol^{-1}}$"
            ],
            [
              "N",
              "Number of molecules",
              "$\\text{dimensionless}$"
            ],
            [
              "k",
              "Boltzmann constant",
              "$\\mathrm{J\\,K^{-1}}$"
            ],
            [
              "T",
              "Thermodynamic temperature",
              "$\\mathrm{K}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "The equation of state applies to a gas in thermal equilibrium, with temperature in kelvin and pressure and volume measured at equilibrium.",
            "For a fixed mass of gas: $\\frac{p_1V_1}{T_1}=\\frac{p_2V_2}{T_2}$; temperatures must be converted to kelvin.",
            "Real gases deviate most from ideal behaviour at high pressure and low temperature, where molecular volume and intermolecular forces become significant.",
            "Ideal gas molecules have negligible volume compared with the container volume; $V$ in the equation is the container volume."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The graph of $p$ against $\\frac{1}{V}$ at constant temperature is a straight line through the origin for a fixed mass of ideal gas.",
            "The graph of $V$ against $T$ in kelvin at constant pressure is a straight line through absolute zero, extrapolated from measurements above $0\\ \\degree\\mathrm{C}$.",
            "The density form of the equation of state is $p=\\frac{\\rho RT}{M_r\\times10^{-3}}$, useful when mass is given via density.",
            "An isothermal process on a $p$-$V$ diagram follows a rectangular hyperbola $p\\propto\\frac{1}{V}$."
          ]
        },
        {
          "type": "facts",
          "items": [
            "Boyle's law holds at constant temperature, which requires slow compression or expansion so the gas stays in thermal equilibrium with its surroundings.",
            "The pressure law and Charles's law each require one of $V$ or $p$ to be held fixed along with a fixed gas mass.",
            "Kelvin temperatures must be used in all gas-law calculations because the gas laws are proportionalities in absolute temperature."
          ]
        }
      ]
    },
    {
      "id": "t15-3",
      "number": "15.3",
      "title": "Kinetic theory of gases",
      "blocks": [
        {
          "type": "def",
          "term": "Root-mean-square speed",
          "text": "The square root of the mean of the squares of the molecular speeds, $c_{\\text{r.m.s.}}=\\sqrt{\\langle c^2\\rangle}$."
        },
        {
          "type": "def",
          "term": "Random motion",
          "text": "Molecular motion in which the velocity components have mean zero and equal mean squares in all directions, so there is no net drift of the gas."
        },
        {
          "type": "p",
          "text": "Kinetic theory assumptions for an ideal gas: a large number of identical molecules in random motion; the volume of the molecules is negligible compared with the volume of the container; collisions between molecules and with the walls are perfectly elastic; intermolecular forces act only during collisions; the time between collisions is much longer than the duration of a collision."
        },
        {
          "type": "p",
          "text": "A molecule of velocity component $v_x$ hitting a wall perpendicular to $x$ reverses that component, transferring momentum $2mv_x$; the rate of such transfers averaged over all molecules gives the pressure exerted on the walls."
        },
        {
          "type": "formula",
          "tex": "p = \\frac{1}{3}\\,\\rho\\langle c^2\\rangle = \\frac{1}{3}\\,\\frac{Nm\\langle c^2\\rangle}{V}",
          "label": "Kinetic theory pressure equation",
          "units": "[p]=\\mathrm{Pa},\\quad [\\rho]=\\mathrm{kg\\,m^{-3}}"
        },
        {
          "type": "formula",
          "tex": "\\left\\langle \\frac{1}{2}mc^2 \\right\\rangle = \\frac{3}{2}kT",
          "label": "Mean molecular kinetic energy",
          "units": "[E_k]=\\mathrm{J},\\quad [k]=\\mathrm{J\\,K^{-1}}"
        },
        {
          "type": "p",
          "text": "Derivation sketch: for a molecule striking an end wall of a box, the momentum change per collision is $2mv_x$ and the time between collisions with that wall is $\\frac{2L}{v_x}$, giving force $\\frac{mv_x^2}{L}$ per molecule. Summing over all molecules, $pV=\\frac{1}{3}Nm\\langle c^2\\rangle$ since $\\langle v_x^2\\rangle=\\frac{1}{3}\\langle c^2\\rangle$ in random motion."
        },
        {
          "type": "facts",
          "items": [
            "Equating $pV=\\frac{1}{3}Nm\\langle c^2\\rangle$ with $pV=NkT$ gives $\\langle\\frac{1}{2}mc^2\\rangle=\\frac{3}{2}kT$: mean molecular kinetic energy depends only on temperature.",
            "Thermodynamic temperature is proportional to the mean random kinetic energy of the molecules of an ideal gas.",
            "At the same temperature, lighter molecules have a greater root-mean-square speed because $c_{\\text{r.m.s.}}=\\sqrt{\\frac{3kT}{m}}$.",
            "The molecular speed distribution broadens and shifts to higher speeds as temperature rises, but molecular collisions are perfectly elastic, so the total kinetic energy is conserved.",
            "Gas pressure is caused by the rate of change of molecular momentum at the walls, not by intermolecular repulsion in the ideal model."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The factor $\\frac{1}{3}$ in $p=\\frac{1}{3}\\rho\\langle c^2\\rangle$ arises because only one third of the molecular velocity components act perpendicular to each pair of walls.",
            "The mean kinetic energy per molecule $\\frac{3}{2}kT$ splits into $\\frac{1}{2}kT$ per translational degree of freedom.",
            "For a mixture of gases in thermal equilibrium, all species have the same mean kinetic energy, so lighter molecules move faster on average.",
            "The r.m.s. speed of nitrogen molecules at room temperature is about $5\\times10^{2}\\ \\mathrm{m\\,s^{-1}}$."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Expression",
            "SI unit"
          ],
          "rows": [
            [
              "Mean kinetic energy per molecule",
              "$\\frac{3}{2}kT$",
              "$\\mathrm{J}$"
            ],
            [
              "r.m.s. speed",
              "$c_{\\text{r.m.s.}}=\\sqrt{\\frac{3kT}{m}}=\\sqrt{\\frac{3RT}{M_r\\times10^{-3}}}$",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "Pressure (kinetic theory)",
              "$p=\\frac{1}{3}\\rho\\langle c^2\\rangle$",
              "$\\mathrm{Pa}$"
            ]
          ]
        }
      ]
    }
  ]
};
