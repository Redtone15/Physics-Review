window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-02"] = {
  "id": "topic-02",
  "number": 2,
  "title": "Kinematics",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "Displacement, velocity and acceleration are vectors, while distance and speed are scalars; a change of direction reverses the signs of the vector quantities.",
    "The gradient of a displacement-time graph gives velocity, and the gradient of a velocity-time graph gives acceleration.",
    "The area under a velocity-time graph gives displacement, and the area under a speed-time graph gives distance travelled.",
    "For uniform acceleration in a straight line, the equations v = u + at, s = ut + half at squared, v squared = u squared + 2as and s = half (u + v)t relate displacement, velocity, acceleration and time.",
    "A body in free fall accelerates downwards at g when air resistance is ignored, whatever its mass.",
    "Horizontal and vertical motions of a projectile are independent, so the horizontal velocity stays constant while the vertical motion accelerates at g.",
    "The range of a projectile over level ground is largest at a launch angle of 45 degrees."
  ],
  "subtopics": [
    {
      "id": "t02-1",
      "number": "2.1",
      "title": "Equations of motion",
      "blocks": [
        {
          "type": "def",
          "term": "Displacement",
          "text": "The change in position of a body, measured as a straight-line length in a stated direction from a fixed reference point."
        },
        {
          "type": "def",
          "term": "Velocity",
          "text": "The rate of change of displacement of a body."
        },
        {
          "type": "def",
          "term": "Acceleration",
          "text": "The rate of change of velocity of a body."
        },
        {
          "type": "facts",
          "items": [
            "Distance is the total length of the path travelled; it is a scalar and never decreases.",
            "Speed is the rate of change of distance, and it equals the magnitude of velocity only when motion does not reverse.",
            "Average speed is distance divided by time, while average velocity is displacement divided by time.",
            "Instantaneous velocity is the gradient of the displacement-time graph at that instant."
          ]
        },
        {
          "type": "def",
          "term": "Uniform acceleration",
          "text": "Motion in which the velocity changes by equal amounts in equal intervals of time, so the acceleration stays constant."
        },
        {
          "type": "formula",
          "tex": "v = u + a\\,t",
          "label": "final velocity after uniform acceleration",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "s = u\\,t + \\frac{1}{2}\\,a\\,t^{2}",
          "label": "displacement after time $t$",
          "units": "\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "v^{2} = u^{2} + 2\\,a\\,s",
          "label": "velocity-displacement relation",
          "units": "\\mathrm{m^{2}\\,s^{-2}}"
        },
        {
          "type": "formula",
          "tex": "s = \\frac{u + v}{2}\\,t",
          "label": "displacement from mean velocity",
          "units": "\\mathrm{m}"
        },
        {
          "type": "facts",
          "items": [
            "The equations apply only to motion along a straight line with constant acceleration.",
            "Each equation links four of the five quantities $s$, $u$, $v$, $a$ and $t$, so the equation that omits the unwanted quantity is the one to choose.",
            "The set is derived from $a = \\frac{\\Delta v}{\\Delta t}$ together with $v = \\frac{s}{t}$ for the mean velocity $\\frac{u + v}{2}$.",
            "Substituting $v = u + at$ into the mean-velocity expression gives $s = ut + \\frac{1}{2}at^{2}$.",
            "A negative value for displacement, velocity or acceleration shows that the quantity points opposite to the chosen positive direction."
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
              "displacement",
              "$s$",
              "$\\mathrm{m}$"
            ],
            [
              "initial velocity",
              "$u$",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "final velocity",
              "$v$",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "acceleration",
              "$a$",
              "$\\mathrm{m\\,s^{-2}}$"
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
          "text": "Uniform acceleration gives a straight-line velocity-time graph, whose gradient is $a$ and whose area under the line is $s$."
        },
        {
          "type": "p",
          "text": "Motion graphs show how displacement or velocity varies with time, and both their gradients and their enclosed areas have defined physical meanings."
        },
        {
          "type": "table",
          "head": [
            "Graph",
            "Gradient",
            "Area under the graph"
          ],
          "rows": [
            [
              "displacement-time",
              "velocity",
              "no physical meaning"
            ],
            [
              "velocity-time",
              "acceleration",
              "displacement"
            ],
            [
              "speed-time",
              "not used",
              "distance travelled"
            ],
            [
              "acceleration-time",
              "not used",
              "change in velocity"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "A horizontal velocity-time line means constant velocity and zero acceleration.",
            "A straight line rising on a velocity-time graph means constant positive acceleration; a falling line means constant negative acceleration.",
            "A velocity-time graph that crosses the time axis marks a reversal of the direction of motion.",
            "Displacement is negative for the region of a velocity-time graph below the time axis.",
            "A curved displacement-time graph means that velocity is changing, so the acceleration is non-zero.",
            "Instantaneous gradient is found by drawing a tangent at the point of interest, while average gradient joins two points."
          ]
        },
        {
          "type": "formula",
          "tex": "a = \\frac{\\Delta v}{\\Delta t}",
          "label": "average acceleration from a velocity-time graph",
          "units": "\\mathrm{m\\,s^{-2}}"
        },
        {
          "type": "formula",
          "tex": "\\bar{v} = \\frac{\\Delta s}{\\Delta t}",
          "label": "average velocity from a displacement-time graph",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "The area between a velocity-time graph and the time axis equals displacement only when the axes carry consistent units.",
            "A displacement-time graph that reverses direction has a negative gradient during the return journey.",
            "For uniform acceleration the velocity-time graph is straight, so the area is a trapezium equal to $\\frac{u + v}{2}\\,t$."
          ]
        },
        {
          "type": "def",
          "term": "Free fall",
          "text": "Motion of a body under the action of gravity alone, with air resistance ignored."
        },
        {
          "type": "facts",
          "items": [
            "In free fall every body accelerates downwards with $a = g$, independently of its mass.",
            "Air resistance reduces the acceleration of a falling body, so its velocity-time graph curves towards a constant terminal velocity.",
            "The value of $g$ is about $9.81\\,\\mathrm{m\\,s^{-2}}$ near the Earth's surface."
          ]
        },
        {
          "type": "formula",
          "tex": "h = \\frac{1}{2}\\,g\\,t^{2}",
          "label": "vertical distance fallen from rest in time $t$",
          "units": "\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "v = g\\,t",
          "label": "vertical velocity gained from rest",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "u_{x} = u\\cos\\theta, \\quad u_{y} = u\\sin\\theta",
          "label": "components of a launch velocity at angle $\\theta$",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "R = \\frac{u^{2}\\sin 2\\theta}{g}",
          "label": "range of a projectile over level ground",
          "units": "\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "h_{\\max} = \\frac{u^{2}\\sin^{2}\\theta}{2\\,g}",
          "label": "maximum height of a projectile launched at angle $\\theta$",
          "units": "\\mathrm{m}"
        },
        {
          "type": "table",
          "head": [
            "Direction",
            "Acceleration",
            "Velocity component"
          ],
          "rows": [
            [
              "horizontal",
              "zero",
              "constant"
            ],
            [
              "vertical",
              "$g$ downwards",
              "changes uniformly"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "Horizontal and vertical motions are independent, so each direction is treated as a separate one-dimensional problem.",
            "A projectile launched horizontally has zero initial vertical velocity, so its vertical motion is a fall from rest.",
            "The vertical velocity is zero at the highest point of the path, but the acceleration there is still $g$ downwards.",
            "The path is a parabola because horizontal displacement grows linearly with time while vertical displacement grows with the square of time.",
            "The range over level ground is greatest at a launch angle of $45^{\\circ}$.",
            "Two bodies released from the same height at the same time, one dropped and one launched horizontally, reach the ground together when air resistance is ignored."
          ]
        },
        {
          "type": "p",
          "text": "A projectile problem is solved by resolving the launch velocity into components, applying the equations of motion vertically, and using the constant horizontal velocity to find the horizontal displacement."
        }
      ]
    }
  ]
};
