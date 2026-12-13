window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-03"] = {
  "id": "topic-03",
  "number": 3,
  "title": "Dynamics",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "Momentum is the product of mass and velocity and is a vector in the direction of motion.",
    "Impulse is the product of force and time, and it equals the change of momentum produced.",
    "Newton's first law states that a body keeps a constant velocity unless a resultant force acts on it.",
    "Newton's second law equates the resultant force to the rate of change of momentum, which becomes force equals mass times acceleration for constant mass.",
    "Newton's third law pairs forces that are equal and opposite and act on different bodies, so they never cancel.",
    "Linear momentum is conserved in every collision and explosion when no resultant external force acts, but kinetic energy is conserved only in elastic collisions.",
    "Drag increases with speed, so a falling body reaches a constant terminal velocity when drag balances its weight.",
    "A charged particle entering a uniform electric field perpendicular to the field lines follows a parabolic path."
  ],
  "subtopics": [
    {
      "id": "t03-1",
      "number": "3.1",
      "title": "Momentum and Newton's laws of motion",
      "blocks": [
        {
          "type": "def",
          "term": "Momentum",
          "text": "The product of the mass of a body and its velocity, a vector acting in the direction of motion."
        },
        {
          "type": "formula",
          "tex": "p = m\\,v",
          "label": "linear momentum",
          "units": "\\mathrm{kg\\,m\\,s^{-1}}"
        },
        {
          "type": "def",
          "term": "Impulse",
          "text": "The product of a force and the time interval over which it acts; it equals the change of momentum produced."
        },
        {
          "type": "formula",
          "tex": "F\\,\\Delta t = \\Delta p",
          "label": "impulse-momentum relation",
          "units": "\\mathrm{N\\,s}"
        },
        {
          "type": "formula",
          "tex": "F\\,\\Delta t = m\\,v - m\\,u",
          "label": "impulse in terms of initial and final velocity",
          "units": "\\mathrm{N\\,s}"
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
              "mass",
              "$m$",
              "$\\mathrm{kg}$",
              "$\\mathrm{kg}$"
            ],
            [
              "velocity",
              "$v$",
              "$\\mathrm{m\\,s^{-1}}$",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "momentum",
              "$p$",
              "$\\mathrm{kg\\,m\\,s^{-1}}$",
              "$\\mathrm{kg\\,m\\,s^{-1}}$"
            ],
            [
              "impulse",
              "$I$",
              "$\\mathrm{N\\,s}$",
              "$\\mathrm{kg\\,m\\,s^{-1}}$"
            ],
            [
              "force",
              "$F$",
              "$\\mathrm{N}$",
              "$\\mathrm{kg\\,m\\,s^{-2}}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Momentum is a vector, so a body that reverses direction reverses the sign of its momentum.",
            "The impulse supplied by a varying force equals the area under a force-time graph.",
            "For a fixed change of momentum, a longer contact time requires a smaller force.",
            "Seat belts and crumple zones lengthen the collision time, so the force on the occupants is reduced.",
            "Momentum increases with either mass or speed, and doubling the speed doubles the momentum."
          ]
        },
        {
          "type": "p",
          "text": "Momentum and impulse point along the line of motion, so a sign must be chosen and applied consistently to before and after values."
        },
        {
          "type": "def",
          "term": "Newton's first law",
          "text": "A body remains at rest, or moves with constant velocity, unless a resultant external force acts on it."
        },
        {
          "type": "def",
          "term": "Newton's second law",
          "text": "The resultant force on a body equals the rate of change of its momentum; for a body of constant mass this is written as force equals mass times acceleration."
        },
        {
          "type": "formula",
          "tex": "F = m\\,a",
          "label": "Newton's second law for constant mass",
          "units": "\\mathrm{N}"
        },
        {
          "type": "formula",
          "tex": "F = \\frac{\\Delta p}{\\Delta t}",
          "label": "Newton's second law in terms of momentum",
          "units": "\\mathrm{N}"
        },
        {
          "type": "def",
          "term": "Newton's third law",
          "text": "When one body exerts a force on another, the second body exerts an equal and opposite force on the first."
        },
        {
          "type": "def",
          "term": "Weight",
          "text": "The force exerted on a body by a gravitational field, equal to the product of its mass and the gravitational acceleration."
        },
        {
          "type": "facts",
          "items": [
            "Mass measures the resistance of a body to a change in its motion and is constant; weight is a force that depends on the local value of $g$.",
            "The weight of a body is calculated from $W = m\\,g$ and acts vertically downwards.",
            "Action and reaction forces in Newton's third law act on different bodies, so they never cancel each other.",
            "Newton's third law pairs are always of the same type, such as two gravitational forces or two contact forces.",
            "A body accelerates only when the resultant force is non-zero, and the acceleration points along the resultant force.",
            "Forces of equal magnitude acting on the same body in opposite directions give a zero resultant and no acceleration."
          ]
        },
        {
          "type": "p",
          "text": "Newton's second law is applied after drawing a free-body diagram, resolving the forces into components and adding them as vectors."
        }
      ]
    },
    {
      "id": "t03-2",
      "number": "3.2",
      "title": "Non-uniform motion",
      "blocks": [
        {
          "type": "def",
          "term": "Terminal velocity",
          "text": "The constant velocity reached by a falling body when the upward drag force becomes equal to its weight."
        },
        {
          "type": "facts",
          "items": [
            "Non-uniform motion has a changing acceleration, so a velocity-time graph for such motion is curved.",
            "Drag increases with speed, so the resultant downward force and the acceleration of a falling body both decrease.",
            "Terminal velocity is reached when the resultant force is zero, so the acceleration is zero and the velocity stays constant.",
            "Opening a parachute increases the drag at a given speed, so the terminal velocity falls to a lower value."
          ]
        },
        {
          "type": "formula",
          "tex": "F = q\\,E",
          "label": "electric force on a charge in a uniform field",
          "units": "\\mathrm{N}"
        },
        {
          "type": "formula",
          "tex": "a = \\frac{q\\,E}{m}",
          "label": "acceleration of a charged particle in a uniform electric field",
          "units": "\\mathrm{m\\,s^{-2}}"
        },
        {
          "type": "formula",
          "tex": "E = \\frac{V}{d}",
          "label": "field strength between parallel plates",
          "units": "\\mathrm{V\\,m^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "A charged particle entering a uniform electric field perpendicular to the field lines follows a parabolic path.",
            "The velocity component parallel to the plates stays constant because the electric force is perpendicular to it.",
            "The velocity component perpendicular to the plates changes uniformly, so the equations of motion apply in that direction alone.",
            "Motion with changing acceleration is analysed from the gradient of the velocity-time graph at each instant."
          ]
        },
        {
          "type": "p",
          "text": "A velocity-time graph for a body falling in air curves towards a horizontal asymptote, and the height of that asymptote is the terminal velocity."
        },
        {
          "type": "table",
          "head": [
            "Stage of a fall",
            "Resultant force",
            "Acceleration"
          ],
          "rows": [
            [
              "release from rest",
              "weight downwards",
              "maximum, equal to $g$"
            ],
            [
              "speed increasing",
              "weight minus drag",
              "decreasing"
            ],
            [
              "terminal velocity",
              "zero",
              "zero"
            ]
          ]
        }
      ]
    },
    {
      "id": "t03-3",
      "number": "3.3",
      "title": "Linear momentum and its conservation",
      "blocks": [
        {
          "type": "def",
          "term": "Conservation of linear momentum",
          "text": "The total momentum of a system remains constant when no resultant external force acts on the system."
        },
        {
          "type": "formula",
          "tex": "m_{1}u_{1} + m_{2}u_{2} = m_{1}v_{1} + m_{2}v_{2}",
          "label": "momentum conservation for two bodies in one dimension",
          "units": "\\mathrm{kg\\,m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "v = \\frac{m_{1}u_{1} + m_{2}u_{2}}{m_{1} + m_{2}}",
          "label": "common velocity after a perfectly inelastic collision",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "def",
          "term": "Elastic collision",
          "text": "A collision in which both momentum and kinetic energy are conserved."
        },
        {
          "type": "def",
          "term": "Inelastic collision",
          "text": "A collision in which momentum is conserved but kinetic energy is not."
        },
        {
          "type": "facts",
          "items": [
            "Momentum is conserved in every collision and in explosions, whether or not kinetic energy is conserved.",
            "Kinetic energy is conserved only in an elastic collision, where the bodies separate after contact.",
            "Velocities before and after must be given signs, because momentum is a vector along the line of motion.",
            "In a perfectly inelastic collision the bodies stick together and move with a common velocity.",
            "For an explosion of a body initially at rest, the total momentum afterwards is zero, so the fragments move apart with equal and opposite momentum.",
            "The kinetic energy lost in an inelastic collision appears as thermal energy, sound and permanent deformation.",
            "Momentum conservation follows from Newton's third law, because the contact forces are equal and opposite and act for the same time."
          ]
        },
        {
          "type": "p",
          "text": "A collision problem closed with momentum conservation needs a second relation only when the type of collision decides whether kinetic energy is conserved."
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Elastic collision",
            "Inelastic collision"
          ],
          "rows": [
            [
              "momentum",
              "conserved",
              "conserved"
            ],
            [
              "kinetic energy",
              "conserved",
              "not conserved"
            ],
            [
              "bodies after contact",
              "separate",
              "may separate or stick together"
            ]
          ]
        }
      ]
    }
  ]
};
