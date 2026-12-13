window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-20"] = {
  "id": "topic-20",
  "number": 20,
  "title": "Magnetic fields",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Magnetic flux density is defined by $B=\\frac{F}{IL}$ for a conductor at right angles to the field; $1\\,\\mathrm{T}=1\\,\\mathrm{N\\,A^{-1}\\,m^{-1}}$.",
    "The force on a current-carrying conductor is $F=BIL\\sin\\theta$, and the force on a moving charge is $F=BQv\\sin\\theta$, with direction from Fleming's left-hand rule.",
    "The magnetic force is perpendicular to the velocity, so it does no work: a charge moving perpendicular to a uniform field follows a circular path of radius $r=\\frac{mv}{BQ}$.",
    "The Hall voltage $V_H=\\frac{BI}{ntq}$ is inversely proportional to carrier number density, so a semiconductor produces a much larger Hall voltage than a metal.",
    "Fields produced by currents follow $B=\\frac{\\mu_0 I}{2\\pi r}$ around a long straight wire and $B=\\mu_0nI$ inside a long solenoid; parallel wires attract when their currents are in the same direction.",
    "Magnetic flux is $\\Phi=BA$ and flux linkage is $N\\Phi$; the induced e.m.f. equals the rate of change of flux linkage, and its direction opposes the change producing it.",
    "A straight conductor of length $L$ moving at speed $v$ perpendicular to $B$ has induced e.m.f. $E=BLv$."
  ],
  "subtopics": [
    {
      "id": "t20-1",
      "number": "20.1",
      "title": "Concept of a magnetic field",
      "blocks": [
        {
          "type": "p",
          "text": "Magnetic fields are produced by permanent magnets and by moving charges, including currents in conductors. The field is detected through the force it exerts on a magnet, on a current-carrying conductor or on a moving charge placed in it."
        },
        {
          "type": "def",
          "term": "Magnetic field",
          "text": "A region of space in which a magnet, a current-carrying conductor or a moving charge experiences a force; the field is produced by moving charges or by permanent magnets."
        },
        {
          "type": "def",
          "term": "Magnetic field line",
          "text": "A line whose tangent at every point gives the direction of the magnetic field at that point, equal to the direction of the force on a north pole placed there."
        },
        {
          "type": "formula",
          "tex": "B=\\frac{F}{IL}",
          "label": "Magnetic flux density, defining relation",
          "units": "\\mathrm{T}=\\mathrm{N\\,A^{-1}\\,m^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "Field lines leave a north pole and enter a south pole outside a magnet; inside the magnet they run from south to north.",
            "Field lines never cross, because the field has a single direction at every point.",
            "Closely spaced field lines represent a large flux density, and widely spaced lines a small flux density.",
            "A uniform field is represented by parallel, equally spaced field lines, for example between the flat poles of a magnet.",
            "A stationary charge experiences no magnetic force, and a charge moving parallel to the field also experiences no force.",
            "A field directed into the page is drawn as a cross, and a field directed out of the page as a dot."
          ]
        },
        {
          "type": "p",
          "text": "The strength of a magnetic field is described by the magnetic flux density $B$, a vector quantity. Its magnitude is defined through the force on a straight conductor carrying current at right angles to the field: $B=\\frac{F}{IL}$."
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
              "$B$",
              "magnetic flux density",
              "$\\mathrm{T}$"
            ],
            [
              "$\\Phi$",
              "magnetic flux",
              "$\\mathrm{Wb}$"
            ],
            [
              "$F$",
              "force",
              "$\\mathrm{N}$"
            ],
            [
              "$I$",
              "current",
              "$\\mathrm{A}$"
            ],
            [
              "$L$",
              "length of conductor",
              "$\\mathrm{m}$"
            ],
            [
              "$v$",
              "speed",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "$Q$",
              "charge",
              "$\\mathrm{C}$"
            ],
            [
              "$V_H$",
              "Hall voltage",
              "$\\mathrm{V}$"
            ],
            [
              "$\\mu_0$",
              "permeability of free space",
              "$\\mathrm{H\\,m^{-1}}$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t20-2",
      "number": "20.2",
      "title": "Force on a current-carrying conductor",
      "blocks": [
        {
          "type": "p",
          "text": "A straight conductor carrying current in a magnetic field experiences a force unless the conductor is parallel to the field. The effect is the basis of the electric motor and of the current balance."
        },
        {
          "type": "def",
          "term": "Magnetic flux density",
          "text": "The force acting per unit current per unit length on a straight conductor placed at right angles to a uniform magnetic field: $B=\\frac{F}{IL}$."
        },
        {
          "type": "def",
          "term": "Motor effect",
          "text": "The production of a force on a current-carrying conductor placed in a magnetic field."
        },
        {
          "type": "formula",
          "tex": "F=BIL\\sin\\theta",
          "label": "Force on a current-carrying conductor",
          "units": "\\mathrm{N}=\\mathrm{T\\,A\\,m}"
        },
        {
          "type": "facts",
          "items": [
            "$\\theta$ is the angle between the conductor and the magnetic field; the force is greatest at $\\theta=90^\\circ$ and zero at $\\theta=0^\\circ$.",
            "The force is perpendicular to both the current direction and the magnetic field.",
            "Fleming's left-hand rule gives the direction: first finger along the field, second finger along the conventional current, thumb along the force.",
            "Reversing either the current or the field reverses the force; reversing both leaves the force unchanged.",
            "The force does not depend on the material of the conductor, only on the current, length, flux density and angle.",
            "For a coil in a field, forces on opposite sides form a couple; a commutator reverses the current every half-turn so that the coil keeps rotating.",
            "A current balance measures flux density by balancing the magnetic force on a wire against the weight of a known mass: $BIL=mg$."
          ]
        },
        {
          "type": "table",
          "head": [
            "Rule",
            "Finger or thumb",
            "Gives"
          ],
          "rows": [
            [
              "Fleming's left-hand rule",
              "first finger",
              "direction of the magnetic field"
            ],
            [
              "Fleming's left-hand rule",
              "second finger",
              "direction of the conventional current"
            ],
            [
              "Fleming's left-hand rule",
              "thumb",
              "direction of the force on the conductor"
            ],
            [
              "Right-hand grip rule",
              "thumb",
              "direction of the conventional current in a straight wire"
            ],
            [
              "Right-hand grip rule",
              "curled fingers",
              "direction of the magnetic field lines around the wire"
            ]
          ]
        },
        {
          "type": "p",
          "text": "When the conductor is parallel to the field, $\\theta=0^\\circ$ and $\\sin\\theta=0$, so the force is zero. The maximum force occurs when the conductor is perpendicular to the field."
        }
      ]
    },
    {
      "id": "t20-3",
      "number": "20.3",
      "title": "Force on a moving charge",
      "blocks": [
        {
          "type": "p",
          "text": "A beam of charged particles is deflected when it enters a magnetic field at an angle to the field lines. The magnetic force acts perpendicular to the velocity, so it bends the path without changing the speed of the particles."
        },
        {
          "type": "def",
          "term": "Velocity selector",
          "text": "A region containing uniform electric and magnetic fields at right angles to each other and to the beam, in which particles pass undeflected only if their speed is $v=\\frac{E}{B}$."
        },
        {
          "type": "def",
          "term": "Hall effect",
          "text": "The development of a transverse potential difference across a current-carrying conductor placed in a magnetic field, caused by the magnetic force on the charge carriers."
        },
        {
          "type": "formula",
          "tex": "F=BQv\\sin\\theta",
          "label": "Force on a moving charge",
          "units": "\\mathrm{N}=\\mathrm{T}\\,\\mathrm{C}\\,\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "r=\\frac{mv}{BQ}",
          "label": "Radius of a circular path in a uniform field",
          "units": "\\mathrm{m}=\\frac{\\mathrm{kg}\\,\\mathrm{m\\,s^{-1}}}{\\mathrm{T}\\,\\mathrm{C}}"
        },
        {
          "type": "formula",
          "tex": "V_H=\\frac{BI}{ntq}",
          "label": "Hall voltage",
          "units": "\\mathrm{V}"
        },
        {
          "type": "facts",
          "items": [
            "The magnetic force is perpendicular to the velocity, so it does no work and the kinetic energy and speed of the charge remain constant.",
            "A charge moving perpendicular to a uniform field follows a circular path because the magnetic force provides the centripetal force: $BQv=\\frac{mv^2}{r}$.",
            "The period of the circular motion is $T=\\frac{2\\pi m}{BQ}$, which is independent of the speed of the particle.",
            "A velocity component parallel to the field is unchanged, so a charge with such a component follows a helical path.",
            "The force on a positive charge follows Fleming's left-hand rule with the current along the velocity; for an electron the force is opposite to that predicted.",
            "Particles pass undeflected through crossed fields when $QvB=QE$, so $v=\\frac{E}{B}$ independently of charge and mass.",
            "The Hall voltage is inversely proportional to the carrier number density $n$, so a semiconductor produces a much larger Hall voltage than a metal.",
            "A Hall probe carries a constant current and is calibrated so that the Hall voltage measures $B$; the reading is greatest when the probe face is perpendicular to the field.",
            "The sign of the charge carriers is given by the polarity of the Hall voltage."
          ]
        },
        {
          "type": "p",
          "text": "In equilibrium the transverse electric force on a carrier balances the magnetic force, $Q\\frac{V_H}{d}=QvB$. Combining this with $I=nAvQ$ for a slice of width $d$ and thickness $t$ gives $V_H=\\frac{BI}{ntq}$."
        }
      ]
    },
    {
      "id": "t20-4",
      "number": "20.4",
      "title": "Magnetic fields due to currents",
      "blocks": [
        {
          "type": "p",
          "text": "A current produces a magnetic field around it. The shape of the field depends on the geometry of the conductor, and the direction of the field follows from the right-hand grip rule."
        },
        {
          "type": "def",
          "term": "Permeability of free space",
          "text": "The constant that relates magnetic flux density to current and geometry in the absence of magnetic material: $\\mu_0=4\\pi\\times10^{-7}\\,\\mathrm{H\\,m^{-1}}$."
        },
        {
          "type": "def",
          "term": "Solenoid",
          "text": "A long coil of wire in which a steady current produces a uniform magnetic field parallel to the axis inside the coil."
        },
        {
          "type": "formula",
          "tex": "B=\\frac{\\mu_0 I}{2\\pi r}",
          "label": "Flux density around a long straight wire",
          "units": "\\mathrm{T}"
        },
        {
          "type": "formula",
          "tex": "B=\\mu_0 nI",
          "label": "Flux density inside a long solenoid",
          "units": "\\mathrm{T},\\quad n=\\frac{N}{L}\\;\\mathrm{in\\ m^{-1}}"
        },
        {
          "type": "formula",
          "tex": "\\frac{F}{L}=\\frac{\\mu_0 I_1 I_2}{2\\pi r}",
          "label": "Force per unit length between two parallel wires",
          "units": "\\mathrm{N\\,m^{-1}}"
        },
        {
          "type": "facts",
          "items": [
            "Around a long straight wire the field lines are concentric circles in a plane perpendicular to the wire.",
            "The flux density $B$ falls as $\\frac{1}{r}$ with perpendicular distance $r$ from the wire.",
            "Inside a long solenoid the field is uniform and parallel to the axis; $n$ is the number of turns per unit length, $n=\\frac{N}{L}$.",
            "Outside a long solenoid the field pattern is similar to that of a bar magnet.",
            "A ferrous core inside a solenoid becomes magnetised and increases the flux density considerably.",
            "Two parallel wires attract when their currents flow in the same direction and repel when the currents are opposite.",
            "The forces on two parallel wires are equal in magnitude and opposite in direction, in agreement with Newton's third law.",
            "An end-on view of a coil carrying anticlockwise current shows a north pole."
          ]
        },
        {
          "type": "p",
          "text": "A flat circular coil produces a field at its centre perpendicular to the plane of the coil. Each element of the coil behaves as a short straight wire, and the fields from all elements combine along the axis."
        },
        {
          "type": "table",
          "head": [
            "Conductor",
            "Field pattern",
            "Flux density"
          ],
          "rows": [
            [
              "Long straight wire",
              "concentric circles around the wire",
              "$B=\\frac{\\mu_0 I}{2\\pi r}$"
            ],
            [
              "Flat circular coil",
              "field directed along the axis at the centre",
              "greatest at the centre"
            ],
            [
              "Long solenoid",
              "uniform field parallel to the axis",
              "$B=\\mu_0 nI$"
            ]
          ]
        }
      ]
    },
    {
      "id": "t20-5",
      "number": "20.5",
      "title": "Electromagnetic induction",
      "blocks": [
        {
          "type": "p",
          "text": "A changing magnetic flux through a circuit induces an e.m.f. in the circuit. The effect is observed when a magnet moves relative to a coil, when a coil rotates in a field, or when the current in a neighbouring coil changes."
        },
        {
          "type": "def",
          "term": "Magnetic flux",
          "text": "The product of the magnetic flux density and the area perpendicular to the field: $\\Phi=BA$; the unit is the weber, $1\\,\\mathrm{Wb}=1\\,\\mathrm{T\\,m^2}$."
        },
        {
          "type": "def",
          "term": "Flux linkage",
          "text": "The product of the number of turns in a coil and the magnetic flux through each turn: $N\\Phi$, measured in webers or weber-turns."
        },
        {
          "type": "formula",
          "tex": "\\Phi=BA",
          "label": "Magnetic flux through an area perpendicular to the field",
          "units": "\\mathrm{Wb}=\\mathrm{T\\,m^2}"
        },
        {
          "type": "formula",
          "tex": "E=-\\frac{\\Delta(N\\Phi)}{\\Delta t}",
          "label": "Faraday's law of electromagnetic induction",
          "units": "\\mathrm{V}"
        },
        {
          "type": "formula",
          "tex": "E=BLv",
          "label": "e.m.f. induced in a straight conductor moving perpendicular to the field",
          "units": "\\mathrm{V}"
        },
        {
          "type": "facts",
          "items": [
            "The flux through a coil whose normal makes an angle $\\theta$ with the field is $\\Phi=BA\\cos\\theta$.",
            "Lenz's law: the induced current flows in a direction that opposes the change in flux producing it; the minus sign in Faraday's law expresses this.",
            "An e.m.f. is induced even when the circuit is open; a current flows only when the circuit is closed.",
            "The induced e.m.f. increases with a stronger field, a larger area, more turns and a faster rate of change of flux.",
            "The induced e.m.f. equals the negative gradient of the flux-linkage against time graph.",
            "A conductor must cut field lines for an e.m.f. to be induced; motion parallel to $B$ produces no e.m.f.",
            "A coil of $N$ turns and area $A$ rotating at angular frequency $\\omega$ in a uniform field has flux linkage $N\\Phi=BAN\\cos\\omega t$ and induced e.m.f. $BAN\\omega\\sin\\omega t$.",
            "Energy is conserved: mechanical work done against the induced magnetic force is converted into electrical energy."
          ]
        },
        {
          "type": "p",
          "text": "Induction experiments use a magnet and a coil connected to a centre-zero meter. The meter deflects only while the flux linkage is changing, and the deflection reverses when the motion or the magnetic pole is reversed."
        }
      ]
    }
  ]
};
