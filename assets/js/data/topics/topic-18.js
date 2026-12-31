window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-18"] = {
  "id": "topic-18",
  "number": 18,
  "title": "Electric fields",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Electric field strength is the force per unit positive charge acting on a small test charge placed at a point: $E=\\frac{F}{q}$, a vector with unit $\\mathrm{N\\,C^{-1}}$ directed along the force on a positive charge.",
    "Field lines show the direction of the field, from positive charge towards negative charge, and their spacing shows its strength.",
    "A uniform electric field exists between parallel oppositely charged plates, away from the edges, with $E=\\frac{V}{d}$; a charge there experiences a constant force $F=Eq$ and follows a parabolic path if it enters perpendicular to the field.",
    "Coulomb's law gives the force between two point charges in a vacuum as $F=\\frac{Q_1Q_2}{4\\pi\\varepsilon_0r^2}$, repulsive for like charges and attractive for unlike charges; a charged sphere behaves as a point charge for points outside it.",
    "The field of an isolated point charge is $E=\\frac{Q}{4\\pi\\varepsilon_0r^2}$, radiating outwards from a positive charge and inwards towards a negative charge.",
    "Electric potential at a point is the work done per unit positive charge in bringing a test charge from infinity to that point, $V=\\frac{W}{q}$; it is a scalar, zero at infinity, and $V=\\frac{Q}{4\\pi\\varepsilon_0r}$ for a point charge.",
    "The electric potential energy of a charge $q$ at potential $V$ is $E_p=qV$, and the change $\\Delta E_p=q\\Delta V$ equals the work done on the charge and the kinetic energy it gains when accelerated through a potential difference."
  ],
  "subtopics": [
    {
      "id": "t18-1",
      "number": "18.1",
      "title": "Electric fields and field lines",
      "blocks": [
        {
          "type": "def",
          "term": "Electric field",
          "text": "A region of space in which an electric charge experiences a force due to the presence of other charges."
        },
        {
          "type": "def",
          "term": "Electric field strength",
          "text": "The electric force per unit positive charge acting on a small test charge placed at a point in the field, $E=\\frac{F}{q}$; a vector directed along the force that would act on a positive charge."
        },
        {
          "type": "formula",
          "tex": "E = \\frac{F}{q}, \\qquad F = qE",
          "label": "Electric field strength and the force on a charge",
          "units": "[E]=\\mathrm{N\\,C^{-1}}\\equiv\\mathrm{V\\,m^{-1}},\\quad [F]=\\mathrm{N},\\quad [q]=\\mathrm{C}"
        },
        {
          "type": "facts",
          "items": [
            "An electric field line is drawn so that its tangent at every point gives the direction of the field at that point, from positive charge towards negative charge.",
            "Field lines are closer together where the field is stronger, and the number of lines per unit area in a plane perpendicular to them is proportional to the field strength.",
            "Field lines never cross, because the field has a single direction at any point.",
            "The lines of an isolated positive charge point radially outwards and those of an isolated negative charge point radially inwards.",
            "The field between two parallel oppositely charged plates is represented by equally spaced parallel lines, so it is uniform away from the edges."
          ]
        },
        {
          "type": "facts",
          "items": [
            "A charge $q$ placed in a field $E$ experiences a force $F=Eq$ in the direction of the field if $q$ is positive, and opposite to the field if $q$ is negative.",
            "The acceleration produced is $a=\\frac{Eq}{m}$, so a lighter particle is deflected more strongly than a heavier one carrying the same charge.",
            "The unit $\\mathrm{N\\,C^{-1}}$ is equivalent to $\\mathrm{V\\,m^{-1}}$, because $1\\ \\mathrm{J\\,C^{-1}\\,m^{-1}}=1\\ \\mathrm{V\\,m^{-1}}$.",
            "The force on a stationary charge depends only on the field at its position, not on the charge that produces the field.",
            "Field strength is a vector, so fields due to several charges add by vector addition; potential, by contrast, is a scalar and adds algebraically."
          ]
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
              "E",
              "Electric field strength",
              "$\\mathrm{N\\,C^{-1}}$"
            ],
            [
              "F",
              "Electric force",
              "$\\mathrm{N}$"
            ],
            [
              "q",
              "Charge on the test charge",
              "$\\mathrm{C}$"
            ],
            [
              "m",
              "Mass of the charged particle",
              "$\\mathrm{kg}$"
            ],
            [
              "a",
              "Acceleration of the particle",
              "$\\mathrm{m\\,s^{-2}}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t18-2",
      "number": "18.2",
      "title": "Uniform electric fields",
      "blocks": [
        {
          "type": "def",
          "term": "Uniform electric field",
          "text": "An electric field whose strength has the same magnitude and the same direction at every point in the region, represented by equally spaced parallel field lines."
        },
        {
          "type": "def",
          "term": "Electronvolt",
          "text": "The work done on an electron when it moves through a potential difference of one volt; $1\\ \\mathrm{eV}=1.60\\times10^{-19}\\ \\mathrm{J}$."
        },
        {
          "type": "formula",
          "tex": "E = \\frac{V}{d} = \\frac{\\Delta V}{\\Delta d}",
          "label": "Field strength between parallel plates",
          "units": "[E]=\\mathrm{V\\,m^{-1}},\\quad [V]=\\mathrm{V},\\quad [d]=\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "F = Eq = \\frac{qV}{d}",
          "label": "Force on a charge in a uniform electric field",
          "units": "[F]=\\mathrm{N},\\quad [q]=\\mathrm{C},\\quad [V]=\\mathrm{V}"
        },
        {
          "type": "formula",
          "tex": "W = q\\,\\Delta V = qEd",
          "label": "Work done moving a charge through a potential difference",
          "units": "[W]=\\mathrm{J},\\quad [\\Delta V]=\\mathrm{V}"
        },
        {
          "type": "p",
          "text": "A uniform field is produced between two parallel conducting plates connected to a supply, one plate positive and one negative. Away from the edges the field lines are parallel and equally spaced, so a charge experiences the same force wherever it is between the plates and therefore moves with constant acceleration. A particle entering perpendicular to the field follows a parabolic path, as a projectile does under gravity."
        },
        {
          "type": "facts",
          "items": [
            "A positive charge moves towards the negative plate and a negative charge towards the positive plate.",
            "The field is non-uniform near the edges of a parallel-plate arrangement, where the field lines curve outwards, so the approximation holds only away from the edges.",
            "Increasing the potential difference or decreasing the plate separation increases the field strength and hence the force on a charge.",
            "An electron accelerated from rest through a potential difference $V$ gains kinetic energy $eV$, which equals $\\frac{1}{2}mv^2$ at non-relativistic speeds.",
            "An electron accelerated through $1000\\ \\mathrm{V}$ gains $1000\\ \\mathrm{eV}=1.6\\times10^{-16}\\ \\mathrm{J}$ of kinetic energy.",
            "Because the force is constant, the component of velocity along the field changes uniformly while the component perpendicular to it stays constant, giving a parabolic path."
          ]
        },
        {
          "type": "table",
          "head": [
            "Quantity",
            "Expression",
            "SI unit"
          ],
          "rows": [
            [
              "Field strength",
              "$E=\\frac{V}{d}$",
              "$\\mathrm{V\\,m^{-1}}$"
            ],
            [
              "Force on a charge",
              "F=Eq",
              "$\\mathrm{N}$"
            ],
            [
              "Work done on a charge",
              "$W=q\\Delta V$",
              "$\\mathrm{J}$"
            ],
            [
              "Kinetic energy gained by an electron",
              "$E_k=eV$",
              "$\\mathrm{J}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t18-3",
      "number": "18.3",
      "title": "Electric force between point charges",
      "blocks": [
        {
          "type": "def",
          "term": "Coulomb's law",
          "text": "The electric force between two point charges at rest in a vacuum is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, and acts along the line joining them."
        },
        {
          "type": "formula",
          "tex": "F = \\frac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}",
          "label": "Coulomb's law for point charges in a vacuum",
          "units": "[F]=\\mathrm{N},\\quad [Q]=\\mathrm{C},\\quad [r]=\\mathrm{m},\\quad \\varepsilon_0=8.85\\times10^{-12}\\ \\mathrm{F\\,m^{-1}}"
        },
        {
          "type": "p",
          "text": "The constant $4\\pi\\varepsilon_0$ contains the permittivity of free space $\\varepsilon_0$. A charged conducting sphere behaves as a point charge for all points outside it, with the charge taken as concentrated at its centre, so the law applies to the force between two charged spheres as well as to point charges."
        },
        {
          "type": "facts",
          "items": [
            "The force between like charges is repulsive and the force between unlike charges is attractive, but the magnitude of the force on each charge is the same by Newton's third law.",
            "Doubling either charge doubles the force; doubling the separation reduces the force to one quarter.",
            "Replacing the vacuum with a dielectric of relative permittivity $\\varepsilon_r$ reduces the force by the factor $\\varepsilon_r$.",
            "For more than two charges, the resultant force on one charge is the vector sum of the forces due to each of the others taken separately."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The gravitational force between two protons is about $10^{36}$ times smaller than the electric force between them, which is why electric forces dominate the structure of atoms and matter.",
            "Both the electric and the gravitational inverse-square laws give a force that acts along the line joining the two bodies, but the electric force can be attractive or repulsive whereas the gravitational force is always attractive.",
            "Coulomb's law applies to point charges at rest; moving charges also exert magnetic forces on one another."
          ]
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
              "F",
              "Electric force between the charges",
              "$\\mathrm{N}$"
            ],
            [
              "$Q_1,\\ Q_2$",
              "Magnitudes of the charges",
              "$\\mathrm{C}$"
            ],
            [
              "r",
              "Distance between the charges",
              "$\\mathrm{m}$"
            ],
            [
              "$\\varepsilon_0$",
              "Permittivity of free space",
              "$\\mathrm{F\\,m^{-1}}$"
            ],
            [
              "$\\varepsilon_r$",
              "Relative permittivity of the medium",
              "$\\text{dimensionless}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t18-4",
      "number": "18.4",
      "title": "Electric field of a point charge",
      "blocks": [
        {
          "type": "def",
          "term": "Radial electric field",
          "text": "An electric field whose field lines are straight and pass through a fixed point, so that the field strength at a point depends only on the distance from that point."
        },
        {
          "type": "formula",
          "tex": "E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}",
          "label": "Field strength due to an isolated point charge",
          "units": "[E]=\\mathrm{N\\,C^{-1}},\\quad [Q]=\\mathrm{C},\\quad [r]=\\mathrm{m}"
        },
        {
          "type": "p",
          "text": "The field of an isolated point charge is radial. The force on a small positive test charge at distance $r$ is given by Coulomb's law, so dividing by the test charge gives $E=\\frac{Q}{4\\pi\\varepsilon_0r^2}$, directed outwards for a positive source charge and inwards for a negative one."
        },
        {
          "type": "facts",
          "items": [
            "The field strength due to a point charge is proportional to the charge and inversely proportional to the square of the distance from it.",
            "For a charged conducting sphere the field outside is the same as that of a point charge of the same magnitude at its centre, and the field inside the conductor is zero.",
            "The field strength falls to one quarter of its value when the distance from the charge is doubled.",
            "The values of $E$ due to several point charges add as vectors, so the resultant field can be zero at a point between two charges of the same sign.",
            "The field of a point charge is spherically symmetric, so the field lines are radial and equally spaced in angle."
          ]
        },
        {
          "type": "facts",
          "items": [
            "The field strength of a point charge obeys an inverse-square law, $E\\propto\\frac{1}{r^2}$, whereas the potential obeys an inverse law, $V\\propto\\frac{1}{r}$.",
            "The graph of $E$ against $r$ is a curve that falls steeply near the charge and approaches zero at large distance.",
            "The field inside a hollow charged conductor is zero, which is why a sensitive instrument can be shielded from external electric fields by a earthed metal enclosure."
          ]
        }
      ]
    },
    {
      "id": "t18-5",
      "number": "18.5",
      "title": "Electric potential",
      "blocks": [
        {
          "type": "def",
          "term": "Electric potential",
          "text": "The work done per unit positive charge in bringing a small positive test charge from infinity to a point in an electric field, $V=\\frac{W}{q}$; a scalar measured in volts."
        },
        {
          "type": "def",
          "term": "Potential difference",
          "text": "The work done per unit charge in moving a charge between two points in an electric field, equal to the difference in electric potential between the points."
        },
        {
          "type": "formula",
          "tex": "V = \\frac{W}{q}, \\qquad V = \\frac{Q}{4\\pi\\varepsilon_0 r}",
          "label": "Electric potential and the potential of a point charge",
          "units": "[V]=\\mathrm{V},\\quad [W]=\\mathrm{J},\\quad [q]=\\mathrm{C},\\quad [r]=\\mathrm{m}"
        },
        {
          "type": "formula",
          "tex": "V = Ed, \\qquad E = -\\frac{\\mathrm{d}V}{\\mathrm{d}x}",
          "label": "Potential difference in a uniform field and the potential gradient",
          "units": "[V]=\\mathrm{V},\\quad [E]=\\mathrm{V\\,m^{-1}}"
        },
        {
          "type": "formula",
          "tex": "E_p = qV = \\frac{Q_1Q_2}{4\\pi\\varepsilon_0 r}",
          "label": "Electric potential energy",
          "units": "[E_p]=\\mathrm{J},\\quad [q]=\\mathrm{C},\\quad [V]=\\mathrm{V}"
        },
        {
          "type": "p",
          "text": "The zero of electric potential is taken at infinity, where the field is zero. The potential near an isolated positive charge is positive and falls towards zero with increasing distance; near an isolated negative charge the potential is negative and rises towards zero. Because potential is a scalar, the potential at a point due to several charges is the algebraic sum of the potentials due to each charge separately."
        },
        {
          "type": "facts",
          "items": [
            "The potential due to a point charge is inversely proportional to distance, $V\\propto\\frac{1}{r}$, while the field strength is inversely proportional to the square of the distance, $E\\propto\\frac{1}{r^2}$.",
            "An equipotential surface is a surface on which every point has the same potential; no work is done when a charge moves along it, and it is everywhere perpendicular to the field lines.",
            "Around an isolated point charge the equipotentials are concentric spheres; in a uniform field they are parallel planes perpendicular to the field lines.",
            "The potential difference between two points is independent of the path taken between them, because it is the difference of a function of state.",
            "In a uniform field the potential falls linearly along a field line, so the field strength equals the negative of the potential gradient.",
            "The potential at a point inside a charged hollow conductor is constant and equal to the potential on its surface, so no work is done moving a charge within the cavity."
          ]
        },
        {
          "type": "p",
          "text": "The potential energy of a point charge $q$ at a point where the potential is $V$ is $qV$, measured from zero at infinity. For two point charges it is $\\frac{Q_1Q_2}{4\\pi\\varepsilon_0r}$: positive for like charges, which repel, and negative for unlike charges, which attract. When only the electric force acts, a decrease in potential energy produces an equal increase in kinetic energy."
        },
        {
          "type": "facts",
          "items": [
            "For two unlike charges the potential energy is negative and becomes more negative as the charges approach, so energy is released when they come together.",
            "For two like charges the potential energy is positive and increases as they approach, so work must be done to bring them closer.",
            "A positive charge moving in the direction of the field has a decreasing potential energy and gains kinetic energy; a negative charge gains kinetic energy by moving towards higher potential.",
            "An electron accelerated from rest through a potential difference $V$ gains kinetic energy $eV$, which is why the electronvolt is a convenient unit for atomic and nuclear energies.",
            "In the Rutherford scattering experiment the distance of closest approach of an alpha particle to a nucleus is found by equating its initial kinetic energy to the electric potential energy $\\frac{Q_1Q_2}{4\\pi\\varepsilon_0r}$ at that separation.",
            "A charge moving along an equipotential surface has no change in potential energy, because the potential difference between its positions is zero."
          ]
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
              "V",
              "Electric potential or potential difference",
              "$\\mathrm{V}$"
            ],
            [
              "W",
              "Work done moving a charge",
              "$\\mathrm{J}$"
            ],
            [
              "q",
              "Charge moved",
              "$\\mathrm{C}$"
            ],
            [
              "$E_p$",
              "Electric potential energy",
              "$\\mathrm{J}$"
            ],
            [
              "d",
              "Separation of the parallel plates",
              "$\\mathrm{m}$"
            ]
          ]
        }
      ]
    }
  ]
};
