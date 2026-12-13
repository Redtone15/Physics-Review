window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-06"] = {
  "id": "topic-06",
  "number": 6,
  "title": "Deformation of solids",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "Tensile stress is force per unit cross-sectional area, tensile strain is extension divided by original length, and the Young modulus is the ratio of stress to strain.",
    "The Young modulus is a property of the material, and it equals the gradient of the straight portion of a stress-strain graph.",
    "Hooke's law states that the extension is proportional to the load, provided the limit of proportionality is not exceeded, and the spring constant is the force per unit extension.",
    "Deformation is elastic when the body returns to its original shape after unloading, and plastic when a permanent change remains.",
    "The limit of proportionality is reached before the elastic limit; between the two points the deformation is elastic but no longer proportional to the load.",
    "The area under a force-extension graph equals the work done in deforming the body, so a body obeying Hooke's law stores elastic strain energy equal to half the product of force and extension.",
    "Work done beyond the elastic limit is not fully recovered, because part of the energy produces permanent deformation."
  ],
  "subtopics": [
    {
      "id": "t06-1",
      "number": "6.1",
      "title": "Stress and strain",
      "blocks": [
        {
          "type": "def",
          "term": "Tensile stress",
          "text": "The force acting perpendicular to a cross-section of a body, divided by the area of that cross-section."
        },
        {
          "type": "def",
          "term": "Tensile strain",
          "text": "The extension of a body divided by its original length."
        },
        {
          "type": "def",
          "term": "Young modulus",
          "text": "The ratio of tensile stress to tensile strain for a material within its elastic region."
        },
        {
          "type": "formula",
          "tex": "\\sigma = \\frac{F}{A}",
          "label": "tensile stress",
          "units": "\\mathrm{N\\,m^{-2}}"
        },
        {
          "type": "formula",
          "tex": "\\varepsilon = \\frac{\\Delta l}{l_{0}}",
          "label": "tensile strain",
          "units": "\\text{no unit}"
        },
        {
          "type": "formula",
          "tex": "E = \\frac{\\sigma}{\\varepsilon} = \\frac{F\\,l_{0}}{A\\,\\Delta l}",
          "label": "Young modulus",
          "units": "\\mathrm{N\\,m^{-2}}"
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
              "stress",
              "$\\sigma$",
              "$\\mathrm{N\\,m^{-2}}$"
            ],
            [
              "strain",
              "$\\varepsilon$",
              "no unit"
            ],
            [
              "Young modulus",
              "$E$",
              "$\\mathrm{N\\,m^{-2}}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Strain is a ratio of two lengths, so it has no unit.",
            "The Young modulus is a property of the material and does not depend on the size or shape of the specimen.",
            "The gradient of the straight portion of a stress-strain graph equals the Young modulus.",
            "For a wire, the cross-sectional area is calculated from a diameter measured at several points with a micrometer.",
            "The extension is proportional to the original length, so a longer wire extends more under the same stress.",
            "Stress and strain are evaluated at the same stage of loading, and only the elastic region is used for the Young modulus."
          ]
        },
        {
          "type": "p",
          "text": "A stress-strain graph separates the behaviour of the material from the dimensions of the specimen, which is why it is preferred to a force-extension graph when materials are compared."
        }
      ]
    },
    {
      "id": "t06-2",
      "number": "6.2",
      "title": "Elastic and plastic behaviour",
      "blocks": [
        {
          "type": "def",
          "term": "Load",
          "text": "The force applied to a body that changes its shape or size."
        },
        {
          "type": "def",
          "term": "Extension",
          "text": "The increase in length of a body, measured along the direction of the applied load."
        },
        {
          "type": "def",
          "term": "Hooke's law",
          "text": "The extension of a body is directly proportional to the load applied to it, provided the limit of proportionality is not exceeded."
        },
        {
          "type": "formula",
          "tex": "F = k\\,x",
          "label": "Hooke's law for a spring",
          "units": "\\mathrm{N}"
        },
        {
          "type": "formula",
          "tex": "k = \\frac{F}{x}",
          "label": "spring constant",
          "units": "\\mathrm{N\\,m^{-1}}"
        },
        {
          "type": "def",
          "term": "Elastic deformation",
          "text": "Deformation that disappears when the load is removed, so the body returns to its original shape and size."
        },
        {
          "type": "def",
          "term": "Plastic deformation",
          "text": "Deformation that remains after the load is removed, so the body stays permanently changed."
        },
        {
          "type": "def",
          "term": "Elastic limit",
          "text": "The greatest stress a material can withstand and still return to its original length when the load is removed."
        },
        {
          "type": "facts",
          "items": [
            "The force-extension graph is a straight line through the origin only within the limit of proportionality.",
            "The gradient of the straight section of a force-extension graph equals the spring constant.",
            "Beyond the limit of proportionality the graph curves, so the extension is no longer proportional to the load.",
            "Deformation is produced by tensile forces, which stretch a body, or by compressive forces, which shorten it.",
            "The limit of proportionality is reached before the elastic limit; between the two points the deformation is elastic but not proportional to the load.",
            "A ductile material can be stretched plastically before it breaks, which allows it to be drawn into wires.",
            "A brittle material fractures with little plastic deformation, so its stress-strain graph ends with a sudden break.",
            "A polymeric material such as rubber has a curved stress-strain graph and shows hysteresis, so energy is dissipated as thermal energy in each loading cycle."
          ]
        },
        {
          "type": "table",
          "head": [
            "Region of loading",
            "Response of the material"
          ],
          "rows": [
            [
              "up to the limit of proportionality",
              "elastic and proportional"
            ],
            [
              "between the limit of proportionality and the elastic limit",
              "elastic but not proportional"
            ],
            [
              "beyond the elastic limit",
              "permanent plastic deformation"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Whether a deformation is elastic or plastic is decided by what happens after the load is removed, not by the size of the strain."
        },
        {
          "type": "def",
          "term": "Elastic strain energy",
          "text": "The energy stored in a deformed body that is recoverable when the load is removed."
        },
        {
          "type": "formula",
          "tex": "W = \\frac{1}{2}\\,F\\,\\Delta l",
          "label": "elastic strain energy stored in a stretched body",
          "units": "\\mathrm{J}"
        },
        {
          "type": "formula",
          "tex": "W = \\frac{1}{2}\\,k\\,x^{2}",
          "label": "strain energy of a spring obeying Hooke's law",
          "units": "\\mathrm{J}"
        },
        {
          "type": "formula",
          "tex": "\\frac{W}{V} = \\frac{1}{2}\\,\\sigma\\,\\varepsilon",
          "label": "elastic strain energy per unit volume",
          "units": "\\mathrm{J\\,m^{-3}}"
        },
        {
          "type": "facts",
          "items": [
            "The work done in stretching a body equals the area under its force-extension graph.",
            "For a straight-line force-extension graph the area is a triangle, so the stored energy is $\\frac{1}{2}F\\Delta l$.",
            "Energy stored per unit volume in the elastic region is $\\frac{1}{2}\\sigma\\varepsilon$.",
            "The area under a stress-strain graph up to fracture measures the energy absorbed per unit volume before the material breaks.",
            "A force-extension graph that curves upwards stores more energy than a straight-line graph reaching the same extension.",
            "Work done beyond the elastic limit is not fully recovered, because part of it produces permanent deformation."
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
              "strain energy",
              "$W$",
              "$\\mathrm{J}$"
            ],
            [
              "force",
              "$F$",
              "$\\mathrm{N}$"
            ],
            [
              "extension",
              "$\\Delta l$",
              "$\\mathrm{m}$"
            ],
            [
              "spring constant",
              "$k$",
              "$\\mathrm{N\\,m^{-1}}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Recovery of strain energy is complete only for elastic deformation, while plastic deformation leaves the energy in the material as internal change and thermal energy."
        }
      ]
    }
  ]
};
