window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-05"] = {
  "id": "topic-05",
  "number": 5,
  "title": "Work, energy and power",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "Work is done when a force moves its point of application along the direction of the force, and a force perpendicular to the displacement does no work.",
    "One joule is the work done when a force of one newton moves its point of application one metre along the force.",
    "Energy is conserved in every transfer: the total energy of an isolated system stays constant even though its form changes.",
    "Kinetic energy is half the product of mass and the square of speed, and gravitational potential energy is the product of mass, gravitational acceleration and height.",
    "When resistance is negligible, the loss of gravitational potential energy in a fall equals the gain in kinetic energy, so the speed gained depends only on the height fallen.",
    "Power is the rate at which work is done or energy is transferred, and for a force at constant velocity it equals force times velocity.",
    "Efficiency is the ratio of useful output energy to total input energy, so no real machine transfers all of its input energy to a useful form."
  ],
  "subtopics": [
    {
      "id": "t05-1",
      "number": "5.1",
      "title": "Energy conservation",
      "blocks": [
        {
          "type": "def",
          "term": "Work done by a force",
          "text": "The product of the force and the displacement of its point of application measured along the direction of the force."
        },
        {
          "type": "formula",
          "tex": "W = F\\,s\\cos\\theta",
          "label": "work done by a force at angle $\\theta$ to the displacement",
          "units": "\\mathrm{J}"
        },
        {
          "type": "facts",
          "items": [
            "Work is done only by the component of a force along the displacement.",
            "A force acting perpendicular to the displacement transfers no energy to the body, so its work is zero.",
            "One joule is the work done when a force of one newton moves its point of application one metre along the force.",
            "Work done on a body equals the energy transferred to it, so work and energy share the unit joule.",
            "A force acting opposite to the displacement does negative work, as with the work done against friction."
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
              "work done",
              "$W$",
              "$\\mathrm{J}$",
              "$\\mathrm{kg\\,m^{2}\\,s^{-2}}$"
            ],
            [
              "force",
              "$F$",
              "$\\mathrm{N}$",
              "$\\mathrm{kg\\,m\\,s^{-2}}$"
            ],
            [
              "displacement",
              "$s$",
              "$\\mathrm{m}$",
              "$\\mathrm{m}$"
            ],
            [
              "angle",
              "$\\theta$",
              "$\\mathrm{rad}$",
              "dimensionless"
            ]
          ]
        },
        {
          "type": "p",
          "text": "A force at angle $\\theta$ to the displacement has an effective component $F\\cos\\theta$ along that displacement, and only this component contributes to the work done."
        },
        {
          "type": "facts",
          "items": [
            "When the force and the displacement are parallel, $\\cos\\theta = 1$ and the work equals the product of force and displacement.",
            "When the force is at $90^{\\circ}$ to the displacement, the work done is zero.",
            "The work done against a constant resistive force over a distance equals the energy converted to thermal energy."
          ]
        },
        {
          "type": "def",
          "term": "Principle of conservation of energy",
          "text": "Energy cannot be created or destroyed; it can only be transferred or converted from one form to another."
        },
        {
          "type": "formula",
          "tex": "E_{\\text{in}} = E_{\\text{useful}} + E_{\\text{wasted}}",
          "label": "energy balance of a transfer",
          "units": "\\mathrm{J}"
        },
        {
          "type": "facts",
          "items": [
            "The total energy of an isolated system stays constant, although energy is transferred between forms.",
            "Energy described as wasted is still conserved; it has been transferred to the surroundings, usually as thermal energy.",
            "Friction, air resistance and electrical resistance convert mechanical or electrical energy into thermal energy.",
            "No machine transfers all of its input energy into the wanted form, so its efficiency is always less than 100 per cent.",
            "The principle applies to every transfer, including motion, heating, chemical change and electric circuits."
          ]
        },
        {
          "type": "table",
          "head": [
            "Form of energy",
            "Example"
          ],
          "rows": [
            [
              "kinetic",
              "a moving vehicle"
            ],
            [
              "gravitational potential",
              "a raised mass"
            ],
            [
              "elastic strain",
              "a stretched spring"
            ],
            [
              "thermal",
              "a heated block"
            ],
            [
              "chemical",
              "a fuel or a battery"
            ],
            [
              "electrical",
              "a current in a circuit"
            ]
          ]
        },
        {
          "type": "def",
          "term": "Power",
          "text": "The rate at which work is done, or the rate at which energy is transferred."
        },
        {
          "type": "formula",
          "tex": "P = \\frac{W}{t}",
          "label": "average power",
          "units": "\\mathrm{W}"
        },
        {
          "type": "formula",
          "tex": "P = F\\,v",
          "label": "power delivered by a force at constant velocity",
          "units": "\\mathrm{W}"
        },
        {
          "type": "def",
          "term": "Efficiency",
          "text": "The ratio of useful output energy or power to the total input energy or power."
        },
        {
          "type": "formula",
          "tex": "\\text{efficiency} = \\frac{\\text{useful output energy}}{\\text{total input energy}} \\times 100\\%",
          "label": "efficiency as a percentage"
        },
        {
          "type": "facts",
          "items": [
            "One watt is the transfer of one joule per second.",
            "Efficiency is a dimensionless ratio, usually quoted as a percentage.",
            "At constant velocity the driving force balances the total resistive force, so $P = Fv$ gives the power needed to overcome resistance.",
            "The power developed by a falling mass is $P = \\frac{m\\,g\\,h}{t}$.",
            "A more powerful machine transfers the same energy in a shorter time, or transfers more energy in the same time."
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
              "power",
              "$P$",
              "$\\mathrm{W}$",
              "$\\mathrm{kg\\,m^{2}\\,s^{-3}}$"
            ],
            [
              "work done",
              "$W$",
              "$\\mathrm{J}$",
              "$\\mathrm{kg\\,m^{2}\\,s^{-2}}$"
            ],
            [
              "time",
              "$t$",
              "$\\mathrm{s}$",
              "$\\mathrm{s}$"
            ],
            [
              "force",
              "$F$",
              "$\\mathrm{N}$",
              "$\\mathrm{kg\\,m\\,s^{-2}}$"
            ],
            [
              "velocity",
              "$v$",
              "$\\mathrm{m\\,s^{-1}}$",
              "$\\mathrm{m\\,s^{-1}}$"
            ]
          ]
        },
        {
          "type": "p",
          "text": "At constant speed the useful power output of a vehicle equals the product of the driving force and the speed, while the input power from its fuel is larger by the factor that fixes its efficiency."
        },
        {
          "type": "facts",
          "items": [
            "Energy sources are renewable when the energy they supply is replenished at a rate comparable with its use, as with wind, hydroelectric and solar sources.",
            "Fossil fuels are non-renewable because their stored chemical energy is not replenished over human timescales."
          ]
        }
      ]
    },
    {
      "id": "t05-2",
      "number": "5.2",
      "title": "Gravitational potential energy and kinetic energy",
      "blocks": [
        {
          "type": "def",
          "term": "Kinetic energy",
          "text": "The energy a body possesses because of its motion, equal to half the product of its mass and the square of its speed."
        },
        {
          "type": "formula",
          "tex": "E_{k} = \\frac{1}{2}\\,m\\,v^{2}",
          "label": "kinetic energy",
          "units": "\\mathrm{J}"
        },
        {
          "type": "def",
          "term": "Gravitational potential energy",
          "text": "The energy a body possesses because of its position in a gravitational field; for a change of height it equals the product of mass, gravitational acceleration and height change."
        },
        {
          "type": "formula",
          "tex": "E_{p} = m\\,g\\,h",
          "label": "gravitational potential energy gained in a rise $h$",
          "units": "\\mathrm{J}"
        },
        {
          "type": "formula",
          "tex": "v = \\sqrt{2\\,g\\,h}",
          "label": "speed gained in falling a height $h$ from rest",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "E_{k} = \\frac{p^{2}}{2\\,m}",
          "label": "kinetic energy in terms of momentum",
          "units": "\\mathrm{J}"
        },
        {
          "type": "facts",
          "items": [
            "When resistance is negligible, the loss of gravitational potential energy equals the gain in kinetic energy.",
            "Gravitational potential energy is measured relative to a chosen zero level, so its value may be positive or negative.",
            "Doubling the speed of a body multiplies its kinetic energy by four.",
            "Doubling the height doubles the gravitational potential energy, while the speed gained varies as the square root of the height.",
            "Work done against friction converts kinetic energy into thermal energy, so the final speed is less than $\\sqrt{2\\,g\\,h}$."
          ]
        },
        {
          "type": "p",
          "text": "For a body falling from rest the energy equation $m\\,g\\,h = \\frac{1}{2}\\,m\\,v^{2}$ cancels the mass, which is why all bodies gain the same speed in falling the same height when resistance is ignored."
        }
      ]
    }
  ]
};
