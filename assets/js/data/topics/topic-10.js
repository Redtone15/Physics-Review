window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-10"] = {
  "id": "topic-10",
  "number": 10,
  "title": "D.C. circuits",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "A source of e.m.f. has internal resistance, so the terminal potential difference falls below the e.m.f. when current is drawn: $V = \\varepsilon - Ir$.",
    "The current from a source driving an external resistance $R$ is $I = \\varepsilon/(R+r)$; the lost volts are $Ir$.",
    "Kirchhoff's first law expresses conservation of charge at a junction; the second law expresses conservation of energy around a closed loop.",
    "In series, resistances add and the current is the same through every component; in parallel, the p.d. is the same and the reciprocals of the resistances add.",
    "A potential divider splits a supply p.d. in the ratio of the resistances: $V_{out} = V_{in}\\,R_2/(R_1 + R_2)$.",
    "A thermistor or light-dependent resistor in a potential divider converts a change in temperature or illumination into a change in output p.d.",
    "A voltmeter must have a high resistance so that it draws negligible current; a low-resistance meter would change the p.d. it is measuring."
  ],
  "subtopics": [
    {
      "id": "t10-1",
      "number": "10.1",
      "title": "Practical circuits",
      "blocks": [
        {
          "type": "p",
          "text": "A complete circuit contains a source of e.m.f., connecting wires and one or more components. The source converts other forms of energy into electrical energy, and the components convert electrical energy into other forms. In a simple series circuit the current through the source is the same as the current through the external components."
        },
        {
          "type": "def",
          "term": "Electromotive force",
          "text": "The electromotive force of a source is the energy converted from other forms into electrical form per unit charge that the source drives around a complete circuit."
        },
        {
          "type": "def",
          "term": "Internal resistance",
          "text": "The internal resistance of a source is the resistance of its internal material, which dissipates energy as heat when current flows and makes the terminal potential difference less than the e.m.f."
        },
        {
          "type": "formula",
          "tex": "\\varepsilon = I(R + r)",
          "label": "E.m.f., current and internal resistance",
          "units": "[\\varepsilon] = \\mathrm{V},\\; [I] = \\mathrm{A},\\; [R] = \\Omega,\\; [r] = \\Omega"
        },
        {
          "type": "formula",
          "tex": "V = \\varepsilon - Ir",
          "label": "Terminal potential difference",
          "units": "[V] = \\mathrm{V},\\; [\\varepsilon] = \\mathrm{V},\\; [I] = \\mathrm{A},\\; [r] = \\Omega"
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
              "$\\varepsilon$",
              "electromotive force",
              "$\\mathrm{V}$"
            ],
            [
              "$V$",
              "terminal potential difference",
              "$\\mathrm{V}$"
            ],
            [
              "$I$",
              "current",
              "$\\mathrm{A}$"
            ],
            [
              "$R$",
              "external resistance",
              "$\\Omega$"
            ],
            [
              "$r$",
              "internal resistance",
              "$\\Omega$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "The terminal p.d. of a source is the p.d. across its terminals; it equals the e.m.f. when no current flows, as when the circuit is open.",
            "The lost volts are the p.d. across the internal resistance; the terminal p.d. is the e.m.f. minus the lost volts, $V = \\varepsilon - Ir$.",
            "The current delivered to an external resistance $R$ is $\\varepsilon/(R+r)$; the greatest current, when $R = 0$, is $\\varepsilon/r$.",
            "Internal resistance heats the source and reduces the power delivered to the external circuit; it increases as a cell ages."
          ]
        },
        {
          "type": "facts",
          "items": [
            "An ammeter is connected in series and should have a low resistance so that it does not change the current it measures.",
            "A voltmeter is connected in parallel and should have a high resistance so that it draws negligible current from the circuit.",
            "A high-resistance voltmeter across a source reads slightly less than the e.m.f., because a small current still flows through the internal resistance.",
            "Standard circuit symbols represent cells, batteries, resistors, thermistors, light-dependent resistors, diodes, capacitors, switches, ammeters and voltmeters; circuit diagrams use these symbols to show connections."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The internal resistance of a cell can be found by recording the terminal p.d. for several different currents and plotting $V$ against $I$; the intercept on the $V$ axis is the e.m.f. and the gradient is $-r$.",
            "Cells connected in series have a total e.m.f. equal to the sum of the individual e.m.f.s and a total internal resistance equal to the sum of the individual internal resistances."
          ]
        },
        {
          "type": "p",
          "text": "The e.m.f. of a source is fixed by its construction, but the terminal p.d. depends on the current drawn. As more components are connected in parallel across a source the external resistance falls, the current rises and the terminal p.d. falls further below the e.m.f."
        }
      ]
    },
    {
      "id": "t10-2",
      "number": "10.2",
      "title": "Kirchhoff's laws",
      "blocks": [
        {
          "type": "def",
          "term": "Kirchhoff's first law",
          "text": "At any junction in a circuit, the total current entering the junction equals the total current leaving it; the law follows from conservation of charge."
        },
        {
          "type": "def",
          "term": "Kirchhoff's second law",
          "text": "Around any closed loop in a circuit, the algebraic sum of the e.m.f.s equals the algebraic sum of the potential differences across the resistances; the law follows from conservation of energy."
        },
        {
          "type": "formula",
          "tex": "\\sum I_{in} = \\sum I_{out}",
          "label": "Kirchhoff's first law",
          "units": "[I] = \\mathrm{A}"
        },
        {
          "type": "formula",
          "tex": "\\sum \\varepsilon = \\sum IR",
          "label": "Kirchhoff's second law",
          "units": "[\\varepsilon] = \\mathrm{V},\\; [I] = \\mathrm{A},\\; [R] = \\Omega"
        },
        {
          "type": "formula",
          "tex": "R_s = R_1 + R_2 + \\ldots,\\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\ldots",
          "label": "Resistance in series and in parallel",
          "units": "[R] = \\Omega"
        },
        {
          "type": "p",
          "text": "The first law states that charge does not accumulate at a junction when the current is steady. The second law states that the energy gained per unit charge from the sources in a loop equals the energy lost per unit charge in the resistances of that loop."
        },
        {
          "type": "facts",
          "items": [
            "In a series circuit the current is the same through every component, and the p.d.s across the components add to the supply p.d.",
            "In a parallel circuit the p.d. across each branch is the same, and the currents in the branches add to the total current.",
            "Two resistors in parallel have combined resistance $R_1R_2/(R_1 + R_2)$, which is smaller than either resistance.",
            "The laws apply to any network, however complex; they are used to determine unknown currents and p.d.s without reducing every circuit to a simple series or parallel combination.",
            "For a loop, the direction chosen as positive is arbitrary: a current flowing against the chosen direction contributes a negative term once the assumed directions are fixed."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Series circuit",
            "Parallel circuit"
          ],
          "rows": [
            [
              "Current",
              "same in every component",
              "divides between branches"
            ],
            [
              "Potential difference",
              "p.d.s add to the supply p.d.",
              "same across each branch"
            ],
            [
              "Resistance",
              "$R_s = R_1 + R_2 + \\ldots$",
              "$1/R_p = 1/R_1 + 1/R_2 + \\ldots$"
            ],
            [
              "Effect of adding a component",
              "total resistance increases",
              "total resistance decreases"
            ]
          ]
        }
      ]
    },
    {
      "id": "t10-3",
      "number": "10.3",
      "title": "Potential dividers",
      "blocks": [
        {
          "type": "def",
          "term": "Potential divider",
          "text": "A potential divider is a circuit of two or more components in series across a supply, which provides an output potential difference that is a fixed fraction of the supply potential difference."
        },
        {
          "type": "formula",
          "tex": "V_{out} = V_{in}\\,\\frac{R_2}{R_1 + R_2}",
          "label": "Output of a two-resistor potential divider",
          "units": "[V] = \\mathrm{V},\\; [R_1] = \\Omega,\\; [R_2] = \\Omega"
        },
        {
          "type": "formula",
          "tex": "\\frac{V_1}{V_2} = \\frac{R_1}{R_2}",
          "label": "P.d.s in proportion to resistance",
          "units": "[V] = \\mathrm{V},\\; [R] = \\Omega"
        },
        {
          "type": "p",
          "text": "The same current flows through both resistors of a potential divider, so the p.d. across each is proportional to its resistance. The output is taken across one of the resistors, and its value is the fraction of the supply p.d. equal to that resistance divided by the total resistance."
        },
        {
          "type": "facts",
          "items": [
            "A thermistor with a negative temperature coefficient in series with a fixed resistor can be used as a temperature sensor: as temperature rises its resistance falls, so the p.d. across the fixed resistor rises.",
            "A light-dependent resistor whose resistance falls as illumination increases can be used as a light sensor; the output may be taken across the fixed resistor or across the light-dependent resistor, giving opposite responses.",
            "A potentiometer is a variable potential divider: moving the contact changes the resistance in each part of the circuit and therefore gives a continuously variable output p.d.",
            "A load connected across the output resistor acts in parallel with it, lowering the resistance of that section and therefore lowering the output p.d.; the divider is designed with resistor values that keep this loading effect small.",
            "The output p.d. keeps its designed value only while the load draws negligible current; a voltmeter used to check the output must therefore have a high resistance."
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
              "$V_{in}$",
              "supply potential difference",
              "$\\mathrm{V}$"
            ],
            [
              "$V_{out}$",
              "output potential difference",
              "$\\mathrm{V}$"
            ],
            [
              "$R_1$",
              "resistance of the upper section",
              "$\\Omega$"
            ],
            [
              "$R_2$",
              "resistance of the lower section",
              "$\\Omega$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "A potential divider is used to supply a component with a p.d. smaller than the source p.d. The design fixes the output p.d. when the supply p.d. and the resistances are known; if the resistance of one section changes with temperature or illumination, the output p.d. becomes a measure of that physical quantity."
        }
      ]
    }
  ]
};
