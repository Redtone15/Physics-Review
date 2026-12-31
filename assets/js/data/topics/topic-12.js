window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-12"] = {
  "id": "topic-12",
  "number": 12,
  "title": "Motion in a circle",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Angular velocity $\\omega$ is the angle swept per unit time, with $\\omega=\\frac{2\\pi}{T}=2\\pi f$ and unit $\\mathrm{rad\\,s^{-1}}$.",
    "For uniform circular motion the tangential speed is constant and $v=\\omega r$.",
    "Centripetal acceleration is directed towards the centre of the circle with magnitude $a=\\frac{v^2}{r}=\\omega^2 r$.",
    "Centripetal force is the resultant force towards the centre: $F=\\frac{mv^2}{r}=m\\omega^2 r$; it does no work, so kinetic energy is constant.",
    "The centripetal force is provided by physical agents such as tension, gravity, friction or the normal reaction.",
    "For vertical circular motion, contact force is smallest at the top of the circle; at minimum speed at the top, gravity alone supplies the centripetal force, $mg=\\frac{mv^2}{r}$."
  ],
  "subtopics": [
    {
      "id": "t12-1",
      "number": "12.1",
      "title": "Kinematics of uniform circular motion",
      "blocks": [
        {
          "type": "def",
          "term": "Uniform circular motion",
          "text": "Motion of a body at constant speed along a circular path of fixed radius."
        },
        {
          "type": "def",
          "term": "Radian",
          "text": "One radian is the angle subtended at the centre of a circle by an arc equal in length to the radius; $2\\pi\\ \\mathrm{rad}=360^\\circ$."
        },
        {
          "type": "def",
          "term": "Angular velocity",
          "text": "The angular displacement swept out per unit time, in $\\mathrm{rad\\,s^{-1}}$."
        },
        {
          "type": "formula",
          "tex": "\\omega = \\frac{\\Delta\\theta}{\\Delta t} = \\frac{2\\pi}{T} = 2\\pi f",
          "label": "Angular velocity",
          "units": "[\\omega]=\\mathrm{rad\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "v = \\omega r",
          "label": "Tangential (linear) speed",
          "units": "[v]=\\mathrm{m\\,s^{-1}},\\quad [r]=\\mathrm{m}"
        },
        {
          "type": "p",
          "text": "For a point on a rotating rigid body, every point shares the same angular velocity $\\omega$, while the tangential speed $v=\\omega r$ increases with distance $r$ from the axis of rotation."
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
              "$\\theta$",
              "Angular displacement",
              "$\\mathrm{rad}$"
            ],
            [
              "$\\omega$",
              "Angular velocity",
              "$\\mathrm{rad\\,s^{-1}}$"
            ],
            [
              "v",
              "Tangential speed",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "T",
              "Period",
              "$\\mathrm{s}$"
            ],
            [
              "f",
              "Frequency",
              "$\\mathrm{Hz}$"
            ],
            [
              "r",
              "Radius of the circular path",
              "$\\mathrm{m}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "One revolution corresponds to an angular displacement of $2\\pi\\ \\mathrm{rad}$ and a tangential distance of $2\\pi r$.",
            "The tangential speed is uniform, so the scalar speed is constant; the velocity vector is not constant because its direction changes continuously.",
            "The frequency in revolutions per second and the period satisfy $f=\\frac{1}{T}$ for uniform circular motion.",
            "Angular velocity $\\omega$ is the same for all points of a rotating rigid body; linear speed $v$ is proportional to $r$."
          ]
        },
        {
          "type": "p",
          "text": "Example scale: a point on the Earth's equator moves with $r=6.4\\times10^{6}\\ \\mathrm{m}$ and $T=24$ hours, giving $\\omega=7.3\\times10^{-5}\\ \\mathrm{rad\\,s^{-1}}$ and tangential speed about $470\\ \\mathrm{m\\,s^{-1}}$."
        },
        {
          "type": "facts",
          "items": [
            "Angular displacement $\\theta$ is measured in radians for the formulas $\\omega=\\frac{\\theta}{t}$ and $v=\\omega r$ to be valid.",
            "A disc rotating at $n$ revolutions per second has angular velocity $\\omega=2\\pi n$.",
            "The angular speed of a satellite in a circular orbit is $\\omega=\\sqrt{\\frac{GM}{r^3}}$."
          ]
        }
      ]
    },
    {
      "id": "t12-2",
      "number": "12.2",
      "title": "Centripetal acceleration",
      "blocks": [
        {
          "type": "def",
          "term": "Centripetal acceleration",
          "text": "The acceleration of a body moving in a circular path, directed at every instant towards the centre of the circle."
        },
        {
          "type": "formula",
          "tex": "a = \\frac{v^2}{r} = \\omega^2 r = \\omega v",
          "label": "Centripetal acceleration",
          "units": "[a]=\\mathrm{m\\,s^{-2}}"
        },
        {
          "type": "p",
          "text": "Since the velocity vector changes direction while its magnitude stays constant, there is a resultant acceleration perpendicular to the velocity at every instant. This acceleration points along the radius towards the centre, so it is always at $90^\\circ$ to the tangential velocity."
        },
        {
          "type": "facts",
          "items": [
            "Centripetal acceleration exists only when the direction of motion changes; in uniform circular motion it changes direction continuously but keeps constant magnitude $\\frac{v^2}{r}$.",
            "Doubling the speed at fixed radius doubles the required centripetal acceleration in the $\\frac{v^2}{r}$ form but gives four times the required force.",
            "The expression $a=\\omega^2 r$ shows that acceleration is proportional to $r$ at constant angular velocity, and inversely proportional to $r$ at constant tangential speed.",
            "For a car moving at constant speed around a bend of radius $r$ at speed $v$, the acceleration $\\frac{v^2}{r}$ is horizontal and directed towards the centre of the bend."
          ]
        },
        {
          "type": "facts",
          "items": [
            "In uniform circular motion the acceleration has no component along the velocity, so the tangential speed does not change; only the direction of the velocity changes.",
            "The magnitude of centripetal acceleration is constant only if both $v$ (or $\\omega$) and $r$ are constant.",
            "A particle completing one revolution of radius $r$ in period $T$ has centripetal acceleration $a=\\frac{4\\pi^2 r}{T^2}$."
          ]
        },
        {
          "type": "table",
          "head": [
            "Radius condition",
            "Fixed quantity",
            "Effect on centripetal acceleration"
          ],
          "rows": [
            [
              "Constant $v$",
              "Tangential speed",
              "$a=\\frac{v^2}{r}$ decreases as $r$ increases"
            ],
            [
              "Constant $\\omega$",
              "Angular velocity",
              "$a=\\omega^2 r$ increases as $r$ increases"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Derivation from velocity components: for a body at angle $\\theta=\\omega t$, the velocity components are $v_x=-v\\sin\\theta$ and $v_y=v\\cos\\theta$. Differentiating with respect to time gives acceleration components $a_x=-\\omega^2 r\\cos\\theta$ and $a_y=-\\omega^2 r\\sin\\theta$, so the resultant is $a=\\omega^2 r=\\frac{v^2}{r}$ directed towards the centre."
        },
        {
          "type": "def",
          "term": "Centripetal force",
          "text": "The resultant force on a body in circular motion, directed towards the centre of the circle, of magnitude $\\frac{mv^2}{r}$."
        },
        {
          "type": "formula",
          "tex": "F = ma = \\frac{mv^2}{r} = m\\omega^2 r",
          "label": "Centripetal force",
          "units": "[F]=\\mathrm{N}"
        },
        {
          "type": "p",
          "text": "Centripetal force is not a new type of force. It is the name for the resultant of familiar forces that happens to point towards the centre: gravitational force for satellites, tension for a whirling mass on a string, friction for a car on a flat bend, and the normal reaction for a passenger at the wall of a rotating drum."
        },
        {
          "type": "facts",
          "items": [
            "A body in uniform circular motion has constant kinetic energy because the centripetal force is always perpendicular to the velocity and does no work.",
            "If the required centripetal force $\\frac{mv^2}{r}$ exceeds the maximum available force, the body leaves the circular path and moves along the tangent.",
            "For a car of mass $m$ on a flat road of radius $r$, the maximum speed without skidding satisfies $\\frac{mv^2}{r}=\\mu mg$, where $\\mu$ is the coefficient of static friction.",
            "For a conical pendulum with string length $L$ at angle $\\theta$ to the vertical, $\\tan\\theta=\\frac{v^2}{rg}$, so faster rotation gives a larger angle."
          ]
        },
        {
          "type": "p",
          "text": "Vertical circular motion: at the top of a circle of radius $r$, gravity and the contact force both act downwards towards the centre, so $mg+N=\\frac{mv^2}{r}$; at the bottom, $N-mg=\\frac{mv^2}{r}$. The contact force is therefore smallest at the top and largest at the bottom."
        },
        {
          "type": "facts",
          "items": [
            "At the top of a vertical circle, the minimum speed for maintaining contact satisfies $v_{\\min}=\\sqrt{gr}$, when $N=0$ and gravity alone provides the centripetal force.",
            "For a mass whirling on a string in a vertical circle, the string tension is greatest at the bottom of the path, where $T=\\frac{mv^2}{r}+mg$, and least at the top.",
            "Aircraft performing a vertical loop of radius $r$ at speed $v$ experience an apparent weight of $m\\left(g+\\frac{v^2}{r}\\right)$ at the lowest point and $m\\left(g-\\frac{v^2}{r}\\right)$ at the highest point.",
            "When the string of a whirling mass breaks, the mass continues along the tangent to the circle with the velocity it had at the instant of release."
          ]
        },
        {
          "type": "facts",
          "items": [
            "For a car crossing a humpback bridge of radius $r$ at speed $v$, the normal reaction is $N=m\\left(g-\\frac{v^2}{r}\\right)$; at $v=\\sqrt{gr}$ the car loses contact with the road.",
            "Banked tracks: for a frictionless banked curve at angle $\\theta$, the no-slip speed satisfies $\\tan\\theta=\\frac{v^2}{rg}$.",
            "The apparent outward force felt in a rotating frame is a pseudo-force; in an inertial frame only the inward resultant force exists.",
            "Mass spectrometers and cyclotrons use a magnetic force $Bqv$ as the centripetal force, giving a circular path of radius $r=\\frac{mv}{Bq}$."
          ]
        },
        {
          "type": "table",
          "head": [
            "Situation",
            "Force providing centripetal force",
            "Key equation"
          ],
          "rows": [
            [
              "Satellite in orbit",
              "Gravitational attraction",
              "$\\frac{GMm}{r^2}=\\frac{mv^2}{r}$"
            ],
            [
              "Mass on string (horizontal)",
              "Tension (horizontal component)",
              "$T=\\frac{mv^2}{r}$"
            ],
            [
              "Car on flat bend",
              "Static friction",
              "$\\mu mg=\\frac{mv^2}{r}$"
            ],
            [
              "Wall of death (rotor)",
              "Normal reaction",
              "$N=\\frac{mv^2}{r}$"
            ],
            [
              "Vertical circle, top",
              "Gravity plus contact force",
              "$mg+N=\\frac{mv^2}{r}$"
            ]
          ]
        }
      ]
    }
  ]
};
