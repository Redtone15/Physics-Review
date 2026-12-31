window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-13"] = {
  "id": "topic-13",
  "number": 13,
  "title": "Gravitational fields",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "A gravitational field is a region in which a mass experiences a force due to other masses; field strength is force per unit mass, $g=\\frac{F}{m}$.",
    "Newton's law of gravitation for point masses is $F=\\frac{Gm_1m_2}{r^2}$ with $G=6.67\\times10^{-11}\\ \\mathrm{N\\,kg^{-2}\\,m^{2}}$.",
    "For a point mass $M$, the field strength is $g=\\frac{GM}{r^2}$, directed towards $M$; inside a uniform sphere only the mass within the radius contributes.",
    "Gravitational potential is $\\varphi=-\\frac{GM}{r}$, zero at infinity; potential is always negative for attractive fields.",
    "Gravitational potential energy of mass $m$ in the field of $M$ is $E_p=m\\varphi=-\\frac{GMm}{r}$.",
    "For a circular orbit, $\\frac{GMm}{r^2}=\\frac{mv^2}{r}$, giving $v=\\sqrt{\\frac{GM}{r}}$ and $T^2=\\frac{4\\pi^2 r^3}{GM}$ (Kepler's third law form).",
    "A geostationary satellite orbits in the equatorial plane with period $24$ hours, staying above a fixed point on the Earth's surface."
  ],
  "subtopics": [
    {
      "id": "t13-1",
      "number": "13.1",
      "title": "Gravitational field",
      "blocks": [
        {
          "type": "def",
          "term": "Gravitational field",
          "text": "A region of space in which a mass experiences a gravitational force due to the presence of other masses."
        },
        {
          "type": "def",
          "term": "Gravitational field strength",
          "text": "The gravitational force per unit mass acting on a small test mass placed at a point, $g=\\frac{F}{m}$; a vector directed towards the source mass."
        },
        {
          "type": "formula",
          "tex": "g = \\frac{F}{m}, \\quad W = mg",
          "label": "Field strength and weight",
          "units": "[g]=\\mathrm{N\\,kg^{-1}},\\quad [W]=\\mathrm{N}"
        },
        {
          "type": "p",
          "text": "Field lines represent the gravitational field; for an isolated spherical mass the lines point radially inwards. Near the surface of a spherical body the radial lines are almost parallel, so the field is approximately uniform and $g$ is approximately constant."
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
              "g",
              "Gravitational field strength (acceleration of free fall)",
              "$\\mathrm{N\\,kg^{-1}}\\equiv\\mathrm{m\\,s^{-2}}$"
            ],
            [
              "m",
              "Mass",
              "$\\mathrm{kg}$"
            ],
            [
              "W",
              "Weight (gravitational force)",
              "$\\mathrm{N}$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "At the Earth's surface $g\\approx 9.81\\ \\mathrm{N\\,kg^{-1}}$, so a mass of $1\\ \\mathrm{kg}$ has weight about $9.81\\ \\mathrm{N}$.",
            "Gravitational field strength at a point is numerically equal to the free-fall acceleration at that point.",
            "Gravitational forces are always attractive; there is no repulsive gravitational interaction.",
            "Field strength is independent of the test mass: placing a different test mass at the same point gives the same $g$."
          ]
        },
        {
          "type": "facts",
          "items": [
            "Gravitational field strength is a vector quantity; fields from multiple masses add by vector addition (principle of superposition).",
            "A uniform field has equally spaced, parallel field lines; the separation of field lines indicates field strength.",
            "Field strength has units of $\\mathrm{N\\,kg^{-1}}$, equivalent to $\\mathrm{m\\,s^{-2}}$ because both describe force per unit mass."
          ]
        },
        {
          "type": "table",
          "head": [
            "Body",
            "Mass $M$ / kg",
            "Radius $R$ / m",
            "Surface $g$ / $\\mathrm{N\\,kg^{-1}}$"
          ],
          "rows": [
            [
              "Earth",
              "$5.97\\times10^{24}$",
              "$6.38\\times10^{6}$",
              "9.81"
            ],
            [
              "Moon",
              "$7.35\\times10^{22}$",
              "$1.74\\times10^{6}$",
              "1.62"
            ],
            [
              "Mars",
              "$6.42\\times10^{23}$",
              "$3.39\\times10^{6}$",
              "3.7"
            ]
          ]
        }
      ]
    },
    {
      "id": "t13-2",
      "number": "13.2",
      "title": "Gravitational force between point masses",
      "blocks": [
        {
          "type": "def",
          "term": "Point mass",
          "text": "An idealised body whose size is negligible compared with the separation between the bodies, so the whole mass may be treated as concentrated at one point."
        },
        {
          "type": "def",
          "term": "Newton's law of gravitation",
          "text": "Two point masses attract each other with a force proportional to the product of the masses and inversely proportional to the square of their separation."
        },
        {
          "type": "formula",
          "tex": "F = \\frac{G m_1 m_2}{r^2}",
          "label": "Newton's law of gravitation",
          "units": "[F]=\\mathrm{N},\\quad G=6.67\\times10^{-11}\\ \\mathrm{N\\,kg^{-2}\\,m^{2}}"
        },
        {
          "type": "facts",
          "items": [
            "The force on each mass is equal in magnitude and opposite in direction, in accordance with Newton's third law; the line of action passes through both masses.",
            "The separation $r$ in the formula is the distance between the centres of the two spherical masses.",
            "For a uniform sphere of radius $R$ outside the sphere ($r\\geq R$), the gravitational force is the same as that of a point mass equal to the whole sphere's mass at its centre.",
            "Inside a uniform spherical shell the net gravitational force is zero.",
            "Doubling the separation reduces the gravitational force to one quarter: the force obeys an inverse-square law."
          ]
        },
        {
          "type": "p",
          "text": "The inverse-square form of Newton's law is linked to spherical geometry: field lines spread over a sphere of area $4\\pi r^2$, so the force per unit mass falls as $\\frac{1}{r^2}$. Inverse-square force laws imply elliptical or circular orbits with potential varying as $\\frac{1}{r}$."
        },
        {
          "type": "facts",
          "items": [
            "Cavendish-type experiments measure $G$ by measuring the force between known masses at known separation; $G$ is a universal constant, independent of the substances involved.",
            "Newton's law of gravitation applies to point masses and to uniform spheres interacting as if their masses were concentrated at their centres."
          ]
        }
      ]
    },
    {
      "id": "t13-3",
      "number": "13.3",
      "title": "Gravitational field of a point mass",
      "blocks": [
        {
          "type": "formula",
          "tex": "g = \\frac{GM}{r^2}",
          "label": "Field strength of a point mass",
          "units": "[g]=\\mathrm{N\\,kg^{-1}}"
        },
        {
          "type": "p",
          "text": "Combining $F=\\frac{Gm_1m_2}{r^2}$ with $g=\\frac{F}{m}$ for a test mass $m$ gives the field strength of a point mass $M$ at distance $r$. The field is directed radially towards $M$ and its magnitude decreases as $\\frac{1}{r^2}$."
        },
        {
          "type": "facts",
          "items": [
            "At the surface of a spherical body of mass $M$ and radius $R$, $g=\\frac{GM}{R^2}$.",
            "At height $h$ above the surface, $g=\\frac{GM}{(R+h)^2}$, so field strength decreases with altitude.",
            "Doubling the distance from the centre of a spherical mass reduces the field strength to one quarter.",
            "At the centre of a uniform sphere the gravitational field strength is zero because the contributions from all directions cancel."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The gradient of a graph of $g$ against $\\frac{1}{r^2}$ for measurements around a planet equals $-GM$.",
            "Comparing surface field strengths of two planets: $\\frac{g_1}{g_2}=\\frac{M_1 R_2^2}{M_2 R_1^2}$.",
            "For a body of uniform density $\\rho$ and radius $R$, surface gravity is $g=\\frac{4\\pi G\\rho R}{3}$."
          ]
        }
      ]
    },
    {
      "id": "t13-4",
      "number": "13.4",
      "title": "Gravitational potential",
      "blocks": [
        {
          "type": "def",
          "term": "Gravitational potential at a point",
          "text": "The work done per unit mass by an external agent in bringing a small test mass from infinity to that point, $\\varphi=\\frac{W}{m}$; for an attractive field it is negative."
        },
        {
          "type": "formula",
          "tex": "\\varphi = -\\frac{GM}{r}",
          "label": "Potential of a point mass",
          "units": "[\\varphi]=\\mathrm{J\\,kg^{-1}}"
        },
        {
          "type": "formula",
          "tex": "E_p = m\\varphi = -\\frac{GMm}{r}",
          "label": "Gravitational potential energy of mass m",
          "units": "[E_p]=\\mathrm{J}"
        },
        {
          "type": "p",
          "text": "Potential is defined with zero at infinity. Because gravity is attractive, positive work must be done by an external agent to move a mass away from $M$, so potential and potential energy are negative everywhere in the field and approach zero as $r\\rightarrow\\infty$."
        },
        {
          "type": "facts",
          "items": [
            "The potential gradient gives the field strength: $g=-\\frac{\\mathrm{d}\\varphi}{\\mathrm{d}r}$, the minus sign showing that the field points in the direction of decreasing potential.",
            "The change in potential energy when a mass moves from $r_1$ to $r_2$ is $\\Delta E_p=GMm\\left(\\frac{1}{r_1}-\\frac{1}{r_2}\\right)$.",
            "Equipotential lines are perpendicular to field lines; no net work is done when a mass moves along an equipotential surface."
          ]
        },
        {
          "type": "p",
          "text": "Circular orbits: gravity provides the centripetal force, $\\frac{GMm}{r^2}=\\frac{mv^2}{r}=m\\omega^2 r$. The orbital speed is $v=\\sqrt{\\frac{GM}{r}}$ and the period follows Kepler's third law form $T^2=\\frac{4\\pi^2 r^3}{GM}$, so satellites in lower orbits move faster and have shorter periods."
        },
        {
          "type": "facts",
          "items": [
            "Total energy of a satellite in a circular orbit is negative: $E_{\\text{total}}=-\\frac{GMm}{2r}$, with kinetic energy $\\frac{GMm}{2r}$ and potential energy $-\\frac{GMm}{r}$.",
            "A satellite in circular orbit is in free fall: its weight is exactly the centripetal force and astronauts experience apparent weightlessness.",
            "A geostationary satellite has a period of $24$ hours, orbits west to east in the equatorial plane, and stays above a fixed point on the equator; its orbital radius is about $4.2\\times10^{7}\\ \\mathrm{m}$ (about $3.6\\times10^{7}\\ \\mathrm{m}$ above the surface).",
            "Escape velocity from distance $r$ satisfies $\\frac{1}{2}mv^2=\\frac{GMm}{r}$, giving $v=\\sqrt{\\frac{2GM}{r}}$, independent of the escaping mass."
          ]
        },
        {
          "type": "facts",
          "items": [
            "Moving a satellite from orbit radius $r_1$ to a larger orbit $r_2$ requires external work $\\Delta E_p=GMm\\left(\\frac{1}{r_1}-\\frac{1}{r_2}\\right)$, which is positive because $r_2>r_1$.",
            "A lower orbit has greater kinetic energy but more negative total energy; energy must be removed to place a satellite into a lower circular orbit.",
            "Potential difference between two points equals the work done per unit mass moving between them: $\\Delta\\varphi=\\varphi_2-\\varphi_1$.",
            "The area under a graph of gravitational field strength against distance equals the change in gravitational potential between the two distances."
          ]
        },
        {
          "type": "table",
          "head": [
            "Orbit parameter",
            "Expression",
            "Dependence"
          ],
          "rows": [
            [
              "Orbital speed",
              "$v=\\sqrt{\\frac{GM}{r}}$",
              "decreases with increasing $r$"
            ],
            [
              "Orbital period",
              "$T=2\\pi\\sqrt{\\frac{r^3}{GM}}$",
              "increases as $r^{3/2}$"
            ],
            [
              "Kinetic energy",
              "$E_k=\\frac{GMm}{2r}$",
              "decreases with increasing $r$"
            ],
            [
              "Total energy",
              "$E_{\\text{total}}=-\\frac{GMm}{2r}$",
              "always negative in a bound orbit"
            ]
          ]
        }
      ]
    }
  ]
};
