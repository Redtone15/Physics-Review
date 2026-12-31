window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-17"] = {
  "id": "topic-17",
  "number": 17,
  "title": "Oscillations",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Simple harmonic motion is motion in which the acceleration is directly proportional to the displacement from a fixed equilibrium position and directed towards it: $a=-\\omega^2 x$.",
    "The defining equation gives $x=x_0\\cos\\omega t$, $v=\\pm\\omega\\sqrt{x_0^2-x^2}$ and $a=-\\omega^2x$, with $\\omega=2\\pi f=\\frac{2\\pi}{T}$ and a period independent of amplitude.",
    "For a simple pendulum of length $l$, $T=2\\pi\\sqrt{\\frac{l}{g}}$, valid for small angular displacements; for a mass $m$ on a spring of stiffness $k$, $T=2\\pi\\sqrt{\\frac{m}{k}}$.",
    "In SHM the kinetic energy is maximum at the equilibrium position and zero at the extremes, while the potential energy is zero at the centre and maximum at the extremes; the total energy $\\frac{1}{2}m\\omega^2x_0^2$ is constant when there is no damping.",
    "Damping is the loss of energy from an oscillating system to its surroundings; light damping gives an amplitude that decays exponentially, heavy damping prevents oscillation, and critical damping returns the system to equilibrium in the shortest time without overshoot.",
    "A forced oscillation is driven by an external periodic force at the driving frequency; resonance occurs when that frequency equals the natural frequency, giving maximum amplitude.",
    "Increased damping lowers and broadens the resonance peak, so a lightly damped system responds strongly but over a narrow range of driving frequencies."
  ],
  "subtopics": [
    {
      "id": "t17-1",
      "number": "17.1",
      "title": "Simple harmonic oscillations",
      "blocks": [
        {
          "type": "def",
          "term": "Simple harmonic motion",
          "text": "The motion of a particle whose acceleration is directly proportional to its displacement from a fixed equilibrium position and is always directed towards that position, so that the acceleration is always opposite in direction to the displacement."
        },
        {
          "type": "def",
          "term": "Angular frequency",
          "text": "The quantity $\\omega$ defined by $\\omega=2\\pi f=\\frac{2\\pi}{T}$, equal to the angular displacement swept per unit time by a point moving uniformly round the corresponding circle, measured in $\\mathrm{rad\\,s^{-1}}$."
        },
        {
          "type": "formula",
          "tex": "a = -\\omega^2 x",
          "label": "Defining equation of simple harmonic motion",
          "units": "[a]=\\mathrm{m\\,s^{-2}},\\quad [x]=\\mathrm{m},\\quad [\\omega]=\\mathrm{rad\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "x = x_0\\cos\\omega t, \\qquad v = \\pm\\,\\omega\\sqrt{x_0^2-x^2}",
          "label": "Displacement and velocity in SHM",
          "units": "[x]=\\mathrm{m},\\quad [v]=\\mathrm{m\\,s^{-1}},\\quad [\\omega]=\\mathrm{rad\\,s^{-1}}"
        },
        {
          "type": "p",
          "text": "The displacement is written $x=x_0\\cos\\omega t$ when timing starts at the positive extreme, and $x=x_0\\sin\\omega t$ when timing starts at the equilibrium position. Differentiating the displacement gives $v=\\frac{\\mathrm{d}x}{\\mathrm{d}t}=-\\omega x_0\\sin\\omega t$, and differentiating again gives $a=\\frac{\\mathrm{d}v}{\\mathrm{d}t}=-\\omega^2x$, which is the defining equation."
        },
        {
          "type": "facts",
          "items": [
            "Amplitude $x_0$ is the maximum displacement from the equilibrium position, measured in metres.",
            "The velocity is greatest at the equilibrium position, $v_{\\text{max}}=\\omega x_0$, and is zero at both extremes.",
            "The acceleration is greatest at the extremes, $a_{\\text{max}}=\\omega^2x_0$, and is zero at the equilibrium position.",
            "The period is independent of amplitude, so every complete oscillation of a given simple harmonic system takes the same time whatever the size of the oscillation."
          ]
        },
        {
          "type": "facts",
          "items": [
            "SHM is the projection onto a diameter of a particle moving with constant angular speed $\\omega$ round a circle of radius equal to the amplitude.",
            "The graph of $a$ against $x$ is a straight line through the origin with gradient $-\\omega^2$, which is the graphical test for SHM.",
            "The graph of $x$ against $t$ is sinusoidal and the graph of $v$ against $x$ is an ellipse.",
            "The phase difference between displacement and velocity is $\\frac{\\pi}{2}$, and between displacement and acceleration is $\\pi$."
          ]
        },
        {
          "type": "formula",
          "tex": "T = 2\\pi\\sqrt{\\frac{l}{g}}, \\qquad T = 2\\pi\\sqrt{\\frac{m}{k}}",
          "label": "Periods of a simple pendulum and a mass on a spring",
          "units": "[l]=\\mathrm{m},\\quad [g]=\\mathrm{m\\,s^{-2}},\\quad [m]=\\mathrm{kg},\\quad [k]=\\mathrm{N\\,m^{-1}},\\quad [T]=\\mathrm{s}"
        },
        {
          "type": "facts",
          "items": [
            "The pendulum formula applies only to small angular displacements, with a light string much longer than the amplitude of the swing, so that the motion is only approximately simple harmonic.",
            "For the mass-spring system the restoring force is $F=-kx$ from Hooke's law, so $a=-\\frac{k}{m}x$ and $\\omega^2=\\frac{k}{m}$; the period is independent of amplitude and of the orientation of the spring.",
            "For small displacements of a simple pendulum the restoring force is the component of the weight along the arc, $F\\approx-\\frac{mg}{l}x$, which gives $\\omega^2=\\frac{g}{l}$.",
            "A floating cylinder displaced vertically and a liquid in a U-tube execute approximate SHM near equilibrium because the restoring force is proportional to the displacement there."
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
              "x",
              "Displacement from equilibrium",
              "$\\mathrm{m}$"
            ],
            [
              "$x_0$",
              "Amplitude",
              "$\\mathrm{m}$"
            ],
            [
              "v",
              "Velocity",
              "$\\mathrm{m\\,s^{-1}}$"
            ],
            [
              "a",
              "Acceleration",
              "$\\mathrm{m\\,s^{-2}}$"
            ],
            [
              "$\\omega$",
              "Angular frequency",
              "$\\mathrm{rad\\,s^{-1}}$"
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
            ]
          ]
        }
      ]
    },
    {
      "id": "t17-2",
      "number": "17.2",
      "title": "Energy in simple harmonic motion",
      "blocks": [
        {
          "type": "def",
          "term": "Total energy in SHM",
          "text": "The sum of the kinetic and potential energies of an oscillating system, $E=\\frac{1}{2}m\\omega^2x_0^2$, which stays constant when the oscillator is undamped and the potential energy is taken as zero at the equilibrium position."
        },
        {
          "type": "formula",
          "tex": "E_k = \\tfrac{1}{2}m\\omega^2\\left(x_0^2-x^2\\right)",
          "label": "Kinetic energy in SHM",
          "units": "[E_k]=\\mathrm{J},\\quad [m]=\\mathrm{kg},\\quad [\\omega]=\\mathrm{rad\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "E_p = \\tfrac{1}{2}m\\omega^2x^2, \\qquad E = \\tfrac{1}{2}m\\omega^2x_0^2",
          "label": "Potential energy and total energy in SHM",
          "units": "[E_p]=[E]=\\mathrm{J}"
        },
        {
          "type": "p",
          "text": "At displacement $x$ the kinetic energy is $\\frac{1}{2}mv^2$ with $v^2=\\omega^2\\left(x_0^2-x^2\\right)$. The potential energy is the remainder of the constant total energy, $E_p=\\frac{1}{2}m\\omega^2x^2$, so the kinetic and potential energies interchange continuously while their sum stays constant."
        },
        {
          "type": "facts",
          "items": [
            "At the equilibrium position the potential energy is zero and the kinetic energy is maximum, $\\frac{1}{2}m\\omega^2x_0^2$.",
            "At the extremes the kinetic energy is zero and the potential energy is maximum, $\\frac{1}{2}m\\omega^2x_0^2$.",
            "The kinetic and potential energies each change twice in every period, because they return to the same value every half period.",
            "The total energy is proportional to the square of the amplitude and to the square of the frequency.",
            "The mean kinetic energy and the mean potential energy over a whole cycle are each $\\frac{1}{4}m\\omega^2x_0^2$, so each is half the total energy."
          ]
        },
        {
          "type": "table",
          "head": [
            "Displacement",
            "$E_k$",
            "$E_p$",
            "$E$"
          ],
          "rows": [
            [
              "$x=0$",
              "maximum",
              "$0$",
              "constant"
            ],
            [
              "$0<x<x_0$",
              "decreasing",
              "increasing",
              "constant"
            ],
            [
              "$x=x_0$",
              "$0$",
              "maximum",
              "constant"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "For a pendulum the potential energy may be written $mgh$ with $h$ measured from the lowest point, and for a spring $\\frac{1}{2}kx^2$; both reduce to the general form for small oscillations.",
            "An amplitude that decreases with time shows that energy is being dissipated by damping, because the total energy is proportional to the square of the amplitude.",
            "The graphs of $E_k$ and $E_p$ against displacement are parabolas; against time they are curves of period $\\frac{T}{2}$."
          ]
        }
      ]
    },
    {
      "id": "t17-3",
      "number": "17.3",
      "title": "Damped and forced oscillations, resonance",
      "blocks": [
        {
          "type": "def",
          "term": "Damping",
          "text": "The loss of energy from an oscillating system to its surroundings, usually by friction or viscous drag, which causes the amplitude of the oscillations to decrease with time."
        },
        {
          "type": "def",
          "term": "Resonance",
          "text": "The condition in which an oscillating system is driven at a frequency equal to its natural frequency, so that energy is transferred to it most effectively and it oscillates with maximum amplitude."
        },
        {
          "type": "formula",
          "tex": "x = x_0\\,e^{-\\frac{bt}{2m}}\\cos\\omega' t",
          "label": "Displacement of a lightly damped oscillator",
          "units": "[b]=\\mathrm{N\\,s\\,m^{-1}},\\quad [m]=\\mathrm{kg},\\quad [x]=\\mathrm{m}"
        },
        {
          "type": "p",
          "text": "A damping force proportional to velocity, $F=-bv$, removes energy from the oscillator. For light damping the amplitude decays exponentially with time while the period remains close to its undamped value; the angular frequency is slightly reduced, $\\omega'=\\sqrt{\\omega^2-\\left(\\frac{b}{2m}\\right)^2}$."
        },
        {
          "type": "facts",
          "items": [
            "Critical damping is the minimum damping that returns a displaced system to equilibrium in the shortest possible time without overshooting the equilibrium position.",
            "Light damping: the system oscillates with an exponentially decaying amplitude, over many cycles before it comes to rest.",
            "Heavy damping: the amplitude decays so rapidly that the system returns slowly to equilibrium without oscillating through it.",
            "A forced oscillation is driven by an external periodic force; its steady amplitude is reached when the energy supplied by the driver per cycle equals the energy dissipated by damping.",
            "The natural frequency is the frequency at which the system oscillates when displaced and then left to oscillate freely with negligible damping."
          ]
        },
        {
          "type": "table",
          "head": [
            "Degree of damping",
            "Amplitude behaviour",
            "Return to equilibrium"
          ],
          "rows": [
            [
              "Light",
              "decays exponentially, many oscillations",
              "slow, with overshoot"
            ],
            [
              "Heavy",
              "decays rapidly, no oscillation",
              "slow, no overshoot"
            ],
            [
              "Critical",
              "no oscillation",
              "fastest possible, no overshoot"
            ]
          ]
        },
        {
          "type": "p",
          "text": "After a driving force is first applied, the motion is a superposition of a transient oscillation at the natural frequency and a steady oscillation at the driving frequency. The transient dies away because of damping, leaving a steady oscillation at the driving frequency whose amplitude is set by the balance between the energy supplied by the driver and the energy dissipated by damping."
        },
        {
          "type": "formula",
          "tex": "f_{\\text{driving}} = f_0 \\quad \\Rightarrow \\quad \\text{amplitude is maximum}",
          "label": "Condition for resonance",
          "units": "[f]=\\mathrm{Hz},\\quad [f_0]=\\mathrm{Hz}"
        },
        {
          "type": "facts",
          "items": [
            "At frequencies well below the natural frequency the system oscillates nearly in phase with the driving force, with a small amplitude.",
            "At resonance the amplitude is maximum and the displacement lags the driving force by $\\frac{\\pi}{2}$.",
            "At frequencies well above the natural frequency the amplitude is again small and the displacement is approximately in antiphase with the driving force.",
            "The resonance peak becomes lower and broader as damping is increased; reducing damping increases the maximum amplitude and sharpens the peak.",
            "An undamped system driven exactly at its natural frequency would have an amplitude that increases without limit, because energy is supplied faster than it can be dissipated."
          ]
        },
        {
          "type": "table",
          "head": [
            "Driving frequency",
            "Amplitude",
            "Phase of displacement relative to driving force"
          ],
          "rows": [
            [
              "$f \\ll f_0$",
              "small",
              "approximately $0$"
            ],
            [
              "$f = f_0$",
              "maximum",
              "$-\\frac{\\pi}{2}$"
            ],
            [
              "$f \\gg f_0$",
              "small",
              "approximately $-\\pi$"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "A car suspension is slightly under-damped, so that it returns quickly to its equilibrium height after a bump with only a few oscillations.",
            "A moving-coil meter is critically damped so that its pointer settles on a reading without oscillating about it.",
            "Resonance is useful in tuning circuits, where a circuit responds strongly to a signal at its resonant frequency and weakly to other frequencies.",
            "Microwave cooking uses radiation at a frequency matching a natural frequency of vibration of water molecules, so energy is absorbed efficiently.",
            "Sound from a musical instrument is reinforced at the natural frequencies of the air column or string, which determines the quality of the note.",
            "Resonance can be destructive: the wind-driven oscillations of the Tacoma Narrows suspension bridge grew until the structure failed in 1940, and marching in step can excite the resonant frequency of a bridge."
          ]
        }
      ]
    }
  ]
};
