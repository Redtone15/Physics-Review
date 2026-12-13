window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-01"] = {
  "id": "topic-01",
  "number": 1,
  "title": "Physical quantities and units",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "A physical quantity is quoted as a numerical value together with a unit, and every quantity is either base or derived.",
    "The seven SI base quantities are mass, length, time, electric current, thermodynamic temperature, amount of substance and luminous intensity.",
    "A derived unit is a product or quotient of base units, so comparing base units on both sides of an equation tests its consistency.",
    "Every measurement carries an uncertainty; results are quoted as a value with an absolute or percentage uncertainty attached.",
    "Systematic errors shift all readings in one direction, while random errors scatter readings about a mean value.",
    "Scalars are specified by magnitude alone, while vectors require magnitude and direction and add by the triangle or parallelogram rule."
  ],
  "subtopics": [
    {
      "id": "t01-1",
      "number": "1.1",
      "title": "Physical quantities",
      "blocks": [
        {
          "type": "def",
          "term": "Physical quantity",
          "text": "A measurable property of a body or system, quoted as a numerical value together with a unit."
        },
        {
          "type": "p",
          "text": "A measurement compares the quantity with the unit in which the scale is calibrated, so a result is written as a numerical value followed by that unit."
        },
        {
          "type": "def",
          "term": "Base quantity",
          "text": "A physical quantity defined independently of every other quantity, on which all derived quantities are built."
        },
        {
          "type": "table",
          "head": [
            "Base quantity",
            "Symbol",
            "SI unit",
            "Unit symbol"
          ],
          "rows": [
            [
              "mass",
              "$m$",
              "kilogram",
              "$\\mathrm{kg}$"
            ],
            [
              "length",
              "$l$",
              "metre",
              "$\\mathrm{m}$"
            ],
            [
              "time",
              "$t$",
              "second",
              "$\\mathrm{s}$"
            ],
            [
              "electric current",
              "$I$",
              "ampere",
              "$\\mathrm{A}$"
            ],
            [
              "thermodynamic temperature",
              "$T$",
              "kelvin",
              "$\\mathrm{K}$"
            ],
            [
              "amount of substance",
              "$n$",
              "mole",
              "$\\mathrm{mol}$"
            ],
            [
              "luminous intensity",
              "$I_{\\mathrm{v}}$",
              "candela",
              "$\\mathrm{cd}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Derived quantities are formed by multiplying or dividing base quantities.",
            "Quantities of the same kind share the same units, which is the condition for adding or equating them.",
            "A base quantity has its own base unit; every other SI unit is a derived unit.",
            "A result such as $m = 2.0\\,\\mathrm{kg}$ separates the numerical value from the unit by a space."
          ]
        },
        {
          "type": "p",
          "text": "Area, volume, density and pressure are typical derived quantities: each is obtained from base quantities by multiplication or division rather than by a separate standard."
        }
      ]
    },
    {
      "id": "t01-2",
      "number": "1.2",
      "title": "SI units",
      "blocks": [
        {
          "type": "def",
          "term": "SI base unit",
          "text": "The agreed standard unit for one of the seven base quantities, defined by a physical or atomic standard."
        },
        {
          "type": "p",
          "text": "Every other SI unit is a derived unit, obtained by combining base units according to the defining equation of the quantity."
        },
        {
          "type": "table",
          "head": [
            "Derived unit",
            "Quantity",
            "Base-unit form"
          ],
          "rows": [
            [
              "$\\mathrm{N}$",
              "force",
              "$\\mathrm{kg\\,m\\,s^{-2}}$"
            ],
            [
              "$\\mathrm{J}$",
              "work or energy",
              "$\\mathrm{kg\\,m^{2}\\,s^{-2}}$"
            ],
            [
              "$\\mathrm{W}$",
              "power",
              "$\\mathrm{kg\\,m^{2}\\,s^{-3}}$"
            ],
            [
              "$\\mathrm{Pa}$",
              "pressure",
              "$\\mathrm{kg\\,m^{-1}\\,s^{-2}}$"
            ],
            [
              "$\\mathrm{Hz}$",
              "frequency",
              "$\\mathrm{s^{-1}}$"
            ],
            [
              "$\\mathrm{C}$",
              "electric charge",
              "$\\mathrm{A\\,s}$"
            ],
            [
              "$\\mathrm{V}$",
              "potential difference",
              "$\\mathrm{kg\\,m^{2}\\,s^{-3}\\,A^{-1}}$"
            ],
            [
              "$\\Omega$",
              "resistance",
              "$\\mathrm{kg\\,m^{2}\\,s^{-3}\\,A^{-2}}$"
            ]
          ]
        },
        {
          "type": "table",
          "head": [
            "Prefix",
            "Symbol",
            "Factor"
          ],
          "rows": [
            [
              "tera",
              "$\\mathrm{T}$",
              "$10^{12}$"
            ],
            [
              "giga",
              "$\\mathrm{G}$",
              "$10^{9}$"
            ],
            [
              "mega",
              "$\\mathrm{M}$",
              "$10^{6}$"
            ],
            [
              "kilo",
              "$\\mathrm{k}$",
              "$10^{3}$"
            ],
            [
              "centi",
              "$\\mathrm{c}$",
              "$10^{-2}$"
            ],
            [
              "milli",
              "$\\mathrm{m}$",
              "$10^{-3}$"
            ],
            [
              "micro",
              "$\\mu$",
              "$10^{-6}$"
            ],
            [
              "nano",
              "$\\mathrm{n}$",
              "$10^{-9}$"
            ],
            [
              "pico",
              "$\\mathrm{p}$",
              "$10^{-12}$"
            ]
          ]
        },
        {
          "type": "formula",
          "tex": "\\rho = \\frac{m}{V}",
          "label": "density as a derived quantity",
          "units": "\\mathrm{kg\\,m^{-3}}"
        },
        {
          "type": "formula",
          "tex": "p = \\frac{F}{A}",
          "label": "pressure as a derived quantity",
          "units": "\\mathrm{kg\\,m^{-1}\\,s^{-2}}"
        },
        {
          "type": "facts",
          "items": [
            "A prefix scales the size of a unit and leaves the dimension of the quantity unchanged.",
            "A quantity quoted in kilo-units equals the same quantity multiplied by $10^{3}$ when written in base units.",
            "Derived units combine freely, as in $\\mathrm{J\\,kg^{-1}\\,K^{-1}}$ for specific heat capacity.",
            "Only one prefix is attached to a unit, so a unit such as the kilogram takes no second prefix."
          ]
        },
        {
          "type": "p",
          "text": "Dimensional analysis treats the unit of a quantity as a product of powers of base units, which is why a unit check exposes an incorrect equation."
        },
        {
          "type": "def",
          "term": "Homogeneous equation",
          "text": "An equation in which every term reduces to the same combination of base units on both sides."
        },
        {
          "type": "p",
          "text": "Checking homogeneity means replacing every symbol by its base units and confirming that the two sides of the equation agree."
        },
        {
          "type": "formula",
          "tex": "v = u + a\\,t",
          "label": "homogeneity check for a velocity equation",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "s = u\\,t + \\frac{1}{2}\\,a\\,t^{2}",
          "label": "homogeneity check for a displacement equation",
          "units": "\\mathrm{m}"
        },
        {
          "type": "facts",
          "items": [
            "An equation is physically valid only if it is homogeneous in base units.",
            "Numerical factors such as 2 and $\\frac{1}{2}$ carry no units, so they do not affect homogeneity.",
            "Unit analysis cannot reveal a missing dimensionless factor or a wrong trigonometric term.",
            "Both sides of an equation, and every pair of quantities added together, must reduce to identical base units.",
            "An equation that is homogeneous may still be physically wrong if a constant or a direction factor is incorrect."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Unit check"
          ],
          "rows": [
            [
              "velocity, $v$",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "acceleration, $a$",
              "$\\mathrm{m\\,s^{-2}}$"
            ],
            [
              "force, $F$",
              "$\\mathrm{kg\\,m\\,s^{-2}}$"
            ],
            [
              "energy, $E$",
              "$\\mathrm{kg\\,m^{2}\\,s^{-2}}$"
            ],
            [
              "power, $P$",
              "$\\mathrm{kg\\,m^{2}\\,s^{-3}}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t01-3",
      "number": "1.3",
      "title": "Errors and uncertainties",
      "blocks": [
        {
          "type": "def",
          "term": "Systematic error",
          "text": "An error that shifts every reading by the same amount or in the same direction, caused by faulty apparatus or by a flawed procedure."
        },
        {
          "type": "def",
          "term": "Random error",
          "text": "An error that scatters readings about the true value in an unpredictable way, caused by fluctuations in observation or in conditions."
        },
        {
          "type": "def",
          "term": "Precision",
          "text": "The degree to which repeated readings agree with one another."
        },
        {
          "type": "def",
          "term": "Accuracy",
          "text": "The degree to which a reading agrees with the true value of the quantity."
        },
        {
          "type": "formula",
          "tex": "\\text{percentage uncertainty} = \\frac{\\Delta x}{x} \\times 100",
          "label": "percentage uncertainty of a measurement"
        },
        {
          "type": "formula",
          "tex": "\\frac{\\Delta z}{z} = \\frac{\\Delta x}{x} + \\frac{\\Delta y}{y}",
          "label": "combined fractional uncertainty for $z = x\\,y$ or $z = x/y$"
        },
        {
          "type": "formula",
          "tex": "\\frac{\\Delta z}{z} = n\\,\\frac{\\Delta x}{x}",
          "label": "fractional uncertainty for $z = x^{n}$"
        },
        {
          "type": "table",
          "head": [
            "Combination",
            "Rule for the uncertainty"
          ],
          "rows": [
            [
              "$z = x + y$",
              "$\\Delta z = \\Delta x + \\Delta y$"
            ],
            [
              "$z = x - y$",
              "$\\Delta z = \\Delta x + \\Delta y$"
            ],
            [
              "$z = x\\,y$",
              "percentage uncertainties add"
            ],
            [
              "$z = x/y$",
              "percentage uncertainties add"
            ],
            [
              "$z = x^{n}$",
              "percentage uncertainty multiplied by $n$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "For an analogue scale the reading uncertainty is half the smallest division.",
            "For a digital display the uncertainty is one unit in the last displayed digit.",
            "Repeated readings reduce random error, and the mean is a better estimate of the true value than a single reading.",
            "Systematic error is reduced by calibrating the instrument or by correcting a zero error.",
            "A result is quoted as value with uncertainty, the uncertainty given to one significant figure.",
            "High precision with low accuracy indicates a systematic error rather than a random one."
          ]
        },
        {
          "type": "p",
          "text": "The spread of repeated readings indicates the random uncertainty, while the displacement of the whole set from the true value indicates the systematic uncertainty."
        }
      ]
    },
    {
      "id": "t01-4",
      "number": "1.4",
      "title": "Scalars and vectors",
      "blocks": [
        {
          "type": "def",
          "term": "Scalar",
          "text": "A quantity with magnitude only, fully specified by a number and a unit."
        },
        {
          "type": "def",
          "term": "Vector",
          "text": "A quantity with both magnitude and direction, added by direction as well as by size."
        },
        {
          "type": "facts",
          "items": [
            "Scalars include distance, speed, mass, time, energy, power and temperature.",
            "Vectors include displacement, velocity, acceleration, force, weight, momentum and electric field strength.",
            "A vector is written in bold or with an arrow above its symbol, and its magnitude is written in ordinary italics."
          ]
        },
        {
          "type": "formula",
          "tex": "F_{x} = F\\cos\\theta, \\quad F_{y} = F\\sin\\theta",
          "label": "resolving a force at angle $\\theta$ into perpendicular components",
          "units": "\\mathrm{N}"
        },
        {
          "type": "formula",
          "tex": "R = \\sqrt{F_{1}^{2} + F_{2}^{2} + 2F_{1}F_{2}\\cos\\theta}",
          "label": "resultant of two vectors with angle $\\theta$ between them"
        },
        {
          "type": "formula",
          "tex": "\\tan\\theta = \\frac{F_{y}}{F_{x}}",
          "label": "direction of a resultant from its components"
        },
        {
          "type": "facts",
          "items": [
            "Vectors add tip to tail, and the resultant joins the start of the first vector to the end of the last.",
            "Reversing a vector and adding it performs vector subtraction.",
            "Moving a vector parallel to itself does not change it, so vectors may be drawn anywhere on a diagram.",
            "Three coplanar forces in equilibrium form a closed triangle when drawn tip to tail.",
            "The magnitude of a resultant never exceeds the sum of the magnitudes of its components."
          ]
        },
        {
          "type": "p",
          "text": "Perpendicular components are independent, so each direction of a motion or force problem can be solved as a separate one-dimensional problem."
        },
        {
          "type": "facts",
          "items": [
            "A negative component denotes a vector pointing opposite to the chosen positive direction.",
            "A force whose components are known has a resultant magnitude and direction fixed by the two components alone."
          ]
        }
      ]
    }
  ]
};
