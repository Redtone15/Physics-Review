window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-09"] = {
  "id": "topic-09",
  "number": 9,
  "title": "Electricity",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "Electric current is the rate of flow of charge, $I = \\Delta Q/\\Delta t$, and charge is quantised in units of the elementary charge $e = 1.6 \\times 10^{-19}\\,\\mathrm{C}$.",
    "The current in a conductor is related to the motion of charge carriers by $I = nAvq$, where $n$ is the number density and $v$ is the drift speed.",
    "Potential difference is the work done per unit charge between two points, $V = W/Q$; the e.m.f. of a source is the energy converted into electrical form per unit charge.",
    "Electrical power is the rate of energy transfer, $P = VI$, with $P = I^2R = V^2/R$ for a resistor.",
    "Resistance is the ratio $R = V/I$; for a metallic conductor at constant temperature $V \\propto I$, which is Ohm's law.",
    "Resistivity is a property of the material: $R = \\rho L/A$, with $\\rho$ in $\\Omega\\,\\mathrm{m}$; it increases with temperature for metals and decreases for thermistors.",
    "The I-V characteristics of a resistor, a filament lamp and a semiconductor diode differ because their resistance changes with temperature or with the direction of current."
  ],
  "subtopics": [
    {
      "id": "t09-1",
      "number": "9.1",
      "title": "Electric current",
      "blocks": [
        {
          "type": "def",
          "term": "Electric current",
          "text": "Electric current is the rate of flow of electric charge through a cross-section of a conductor; it is measured in amperes, where $1\\,\\mathrm{A} = 1\\,\\mathrm{C\\,s^{-1}}$."
        },
        {
          "type": "def",
          "term": "Conventional current",
          "text": "Conventional current is the direction in which positive charge would flow from the positive terminal of a source to the negative terminal; in a metal the electrons drift in the opposite direction."
        },
        {
          "type": "formula",
          "tex": "I = \\frac{\\Delta Q}{\\Delta t}",
          "label": "Current as rate of charge flow",
          "units": "[I] = \\mathrm{A},\\; [Q] = \\mathrm{C},\\; [t] = \\mathrm{s}"
        },
        {
          "type": "formula",
          "tex": "Q = I\\,t",
          "label": "Charge transferred",
          "units": "[Q] = \\mathrm{C},\\; [I] = \\mathrm{A},\\; [t] = \\mathrm{s}"
        },
        {
          "type": "formula",
          "tex": "I = nAvq",
          "label": "Current in terms of drift velocity",
          "units": "[n] = \\mathrm{m^{-3}},\\; [A] = \\mathrm{m^2},\\; [v] = \\mathrm{m\\,s^{-1}},\\; [q] = \\mathrm{C}"
        },
        {
          "type": "facts",
          "items": [
            "Charge is quantised: the charge on any object is a whole-number multiple of the elementary charge $e = 1.6 \\times 10^{-19}\\,\\mathrm{C}$.",
            "In the relation $I = nAvq$, $n$ is the number of charge carriers per unit volume, $A$ is the cross-sectional area of the conductor, $v$ is the drift speed and $q$ is the charge on each carrier.",
            "The drift speed of electrons in a metal is typically of the order of $10^{-4}\\,\\mathrm{m\\,s^{-1}}$, far smaller than the speed at which the electrical signal travels along the wire.",
            "The charge carriers differ between materials: free electrons in metals, positive and negative ions in electrolytes, and electrons and holes in semiconductors."
          ]
        },
        {
          "type": "p",
          "text": "A current is established quickly when a circuit is completed because the electric field is set up along the wire at close to the speed of light. The electrons themselves move slowly, but every electron in the wire begins to drift almost at once, so charge flows through a lamp as soon as the switch is closed."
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
              "current",
              "$\\mathrm{A}$"
            ],
            [
              "$\\Delta Q$",
              "charge transferred",
              "$\\mathrm{C}$"
            ],
            [
              "$t$",
              "time interval",
              "$\\mathrm{s}$"
            ],
            [
              "$n$",
              "charge carrier number density",
              "$\\mathrm{m^{-3}}$"
            ],
            [
              "$A$",
              "cross-sectional area",
              "$\\mathrm{m^2}$"
            ],
            [
              "$v$",
              "drift speed",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "$q$",
              "charge on each carrier",
              "$\\mathrm{C}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "In a series circuit the current is the same at every point, because charge does not accumulate at any section of the wire.",
            "For a given conductor and carrier density, a larger current corresponds to a larger drift speed; a thin section of wire carries the same current as a thick section, so the drift speed is higher in the thin section.",
            "The coulomb is the charge that passes a point when a current of one ampere flows for one second; the ampere is the base SI unit of current."
          ]
        }
      ]
    },
    {
      "id": "t09-2",
      "number": "9.2",
      "title": "Potential difference and power",
      "blocks": [
        {
          "type": "def",
          "term": "Potential difference",
          "text": "The potential difference between two points in a circuit is the work done by the electric field in moving unit positive charge between the points, measured in volts."
        },
        {
          "type": "def",
          "term": "Electromotive force",
          "text": "The electromotive force of a source is the energy converted from other forms into electrical form per unit charge that the source drives around a complete circuit."
        },
        {
          "type": "formula",
          "tex": "V = \\frac{W}{Q}",
          "label": "Potential difference and work done",
          "units": "[V] = \\mathrm{V},\\; [W] = \\mathrm{J},\\; [Q] = \\mathrm{C}"
        },
        {
          "type": "formula",
          "tex": "P = VI",
          "label": "Electrical power",
          "units": "[P] = \\mathrm{W},\\; [V] = \\mathrm{V},\\; [I] = \\mathrm{A}"
        },
        {
          "type": "formula",
          "tex": "P = I^2R = \\frac{V^2}{R}",
          "label": "Power dissipated in a resistor",
          "units": "[P] = \\mathrm{W},\\; [I] = \\mathrm{A},\\; [R] = \\Omega"
        },
        {
          "type": "p",
          "text": "A potential difference across a component is a fall in electrical energy: each coulomb of charge loses energy $V\\,\\mathrm{J}$ as it passes through the component. An e.m.f. is a rise in electrical energy, because the source converts other forms of energy into electrical energy for each coulomb it drives round the circuit."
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
              "$V$",
              "potential difference",
              "$\\mathrm{V}$"
            ],
            [
              "$E$",
              "electromotive force",
              "$\\mathrm{V}$"
            ],
            [
              "$W$",
              "work done or energy transferred",
              "$\\mathrm{J}$"
            ],
            [
              "$Q$",
              "charge moved",
              "$\\mathrm{C}$"
            ],
            [
              "$P$",
              "power",
              "$\\mathrm{W}$"
            ],
            [
              "$I$",
              "current",
              "$\\mathrm{A}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "One volt is one joule per coulomb: $1\\,\\mathrm{V} = 1\\,\\mathrm{J\\,C^{-1}}$, and one watt is one joule per second.",
            "The power dissipated by a component is the rate at which electrical energy is converted into other forms, so $P = VI$ applies to any component whatever its resistance.",
            "The equations $P = I^2R$ and $P = V^2/R$ apply to a resistor, for which $V = IR$; they show that power is proportional to the square of the current or of the voltage.",
            "The energy transferred in a time $t$ is $E = Pt$; domestic electrical energy is commonly quoted in kilowatt-hours, where $1\\,\\mathrm{kW\\,h} = 3.6 \\times 10^{6}\\,\\mathrm{J}$.",
            "A source of e.m.f. transfers energy to the charge carriers at the rate $EI$; a resistor converts electrical energy into internal energy and the surrounding air at the rate $I^2R$."
          ]
        }
      ]
    },
    {
      "id": "t09-3",
      "number": "9.3",
      "title": "Resistance and resistivity",
      "blocks": [
        {
          "type": "def",
          "term": "Resistance",
          "text": "The resistance of a component is the ratio of the potential difference across it to the current through it, $R = V/I$; it is measured in ohms, where $1\\,\\Omega = 1\\,\\mathrm{V\\,A^{-1}}$."
        },
        {
          "type": "def",
          "term": "Ohm's law",
          "text": "For a metallic conductor at constant temperature, the current through it is directly proportional to the potential difference across it, so its resistance is constant."
        },
        {
          "type": "formula",
          "tex": "R = \\frac{V}{I}",
          "label": "Resistance",
          "units": "[R] = \\Omega,\\; [V] = \\mathrm{V},\\; [I] = \\mathrm{A}"
        },
        {
          "type": "formula",
          "tex": "R = \\frac{\\rho L}{A},\\qquad \\rho = \\frac{RA}{L}",
          "label": "Resistivity of a wire",
          "units": "[\\rho] = \\Omega\\,\\mathrm{m},\\; [L] = \\mathrm{m},\\; [A] = \\mathrm{m^2}"
        },
        {
          "type": "p",
          "text": "Resistance is a property of a particular component and depends on its shape as well as its material. Resistivity is a property of the material alone: a longer wire has greater resistance and a thicker wire has smaller resistance, in proportion to $L/A$."
        },
        {
          "type": "facts",
          "items": [
            "The resistivity of a metal increases as its temperature rises, because the thermal vibration of the lattice ions increases and the electrons are scattered more strongly.",
            "The resistance of a thermistor decreases as its temperature rises, so it is used as a temperature sensor in potential divider circuits.",
            "The resistance of a light-dependent resistor falls as the light intensity on it increases.",
            "For a metallic conductor the I-V graph is a straight line through the origin, since $R$ is constant at constant temperature.",
            "For a filament lamp the I-V graph becomes less steep as the voltage increases, because the filament temperature and the resistance both rise.",
            "For a semiconductor diode the current is negligible when it is reverse-biased and rises steeply above about $0.7\\,\\mathrm{V}$ when it is forward-biased."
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
              "$R$",
              "resistance",
              "$\\Omega$"
            ],
            [
              "$\\rho$",
              "resistivity",
              "$\\Omega\\,\\mathrm{m}$"
            ],
            [
              "$L$",
              "length of the conductor",
              "$\\mathrm{m}$"
            ],
            [
              "$A$",
              "cross-sectional area",
              "$\\mathrm{m^2}$"
            ],
            [
              "$V$",
              "potential difference",
              "$\\mathrm{V}$"
            ],
            [
              "$I$",
              "current",
              "$\\mathrm{A}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "With current plotted on the vertical axis and potential difference on the horizontal axis, the gradient of an I-V graph is $1/R$, so a steeper graph corresponds to a smaller resistance. A component obeys Ohm's law only where its I-V graph is a straight line through the origin; a filament lamp and a diode do not satisfy that condition."
        },
        {
          "type": "table",
          "head": [
            "Component",
            "I-V characteristic",
            "Reason"
          ],
          "rows": [
            [
              "Ohmic resistor",
              "straight line through the origin",
              "resistance constant at fixed temperature"
            ],
            [
              "Filament lamp",
              "curve that flattens as the voltage rises",
              "resistance rises as the filament heats up"
            ],
            [
              "Semiconductor diode",
              "almost zero current in reverse; steep rise in forward",
              "the junction conducts only above a threshold voltage"
            ]
          ]
        }
      ]
    }
  ]
};
