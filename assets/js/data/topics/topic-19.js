window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-19"] = {
  "id": "topic-19",
  "number": 19,
  "title": "Capacitance",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Capacitance is the charge stored per unit potential difference across the plates: $C=\\frac{Q}{V}$, measured in farads, where $1\\ \\mathrm{F}=1\\ \\mathrm{C\\,V^{-1}}$.",
    "A parallel-plate capacitor has $C=\\frac{\\varepsilon_0\\varepsilon_r A}{d}$; inserting a dielectric of relative permittivity $\\varepsilon_r$ increases the capacitance by the factor $\\varepsilon_r$.",
    "Capacitors in parallel add, $C=C_1+C_2+\\ldots$, because each has the same potential difference and the charges add; in series the reciprocals add, because each carries the same charge and the potential differences add.",
    "The energy stored by a capacitor is $W=\\frac{1}{2}QV=\\frac{1}{2}CV^2=\\frac{Q^2}{2C}$, equal to the area under the graph of potential difference against charge.",
    "A capacitor discharging through a resistor follows $q=q_0e^{-\\frac{t}{RC}}$ and $I=I_0e^{-\\frac{t}{RC}}$, with time constant $\\tau=RC$ equal to the time for the charge to fall to $\\frac{1}{e}$ of its initial value.",
    "The half-life of a capacitor discharge is $RC\\ln 2=0.69\\,RC$, and a graph of $\\ln V$ against time is a straight line of gradient $-\\frac{1}{RC}$."
  ],
  "subtopics": [
    {
      "id": "t19-1",
      "number": "19.1",
      "title": "Capacitors and capacitance",
      "blocks": [
        {
          "type": "def",
          "term": "Capacitance",
          "text": "The charge stored on one plate of a capacitor divided by the potential difference between the plates, $C=\\frac{Q}{V}$; the ability of a system to store charge per unit potential difference."
        },
        {
          "type": "def",
          "term": "The farad",
          "text": "The capacitance of a capacitor that stores one coulomb of charge when the potential difference between its plates is one volt; $1\\ \\mathrm{F}=1\\ \\mathrm{C\\,V^{-1}}$."
        },
        {
          "type": "formula",
          "tex": "C = \\frac{Q}{V}, \\qquad Q = CV",
          "label": "Capacitance and stored charge",
          "units": "[C]=\\mathrm{F},\\quad [Q]=\\mathrm{C},\\quad [V]=\\mathrm{V}"
        },
        {
          "type": "formula",
          "tex": "C = \\frac{\\varepsilon_0\\varepsilon_r A}{d}",
          "label": "Capacitance of a parallel-plate capacitor",
          "units": "[A]=\\mathrm{m^2},\\quad [d]=\\mathrm{m},\\quad \\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{F\\,m^{-1}}"
        },
        {
          "type": "p",
          "text": "A capacitor consists of two conducting plates separated by an insulator, the dielectric. When a potential difference is applied, equal and opposite charges accumulate on the two plates, and the charge $Q$ in the definition is the magnitude of the charge on either plate. The dielectric becomes polarised, which partly cancels the field inside it and allows more charge to be stored for the same potential difference."
        },
        {
          "type": "facts",
          "items": [
            "The relative permittivity $\\varepsilon_r$ of a dielectric is the ratio of the permittivity of the material to that of free space, $\\varepsilon_r=\\frac{\\varepsilon}{\\varepsilon_0}$, and it is dimensionless.",
            "Inserting a dielectric between the plates increases the capacitance by the factor $\\varepsilon_r$.",
            "Increasing the plate area or decreasing the plate separation increases the capacitance, since a larger area stores more charge and a smaller separation gives a stronger field for the same potential difference.",
            "Practical capacitances are commonly between $\\mathrm{pF}$ and $\\mathrm{mF}$, so the submultiples $\\mu\\mathrm{F}$ and $\\mathrm{pF}$ are used, with $1\\ \\mu\\mathrm{F}=10^{-6}\\ \\mathrm{F}$ and $1\\ \\mathrm{pF}=10^{-12}\\ \\mathrm{F}$.",
            "A capacitor blocks steady direct current but passes alternating current, because the charging current persists only while the potential difference is changing."
          ]
        },
        {
          "type": "p",
          "text": "In parallel, the capacitors are connected across the same two nodes, so the potential difference $V$ is common to all of them; the charges $Q_1=C_1V$ and $Q_2=C_2V$ add, giving a total charge $\\left(C_1+C_2\\right)V$, so the capacitances add. In series, the isolated sections of conductor between the capacitors must have equal and opposite charges induced on them, so the charge $Q$ is common; the potential differences $\\frac{Q}{C_1}$ and $\\frac{Q}{C_2}$ add, so the reciprocals of the capacitances add."
        },
        {
          "type": "formula",
          "tex": "C_{\\text{parallel}} = C_1+C_2+C_3+\\ldots; \\qquad \\frac{1}{C_{\\text{series}}} = \\frac{1}{C_1}+\\frac{1}{C_2}+\\frac{1}{C_3}+\\ldots",
          "label": "Combined capacitance of parallel and series combinations",
          "units": "[C]=\\mathrm{F}"
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Parallel combination",
            "Series combination"
          ],
          "rows": [
            [
              "Potential difference",
              "same across each",
              "adds to give the total"
            ],
            [
              "Charge",
              "adds to give the total",
              "same on each"
            ],
            [
              "Capacitance",
              "$C_1+C_2+\\ldots$",
              "$\\left(\\frac{1}{C_1}+\\frac{1}{C_2}+\\ldots\\right)^{-1}$"
            ],
            [
              "Equivalent capacitor",
              "stores the total charge at the common potential difference",
              "stores the common charge at the total potential difference"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "The parallel rule for capacitors has the same form as the series rule for resistors, and the series rule for capacitors the same form as the parallel rule for resistors.",
            "Two identical capacitors $C$ in series have a combined capacitance $\\frac{C}{2}$, and in parallel a combined capacitance $2C$.",
            "Adding a capacitor in parallel always increases the total capacitance; adding one in series always decreases it.",
            "The potential differences across capacitors in series divide in inverse proportion to their capacitances, so the smaller capacitance has the larger potential difference.",
            "For a network containing both series and parallel sections, the combination is reduced to a single equivalent capacitance by applying the rules to the simplest sections first.",
            "Capacitors are connected in parallel in smoothing circuits, where a large total capacitance is required, and in series where the applied potential difference must be shared between them."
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
              "C",
              "Capacitance",
              "$\\mathrm{F}$"
            ],
            [
              "Q",
              "Charge stored on one plate",
              "$\\mathrm{C}$"
            ],
            [
              "V",
              "Potential difference between the plates",
              "$\\mathrm{V}$"
            ],
            [
              "A",
              "Area of overlap of the plates",
              "$\\mathrm{m^2}$"
            ],
            [
              "d",
              "Separation of the plates",
              "$\\mathrm{m}$"
            ],
            [
              "$\\varepsilon_r$",
              "Relative permittivity of the dielectric",
              "$\\text{dimensionless}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t19-2",
      "number": "19.2",
      "title": "Energy stored in a capacitor",
      "blocks": [
        {
          "type": "def",
          "term": "Energy stored by a capacitor",
          "text": "The work done in charging the capacitor, equal to the area under the graph of potential difference against charge and stored as electric potential energy in the field between the plates."
        },
        {
          "type": "formula",
          "tex": "W = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2 = \\frac{Q^2}{2C}",
          "label": "Energy stored in a capacitor",
          "units": "[W]=\\mathrm{J},\\quad [Q]=\\mathrm{C},\\quad [V]=\\mathrm{V},\\quad [C]=\\mathrm{F}"
        },
        {
          "type": "p",
          "text": "When a charge $\\Delta Q$ is added at potential difference $V$, the work done is $V\\,\\Delta Q$, which is the area of the strip under the graph of $V$ against $Q$. Since $V=\\frac{Q}{C}$, the graph is a straight line through the origin and the total area under it is the triangle $\\frac{1}{2}QV$."
        },
        {
          "type": "facts",
          "items": [
            "The three forms $\\frac{1}{2}QV$, $\\frac{1}{2}CV^2$ and $\\frac{Q^2}{2C}$ are equivalent because $Q=CV$.",
            "The energy stored is proportional to the square of the potential difference, so doubling the potential difference quadruples the stored energy.",
            "The energy is stored in the electric field between the plates, with energy density proportional to the square of the field strength.",
            "When a capacitor is discharged through a resistor, the stored energy is transferred to the resistor as thermal energy.",
            "A battery that charges a capacitor from zero supplies charge $Q$ at the full potential difference $V$, so it transfers energy $QV$, of which only $\\frac{1}{2}QV$ is stored and the other half is dissipated in the resistance of the circuit.",
            "A charged capacitor can deliver its stored energy rapidly, which is why capacitors are used in camera flashes, defibrillators and smoothing circuits."
          ]
        },
        {
          "type": "table",
          "head": [
            "Expression",
            "Use",
            "Depends on"
          ],
          "rows": [
            [
              "$W=\\frac{1}{2}QV$",
              "charge and potential difference both known",
              "Q and V"
            ],
            [
              "$W=\\frac{1}{2}CV^2$",
              "capacitance and potential difference known",
              "C and V"
            ],
            [
              "$W=\\frac{Q^2}{2C}$",
              "charge and capacitance known",
              "Q and C"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "The energy remaining when the potential difference falls to half its initial value is one quarter of the initial energy, because $W\\propto V^2$.",
            "Capacitors store energy without chemical reactions, so they can be charged and discharged many times without the degradation of a battery.",
            "The large energy stored at high potential difference makes a capacitor dangerous to handle even after the supply is disconnected.",
            "Two identical charged capacitors connected in parallel share their charge, and the total stored energy afterwards is less than before because energy is dissipated in the connecting leads."
          ]
        }
      ]
    },
    {
      "id": "t19-3",
      "number": "19.3",
      "title": "Discharging a capacitor",
      "blocks": [
        {
          "type": "def",
          "term": "Time constant",
          "text": "The product $\\tau=RC$ of the resistance and capacitance in a discharging circuit, equal to the time taken for the charge to fall to $\\frac{1}{e}$ of its initial value, about $37\\%$."
        },
        {
          "type": "formula",
          "tex": "q = q_0\\,e^{-\\frac{t}{RC}}",
          "label": "Charge on a discharging capacitor",
          "units": "[q]=\\mathrm{C},\\quad [R]=\\Omega,\\quad [C]=\\mathrm{F},\\quad [t]=\\mathrm{s}"
        },
        {
          "type": "formula",
          "tex": "I = I_0\\,e^{-\\frac{t}{RC}} = -\\frac{\\mathrm{d}q}{\\mathrm{d}t}",
          "label": "Discharge current",
          "units": "[I]=\\mathrm{A},\\quad I_0=\\frac{V_0}{R}"
        },
        {
          "type": "formula",
          "tex": "\\tau = RC, \\qquad t_{\\frac{1}{2}} = RC\\ln 2 \\approx 0.69\\,RC",
          "label": "Time constant and half-life of the discharge",
          "units": "[\\tau]=\\mathrm{s},\\quad [R]=\\Omega,\\quad [C]=\\mathrm{F}"
        },
        {
          "type": "p",
          "text": "In a discharge circuit the capacitor, resistor and switch are in series. The potential difference across the capacitor drives a current through the resistor, and that current removes charge from the plates. The rate of removal is proportional to the charge remaining, since $I=\\frac{V}{R}=\\frac{q}{RC}$, which gives $\\frac{\\mathrm{d}q}{\\mathrm{d}t}=-\\frac{q}{RC}$ and hence an exponential decay with time constant $RC$."
        },
        {
          "type": "facts",
          "items": [
            "The decay is exponential: every interval of duration $RC$ reduces the charge and the current to the same fraction of their values at the start of the interval.",
            "The potential difference and the current both decay exponentially with the same time constant, because $V=\\frac{q}{C}$ and $I=\\frac{V}{R}$.",
            "The graph of charge against time is a decaying exponential curve, while the graph of $\\ln q$ against time is a straight line of gradient $-\\frac{1}{RC}$.",
            "Increasing the resistance or the capacitance increases the time constant, so the capacitor discharges more slowly.",
            "A large time constant is required for a circuit that must hold its charge for a long time, such as a timing circuit or a memory back-up circuit; a small time constant gives a rapid discharge.",
            "The area under the graph of current against time during the discharge equals the total charge that flowed, $q_0$, because charge is conserved."
          ]
        },
        {
          "type": "table",
          "head": [
            "Time",
            "Fraction of initial charge remaining",
            "Fraction of initial energy remaining"
          ],
          "rows": [
            [
              "$t=0$",
              "$1$",
              "$1$"
            ],
            [
              "$t=\\tau$",
              "$e^{-1}=0.37$",
              "$e^{-2}=0.14$"
            ],
            [
              "$t=2\\tau$",
              "$e^{-2}=0.14$",
              "$e^{-4}=0.02$"
            ],
            [
              "$t=t_{\\frac{1}{2}}$",
              "$0.50$",
              "$0.25$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "After one time constant the charge, potential difference and current are each $\\frac{1}{e}\\approx37\\%$ of their initial values, and after two time constants about $13.5\\%$.",
            "The half-life of the discharge, $RC\\ln 2$, is the time for the charge to halve and is independent of the initial charge.",
            "During the discharge the total stored energy falls exponentially, and the energy is dissipated as thermal energy in the resistor.",
            "The same exponential form applies to the charging of a capacitor through a resistor, where the charge approaches its final value $CV_0$ according to $q=CV_0\\left(1-e^{-\\frac{t}{RC}}\\right)$."
          ]
        }
      ]
    }
  ]
};
