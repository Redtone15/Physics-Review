window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-23"] = {
  "id": "topic-23",
  "number": 23,
  "title": "Nuclear physics",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Mass and energy are equivalent: a change in mass $\\Delta m$ corresponds to an energy change $\\Delta E=\\Delta m\\,c^2$.",
    "The mass defect of a nucleus is the difference between the mass of its separated nucleons and the mass of the nucleus; the binding energy is $\\Delta m\\,c^2$.",
    "Binding energy per nucleon rises to a maximum near iron-56, so fusion of light nuclei and fission of heavy nuclei both release energy.",
    "Radioactive decay is spontaneous and random, with activity $A=\\lambda N$ and exponential decay $N=N_0e^{-\\lambda t}$.",
    "The half-life is related to the decay constant by $T_{1/2}=\\frac{\\ln 2}{\\lambda}$; after each half-life the activity and the number of undecayed nuclei halve.",
    "Nuclear fission splits a heavy nucleus and nuclear fusion combines light nuclei; both increase the binding energy per nucleon of the products."
  ],
  "subtopics": [
    {
      "id": "t23-1",
      "number": "23.1",
      "title": "Mass defect and nuclear binding energy",
      "blocks": [
        {
          "type": "p",
          "text": "The mass of a nucleus is less than the total mass of its separated protons and neutrons. The missing mass corresponds to the energy released when the nucleus was formed, and the same energy is required to separate the nucleons again."
        },
        {
          "type": "def",
          "term": "Mass defect",
          "text": "The difference between the total mass of the separated nucleons of a nucleus and the mass of the nucleus itself."
        },
        {
          "type": "def",
          "term": "Binding energy",
          "text": "The minimum energy required to separate all the nucleons of a nucleus to infinity, equal to the mass defect multiplied by $c^2$."
        },
        {
          "type": "def",
          "term": "Binding energy per nucleon",
          "text": "The binding energy of a nucleus divided by its nucleon number, used as a measure of nuclear stability."
        },
        {
          "type": "formula",
          "tex": "\\Delta E=\\Delta m\\,c^2",
          "label": "Mass-energy equivalence",
          "units": "\\mathrm{J}=\\mathrm{kg}\\,\\mathrm{m^2\\,s^{-2}}"
        },
        {
          "type": "formula",
          "tex": "\\text{binding energy per nucleon}=\\frac{\\Delta m\\,c^2}{A}",
          "label": "Binding energy per nucleon",
          "units": "\\mathrm{J}\\ \\mathrm{per\\ nucleon}"
        },
        {
          "type": "facts",
          "items": [
            "$c=3.00\\times10^{8}\\,\\mathrm{m\\,s^{-1}}$; the rest energy of $1\\,\\mathrm{u}=1.66\\times10^{-27}\\,\\mathrm{kg}$ is about $931\\,\\mathrm{MeV}$.",
            "The mass of a nucleus is always less than the sum of the masses of its separated nucleons.",
            "A larger binding energy per nucleon means the nucleons are more tightly bound and the nucleus is more stable.",
            "The binding energy per nucleon rises rapidly for light nuclei, reaches a maximum of about $8.8\\,\\mathrm{MeV}$ near iron-56, and decreases slowly for heavy nuclei.",
            "Energy is released in a nuclear reaction when the total mass of the products is less than the total mass of the reactants.",
            "The energy released is $\\Delta E=\\Delta m\\,c^2$, where $\\Delta m$ is the difference between the initial and final masses.",
            "Nuclear equations conserve nucleon number and proton number.",
            "A nuclide with mass number $A$ and proton number $Z$ is written $^{A}_{Z}\\mathrm{X}$."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Symbol",
            "SI unit"
          ],
          "rows": [
            [
              "mass defect",
              "$\\Delta m$",
              "$\\mathrm{kg}$"
            ],
            [
              "speed of light",
              "$c$",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "energy released",
              "$\\Delta E$",
              "$\\mathrm{J}$"
            ],
            [
              "nucleon number",
              "$A$",
              "dimensionless"
            ],
            [
              "binding energy per nucleon",
              "$\\frac{\\Delta E}{A}$",
              "$\\mathrm{J}$ per nucleon"
            ]
          ]
        },
        {
          "type": "p",
          "text": "The binding-energy-per-nucleon curve explains energy release: fusion of light nuclei and fission of heavy nuclei both move the products towards the region of maximum binding energy per nucleon near $A=56$, so energy is released."
        },
        {
          "type": "p",
          "text": "Fission and fusion are nuclear processes in which the binding energy per nucleon of the products is greater than that of the reactants, so energy is released."
        },
        {
          "type": "def",
          "term": "Nuclear fission",
          "text": "The splitting of a heavy nucleus into two lighter nuclei of comparable mass, accompanied by the release of neutrons and energy."
        },
        {
          "type": "def",
          "term": "Nuclear fusion",
          "text": "The joining of two light nuclei to form a heavier nucleus, with the release of energy."
        },
        {
          "type": "formula",
          "tex": "\\Delta E=\\left(m_{\\text{reactants}}-m_{\\text{products}}\\right)c^2",
          "label": "Energy released in a nuclear reaction",
          "units": "\\mathrm{J}"
        },
        {
          "type": "facts",
          "items": [
            "Fission of a heavy nucleus produces two smaller nuclei and several neutrons, and the products have a higher binding energy per nucleon than the parent.",
            "Fusion combines light nuclei into a heavier nucleus whose binding energy per nucleon is higher than that of the reactants.",
            "Both processes release energy because the products are more tightly bound than the reactants.",
            "Fusion requires very high temperature and density so that nuclei can overcome electrostatic repulsion and approach within the range of the strong nuclear force.",
            "A fission chain reaction occurs when the neutrons released by fission cause further fissions.",
            "The energy released per nucleon is larger for fusion than for fission, which is why fusion is the energy source of stars.",
            "Mass number and proton number are conserved in both fission and fusion.",
            "Fission fragments are radioactive, so fission produces radioactive waste."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The strong nuclear force has a very short range, so nuclei must approach to within about $10^{-15}\\,\\mathrm{m}$ before fusion can occur.",
            "Coulomb repulsion between nuclei increases with proton number, so fusion of heavier nuclei requires higher temperatures.",
            "Fission of uranium-235 can be initiated by absorption of a slow neutron.",
            "The fission of one uranium-235 nucleus releases about $200\\,\\mathrm{MeV}$ of energy."
          ]
        },
        {
          "type": "table",
          "head": [
            "Feature",
            "Nuclear fission",
            "Nuclear fusion"
          ],
          "rows": [
            [
              "Process",
              "heavy nucleus splits",
              "light nuclei combine"
            ],
            [
              "Products",
              "two lighter nuclei and neutrons",
              "one heavier nucleus"
            ],
            [
              "Conditions",
              "neutron absorption",
              "very high temperature and density"
            ],
            [
              "Binding energy per nucleon of products",
              "greater than reactants",
              "greater than reactants"
            ],
            [
              "Energy released per nucleon",
              "smaller",
              "larger"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Both fission and fusion release energy because the binding energy per nucleon of the products is greater than that of the reactants. The mass difference between reactants and products appears as kinetic energy of the products and as radiation."
        }
      ]
    },
    {
      "id": "t23-2",
      "number": "23.2",
      "title": "Radioactive decay",
      "blocks": [
        {
          "type": "p",
          "text": "A radioactive nuclide decays by emitting alpha particles, beta particles or gamma radiation. Decay is spontaneous and random, so only the statistical behaviour of a large number of nuclei can be predicted."
        },
        {
          "type": "def",
          "term": "Activity",
          "text": "The number of nuclear decays occurring per unit time in a radioactive sample, measured in becquerels: $1\\,\\mathrm{Bq}=1\\,\\mathrm{decay\\,s^{-1}}$."
        },
        {
          "type": "def",
          "term": "Decay constant",
          "text": "The probability that a particular nucleus decays in unit time; it is the constant of proportionality between activity and the number of undecayed nuclei."
        },
        {
          "type": "def",
          "term": "Half-life",
          "text": "The time taken for the number of undecayed nuclei in a sample, or the activity of the sample, to halve."
        },
        {
          "type": "formula",
          "tex": "A=\\lambda N",
          "label": "Activity of a sample",
          "units": "\\mathrm{Bq}=\\mathrm{s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "N=N_0e^{-\\lambda t},\\qquad A=A_0e^{-\\lambda t}",
          "label": "Exponential decay law",
          "units": "N\\ \\mathrm{in\\ nuclei},\\;A\\ \\mathrm{in\\ Bq}"
        },
        {
          "type": "formula",
          "tex": "T_{1/2}=\\frac{\\ln 2}{\\lambda}",
          "label": "Half-life and decay constant",
          "units": "\\mathrm{s}"
        },
        {
          "type": "facts",
          "items": [
            "Radioactive decay is random: the time at which a particular nucleus decays cannot be predicted.",
            "Radioactive decay is spontaneous: it is not affected by temperature, pressure or chemical state.",
            "The activity of a sample is the number of decays per second and is measured in becquerels.",
            "The decay constant $\\lambda$ is the probability per unit time that a particular nucleus decays.",
            "The number of undecayed nuclei and the activity both fall exponentially with time.",
            "After each half-life the number of undecayed nuclei and the activity halve.",
            "After $n$ half-lives the fraction remaining is $\\left(\\frac{1}{2}\\right)^n$.",
            "Count-rate fluctuations are evidence of the random nature of decay.",
            "A graph of $\\ln A$ against $t$ is a straight line of gradient $-\\lambda$."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Symbol",
            "SI unit"
          ],
          "rows": [
            [
              "number of undecayed nuclei",
              "$N$",
              "nuclei"
            ],
            [
              "activity",
              "$A$",
              "$\\mathrm{Bq}$"
            ],
            [
              "decay constant",
              "$\\lambda$",
              "$\\mathrm{s^{-1}}$"
            ],
            [
              "half-life",
              "$T_{1/2}$",
              "$\\mathrm{s}$"
            ],
            [
              "time",
              "$t$",
              "$\\mathrm{s}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "For a sample containing $N$ undecayed nuclei, the number decaying in a short time $\\Delta t$ is $\\Delta N=-\\lambda N\\Delta t$. The activity is therefore $A=\\lambda N$, and integration gives $N=N_0e^{-\\lambda t}$."
        }
      ]
    }
  ]
};
