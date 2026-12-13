window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-04"] = {
  "id": "topic-04",
  "number": 4,
  "title": "Forces, density and pressure",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "The moment of a force about a point is the product of the force and the perpendicular distance from the point to the line of action.",
    "A couple consists of two equal, opposite and parallel forces whose lines of action do not coincide, so it produces rotation without translation.",
    "A rigid body is in equilibrium when the resultant force is zero and the resultant moment about any point is zero.",
    "Three non-parallel coplanar forces in equilibrium have lines of action that meet at one point and form a closed triangle.",
    "Density is mass per unit volume, and pressure is the normal force per unit area of a surface.",
    "The pressure at a depth in a fluid is the product of density, gravitational acceleration and depth, and is independent of the shape of the container.",
    "The upthrust on a wholly or partly submerged body equals the weight of the fluid displaced."
  ],
  "subtopics": [
    {
      "id": "t04-1",
      "number": "4.1",
      "title": "Turning effects of forces",
      "blocks": [
        {
          "type": "def",
          "term": "Moment of a force",
          "text": "The product of the force and the perpendicular distance from the pivot to the line of action of the force."
        },
        {
          "type": "formula",
          "tex": "M = F\\,d",
          "label": "moment of a force about a point",
          "units": "\\mathrm{N\\,m}"
        },
        {
          "type": "def",
          "term": "Couple",
          "text": "Two equal, opposite and parallel forces whose lines of action do not coincide; a couple produces rotation without translation."
        },
        {
          "type": "formula",
          "tex": "M = F\\,d",
          "label": "moment of a couple, where $d$ is the perpendicular separation of the two lines of action",
          "units": "\\mathrm{N\\,m}"
        },
        {
          "type": "def",
          "term": "Centre of gravity",
          "text": "The single point at which the whole weight of a body may be taken to act."
        },
        {
          "type": "facts",
          "items": [
            "The distance in a moment calculation is measured perpendicular to the line of action, not to the point of application.",
            "A force whose line of action passes through the pivot has a perpendicular distance of zero and therefore no moment.",
            "Clockwise and anticlockwise moments are given opposite signs when they are added.",
            "A couple has zero resultant force but a non-zero moment, so the body rotates without translating.",
            "The centre of gravity of a uniform lamina lies at its geometric centre.",
            "The centre of gravity of a lamina is located at the intersection of the vertical plumb lines from two different suspension points."
          ]
        },
        {
          "type": "facts",
          "items": [
            "A body is in rotational equilibrium when the total clockwise moment equals the total anticlockwise moment about any point.",
            "Increasing the perpendicular distance increases the moment produced by a given force.",
            "The total moment of several coplanar forces about a point is the algebraic sum of their individual moments."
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
              "moment",
              "$M$",
              "$\\mathrm{N\\,m}$"
            ],
            [
              "force",
              "$F$",
              "$\\mathrm{N}$"
            ],
            [
              "perpendicular distance",
              "$d$",
              "$\\mathrm{m}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "The perpendicular distance is $d = r\\sin\\theta$ when a force acts at angle $\\theta$ to a line from the pivot, so only the component perpendicular to that line turns the body."
        }
      ]
    },
    {
      "id": "t04-2",
      "number": "4.2",
      "title": "Equilibrium of forces",
      "blocks": [
        {
          "type": "def",
          "term": "Equilibrium of a rigid body",
          "text": "The state in which the resultant force on the body is zero and the resultant moment about any point is zero."
        },
        {
          "type": "formula",
          "tex": "\\sum F = 0, \\quad \\sum M = 0",
          "label": "conditions for equilibrium of a rigid body"
        },
        {
          "type": "facts",
          "items": [
            "Resolving all forces into two perpendicular directions gives two independent force equations.",
            "A force of magnitude $F$ at angle $\\theta$ to a surface has a component $F\\cos\\theta$ along the surface and a component $F\\sin\\theta$ perpendicular to it.",
            "On a smooth incline at angle $\\theta$, the weight $m\\,g$ has components $m\\,g\\sin\\theta$ down the slope and $m\\,g\\cos\\theta$ perpendicular to the slope.",
            "The normal reaction from an incline is $m\\,g\\cos\\theta$ when no other force acts perpendicular to the surface.",
            "Three non-parallel coplanar forces holding a body in equilibrium have concurrent lines of action and form a closed triangle.",
            "Taking moments about a point on the line of an unknown force removes that force from the equation."
          ]
        },
        {
          "type": "table",
          "head": [
            "Direction",
            "Component of weight on an incline at angle $\\theta$"
          ],
          "rows": [
            [
              "along the slope",
              "$m\\,g\\sin\\theta$"
            ],
            [
              "perpendicular to the slope",
              "$m\\,g\\cos\\theta$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Equilibrium of a body under three forces is checked with a vector triangle or with moments.",
            "A body topples when the vertical line through its centre of gravity falls outside the base supporting it.",
            "A wider base raises the angle through which a body must be tilted before it topples."
          ]
        },
        {
          "type": "formula",
          "tex": "R = \\sqrt{F_{1}^{2} + F_{2}^{2}}",
          "label": "resultant of two perpendicular forces",
          "units": "\\mathrm{N}"
        },
        {
          "type": "p",
          "text": "Equilibrium needs both translational balance, given by zero resultant force, and rotational balance, given by zero resultant moment."
        }
      ]
    },
    {
      "id": "t04-3",
      "number": "4.3",
      "title": "Density and pressure",
      "blocks": [
        {
          "type": "def",
          "term": "Density",
          "text": "The mass per unit volume of a substance."
        },
        {
          "type": "def",
          "term": "Pressure",
          "text": "The normal force acting per unit area of a surface."
        },
        {
          "type": "formula",
          "tex": "\\rho = \\frac{m}{V}",
          "label": "density",
          "units": "\\mathrm{kg\\,m^{-3}}"
        },
        {
          "type": "formula",
          "tex": "p = \\frac{F}{A}",
          "label": "pressure on a surface",
          "units": "\\mathrm{Pa}"
        },
        {
          "type": "formula",
          "tex": "p = \\rho\\,g\\,h",
          "label": "hydrostatic pressure at depth $h$",
          "units": "\\mathrm{Pa}"
        },
        {
          "type": "formula",
          "tex": "F_{\\text{up}} = \\rho\\,g\\,V",
          "label": "upthrust on a submerged body",
          "units": "\\mathrm{N}"
        },
        {
          "type": "facts",
          "items": [
            "Density is a property of the material, so two objects of the same material have equal density whatever their size.",
            "Pressure acts perpendicular to the surface, so only the normal component of a force contributes.",
            "The pressure at a given depth in a fluid is the same in every direction.",
            "The pressure at depth $h$ depends only on depth, density and gravity, and not on the shape of the container.",
            "The upthrust on a submerged body equals the weight of fluid displaced, $F = \\rho\\,g\\,V$.",
            "A floating body displaces fluid whose weight equals the weight of the body, so it sinks until upthrust balances weight.",
            "Pressure is a scalar quantity, while the force that produces it is a vector normal to the surface."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Symbol",
            "SI unit",
            "Base-unit form"
          ],
          "rows": [
            [
              "density",
              "$\\rho$",
              "$\\mathrm{kg\\,m^{-3}}$",
              "$\\mathrm{kg\\,m^{-3}}$"
            ],
            [
              "pressure",
              "$p$",
              "$\\mathrm{Pa}$",
              "$\\mathrm{kg\\,m^{-1}\\,s^{-2}}$"
            ],
            [
              "volume",
              "$V$",
              "$\\mathrm{m^{3}}$",
              "$\\mathrm{m^{3}}$"
            ],
            [
              "area",
              "$A$",
              "$\\mathrm{m^{2}}$",
              "$\\mathrm{m^{2}}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "For a body floating in equilibrium, the weight of fluid displaced equals the weight of the body, so the fraction submerged equals the ratio of the density of the body to the density of the fluid."
        }
      ]
    }
  ]
};
