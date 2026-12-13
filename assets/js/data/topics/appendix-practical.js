window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["appendix-practical"] = {
  "id": "appendix-practical",
  "number": 0,
  "title": "Practical skills",
  "level": "AP",
  "papers": [
    3,
    5
  ],
  "summary": [
    "A measurement is quoted as a value with an absolute uncertainty and a unit; a reading from an analogue scale is taken to half the smallest division, and a digital reading to the last digit.",
    "The percentage uncertainty of a reading falls as the reading becomes larger, so the largest available reading of each instrument is used.",
    "Uncertainties are combined by worst case: absolute uncertainties add for a sum or difference, and percentage uncertainties add for a product or quotient.",
    "Graphs carry labelled axes with units, error bars and a line of best fit; the gradient and intercept are interpreted through the equation being tested.",
    "A plan states the independent, dependent and control variables, names instruments with their resolution and range, describes repeats, and sets out the analysis and safety precautions."
  ],
  "subtopics": [
    {
      "id": "pa-1",
      "number": "PA.1",
      "title": "Measurement and instruments",
      "blocks": [
        {
          "type": "p",
          "text": "Every measurement is limited by the resolution of the instrument and by the technique of the observer. A result is written as a value with an absolute uncertainty and an appropriate unit."
        },
        {
          "type": "def",
          "term": "Resolution",
          "text": "The smallest change in a quantity that an instrument can detect, equal to the smallest division on an analogue scale or the last digit of a digital display."
        },
        {
          "type": "def",
          "term": "Accuracy",
          "text": "The closeness of a measured value to the true value, reduced by calibrating the instrument and correcting systematic errors."
        },
        {
          "type": "def",
          "term": "Precision",
          "text": "The closeness of repeated measurements to each other, improved by using a finer scale and by taking repeated readings."
        },
        {
          "type": "formula",
          "tex": "\\bar{x}=\\frac{\\sum x_i}{n}",
          "label": "Mean of repeated readings",
          "units": "\\text{same unit as readings}"
        },
        {
          "type": "facts",
          "items": [
            "The uncertainty of a single reading of an analogue scale is taken as half the smallest division; for a digital display it is taken as the last digit.",
            "A metre rule is read to $\\pm1\\,\\mathrm{mm}$, vernier callipers to $\\pm0.1\\,\\mathrm{mm}$ and a micrometer to $\\pm0.01\\,\\mathrm{mm}$.",
            "A stopwatch reading has an uncertainty of about $\\pm0.01\\,\\mathrm{s}$ from the instrument plus a reaction-time uncertainty of about $0.2\\,\\mathrm{s}$.",
            "Parallax error is avoided by viewing the scale perpendicular to the pointer, or by using a mirror scale.",
            "A zero error is a nonzero reading when the instrument should read zero; it is subtracted from every reading.",
            "Repeated readings reduce the effect of random error, and the mean is quoted with an uncertainty.",
            "The range and linearity of an instrument must cover the values measured, and a calibration check uses known values.",
            "The precision of a measurement should match the quantity required; reading a metre rule to $0.1\\,\\mathrm{mm}$ does not improve the accuracy of the result."
          ]
        },
        {
          "type": "table",
          "head": [
            "Instrument",
            "Typical resolution",
            "Typical use"
          ],
          "rows": [
            [
              "Metre rule",
              "$1\\,\\mathrm{mm}$",
              "length"
            ],
            [
              "Vernier callipers",
              "$0.1\\,\\mathrm{mm}$",
              "internal and external diameter"
            ],
            [
              "Micrometer",
              "$0.01\\,\\mathrm{mm}$",
              "wire diameter"
            ],
            [
              "Stopwatch",
              "$0.01\\,\\mathrm{s}$",
              "time interval"
            ],
            [
              "Thermometer",
              "$0.5\\,\\mathrm{K}$",
              "temperature"
            ],
            [
              "Digital balance",
              "$0.1\\,\\mathrm{g}$",
              "mass"
            ]
          ]
        }
      ]
    },
    {
      "id": "pa-2",
      "number": "PA.2",
      "title": "Uncertainties and error propagation",
      "blocks": [
        {
          "type": "p",
          "text": "The uncertainty of a measurement is stated in the same unit as the measurement, while its percentage form compares the uncertainty with the size of the reading."
        },
        {
          "type": "def",
          "term": "Absolute uncertainty",
          "text": "The range within which the true value is expected to lie, expressed in the unit of the measurement, such as $\\pm0.1\\,\\mathrm{cm}$."
        },
        {
          "type": "def",
          "term": "Percentage uncertainty",
          "text": "The absolute uncertainty divided by the measured value and multiplied by $100\\%$."
        },
        {
          "type": "formula",
          "tex": "\\text{percentage uncertainty}=\\frac{\\Delta x}{x}\\times100\\%",
          "label": "Percentage uncertainty of a single measurement",
          "units": "\\%"
        },
        {
          "type": "formula",
          "tex": "y=a\\pm b\\;\\Rightarrow\\;\\Delta y=\\Delta a+\\Delta b",
          "label": "Absolute uncertainties for a sum or difference",
          "units": "\\text{same unit as }y"
        },
        {
          "type": "formula",
          "tex": "y=ka^{n}b^{m}\\;\\Rightarrow\\;\\frac{\\Delta y}{y}=n\\frac{\\Delta a}{a}+m\\frac{\\Delta b}{b}",
          "label": "Fractional uncertainties for products, quotients and powers",
          "units": "\\text{dimensionless}"
        },
        {
          "type": "facts",
          "items": [
            "The absolute uncertainty has the same unit as the quantity, while the percentage uncertainty is dimensionless.",
            "The percentage uncertainty of a reading decreases as the reading becomes larger, so the largest scale reading available is used.",
            "Uncertainties are combined by worst case: for a sum or difference the absolute uncertainties add.",
            "For a product or quotient the percentage uncertainties add, and for a quantity raised to a power the percentage uncertainty is multiplied by the power.",
            "A final uncertainty is usually quoted to one significant figure, or to two significant figures when the first digit is 1.",
            "Systematic errors shift all readings in the same direction and affect the intercept of a graph; random errors scatter readings and affect the spread.",
            "The uncertainty of a gradient is found from the steepest and shallowest acceptable lines through the data."
          ]
        },
        {
          "type": "table",
          "head": [
            "Expression",
            "Rule for uncertainty"
          ],
          "rows": [
            [
              "$y=a\\pm b$",
              "$\\Delta y=\\Delta a+\\Delta b$"
            ],
            [
              "$y=ab$ or $y=\\frac{a}{b}$",
              "$\\frac{\\Delta y}{y}=\\frac{\\Delta a}{a}+\\frac{\\Delta b}{b}$"
            ],
            [
              "$y=a^{n}$",
              "$\\frac{\\Delta y}{y}=n\\frac{\\Delta a}{a}$"
            ],
            [
              "$y=ka$ with constant $k$",
              "$\\Delta y=k\\Delta a$"
            ]
          ]
        }
      ]
    },
    {
      "id": "pa-3",
      "number": "PA.3",
      "title": "Graphical methods and data analysis",
      "blocks": [
        {
          "type": "p",
          "text": "A graph displays the relationship between the independent and dependent variables and allows the gradient and intercept to be measured. A linear graph is produced by plotting a suitable combination of quantities."
        },
        {
          "type": "def",
          "term": "Line of best fit",
          "text": "The straight line that best represents the plotted data, passing through all error bars and balancing points above and below the line."
        },
        {
          "type": "def",
          "term": "Worst acceptable line",
          "text": "The steepest or shallowest straight line that still passes through all error bars, used to estimate the uncertainty of the gradient."
        },
        {
          "type": "formula",
          "tex": "m=\\frac{\\Delta y}{\\Delta x}",
          "label": "Gradient of a straight-line graph",
          "units": "\\text{ratio of axis units}"
        },
        {
          "type": "formula",
          "tex": "y=mx+c",
          "label": "Equation of a straight-line graph",
          "units": "\\text{same units as plotted quantities}"
        },
        {
          "type": "formula",
          "tex": "\\text{percentage difference}=\\frac{\\left|\\text{measured}-\\text{accepted}\\right|}{\\text{accepted}}\\times100\\%",
          "label": "Comparison of a measured value with an accepted value",
          "units": "\\%"
        },
        {
          "type": "facts",
          "items": [
            "Axes carry the quantity and its unit, for example $T^2$ / $\\mathrm{s^2}$.",
            "The scale should use more than half of the graph paper in each direction, and the plotted points should cover a wide range.",
            "Error bars show the uncertainty of each point, and the line of best fit passes through all error bars.",
            "The gradient is calculated from two widely separated points on the line, not from data points, and its unit is the ratio of the axis units.",
            "The intercept is read where the line meets an axis, and its physical meaning follows from the equation being tested.",
            "Anomalous points are identified and excluded from the line, with the reason recorded.",
            "A relationship is linearised before plotting, for example $T^2$ against $l$ for a pendulum or $\\ln A$ against $t$ for radioactive decay.",
            "A straight line through the origin supports direct proportionality between the plotted quantities."
          ]
        },
        {
          "type": "table",
          "head": [
            "Relationship",
            "Linear graph",
            "Meaning of gradient"
          ],
          "rows": [
            [
              "$T=2\\pi\\sqrt{\\frac{l}{g}}$",
              "$T^2$ against $l$",
              "$\\frac{4\\pi^2}{g}$"
            ],
            [
              "$T=2\\pi\\sqrt{\\frac{m}{k}}$",
              "$T^2$ against $m$",
              "$\\frac{4\\pi^2}{k}$"
            ],
            [
              "$A=A_0e^{-\\lambda t}$",
              "$\\ln A$ against $t$",
              "$-\\lambda$"
            ],
            [
              "$s=\\frac{1}{2}at^2$",
              "$s$ against $t^2$",
              "$\\frac{1}{2}a$"
            ]
          ]
        }
      ]
    },
    {
      "id": "pa-4",
      "number": "PA.4",
      "title": "Planning an experiment",
      "blocks": [
        {
          "type": "p",
          "text": "A plan states what is to be measured, how each quantity is measured, and how the data will be analysed. It is organised in sections so that each decision is explicit."
        },
        {
          "type": "def",
          "term": "Independent variable",
          "text": "The quantity that is deliberately changed in an experiment, usually in regular steps over a suitable range."
        },
        {
          "type": "def",
          "term": "Dependent variable",
          "text": "The quantity that is measured for each value of the independent variable."
        },
        {
          "type": "def",
          "term": "Control variable",
          "text": "A quantity that could affect the dependent variable and is therefore kept constant during the experiment."
        },
        {
          "type": "facts",
          "items": [
            "The independent variable is changed in steps over a suitable range, and the dependent variable is measured for each value.",
            "Control variables are kept constant, and the method of control is stated.",
            "Each instrument is named with its resolution and range, and the measurement technique is described.",
            "Repeated readings at each value improve reliability, and the mean is used in the analysis.",
            "The analysis identifies the graph to be plotted, the expected relationship, and the quantity obtained from the gradient or intercept.",
            "Sources of uncertainty are identified, and their effect on the result is estimated.",
            "A safety precaution is stated for each hazard, such as a heater, a laser or a radioactive source.",
            "A conclusion compares the measured result with the accepted value and considers whether the data support the relationship.",
            "An improvement identifies a specific change in technique or apparatus that would reduce the dominant uncertainty."
          ]
        },
        {
          "type": "table",
          "head": [
            "Section",
            "Content"
          ],
          "rows": [
            [
              "Definition of the problem",
              "quantities to be measured and the relationship tested"
            ],
            [
              "Methods",
              "apparatus, procedure, measurements and control variables"
            ],
            [
              "Analysis",
              "graph, gradient, intercept and uncertainties"
            ],
            [
              "Safety",
              "hazards and the precautions taken"
            ]
          ]
        }
      ]
    }
  ]
};
