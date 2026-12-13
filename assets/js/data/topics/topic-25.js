window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-25"] = {
  "id": "topic-25",
  "number": 25,
  "title": "Astronomy and cosmology",
  "level": "AL",
  "papers": [
    4,
    5
  ],
  "summary": [
    "Luminosity is the total power radiated by a star, and radiant flux intensity is the power received per unit area: $F=\\frac{L}{4\\pi d^2}$.",
    "A standard candle has a known luminosity, so its distance follows from its measured flux; Cepheid variables and Type Ia supernovae are used as standard candles.",
    "A star is modelled as a black body: Wien's law $\\lambda_{\\max}T=2.9\\times10^{-3}\\,\\mathrm{m\\,K}$ gives the surface temperature, and the Stefan-Boltzmann law $L=4\\pi r^2\\sigma T^4$ gives the radius.",
    "The redshift of a galaxy is $z=\\frac{\\Delta\\lambda}{\\lambda}\\approx\\frac{v}{c}$, and Hubble's law states $v=H_0d$.",
    "The Hubble time $\\frac{1}{H_0}$ is about $1.4\\times10^{10}$ years and estimates the age of the Universe.",
    "The Big Bang model is supported by the recession of galaxies, the cosmic microwave background at about $2.7\\,\\mathrm{K}$ and the abundances of light elements."
  ],
  "subtopics": [
    {
      "id": "t25-1",
      "number": "25.1",
      "title": "Standard candles",
      "blocks": [
        {
          "type": "p",
          "text": "The distance to a star or galaxy can be found by comparing its measured radiant flux intensity with its luminosity. An object whose luminosity is known independently is called a standard candle."
        },
        {
          "type": "def",
          "term": "Luminosity",
          "text": "The total power of radiation emitted by a star in all directions, measured in watts."
        },
        {
          "type": "def",
          "term": "Radiant flux intensity",
          "text": "The power of radiation received per unit area at the observer, measured in $\\mathrm{W\\,m^{-2}}$."
        },
        {
          "type": "def",
          "term": "Standard candle",
          "text": "An astronomical object of known luminosity whose measured radiant flux intensity therefore gives its distance."
        },
        {
          "type": "formula",
          "tex": "F=\\frac{L}{4\\pi d^2}",
          "label": "Inverse square law for radiant flux intensity",
          "units": "\\mathrm{W\\,m^{-2}}"
        },
        {
          "type": "formula",
          "tex": "d=\\sqrt{\\frac{L}{4\\pi F}}",
          "label": "Distance from luminosity and flux intensity",
          "units": "\\mathrm{m}"
        },
        {
          "type": "facts",
          "items": [
            "Luminosity is a property of the source alone, while radiant flux intensity depends on the distance of the observer.",
            "The inverse square law assumes that radiation is emitted isotropically and is not absorbed or scattered between source and observer.",
            "For two objects of the same luminosity, the ratio of flux intensities is the inverse ratio of the squares of their distances.",
            "A standard candle has a known luminosity, so its distance can be found from its measured flux.",
            "Cepheid variable stars pulsate with a period related to their mean luminosity, so the period gives the luminosity.",
            "Type Ia supernovae have a well-defined peak luminosity and are visible at very large distances, so they extend the distance scale.",
            "Distances from standard candles are uncertain because interstellar dust absorbs and scatters light.",
            "The calibration of standard candles relies on nearby objects whose distances are known by other methods.",
            "A parsec is the distance at which $1\\,\\mathrm{AU}$ subtends an angle of one arcsecond: $1\\,\\mathrm{pc}=3.09\\times10^{16}\\,\\mathrm{m}$, and $1\\,\\mathrm{ly}=9.46\\times10^{15}\\,\\mathrm{m}$."
          ]
        },
        {
          "type": "p",
          "text": "For two objects of the same luminosity, the flux ratio is $\\frac{F_1}{F_2}=\\left(\\frac{d_2}{d_1}\\right)^2$. A smaller measured flux therefore corresponds to a larger distance for a standard candle."
        },
        {
          "type": "table",
          "head": [
            "Standard candle",
            "Known property",
            "Typical use"
          ],
          "rows": [
            [
              "Cepheid variable",
              "period-luminosity relation",
              "distances to nearby galaxies"
            ],
            [
              "Type Ia supernova",
              "well-defined peak luminosity",
              "distances to distant galaxies"
            ]
          ]
        }
      ]
    },
    {
      "id": "t25-2",
      "number": "25.2",
      "title": "Stellar radii",
      "blocks": [
        {
          "type": "p",
          "text": "A star radiates approximately as a black body. Its surface temperature follows from the wavelength of peak emission, and its radius follows from its luminosity and temperature."
        },
        {
          "type": "def",
          "term": "Black body",
          "text": "An object that absorbs all incident radiation and emits a continuous spectrum whose shape depends only on its temperature."
        },
        {
          "type": "def",
          "term": "Surface temperature",
          "text": "The temperature of the emitting surface of a star, derived from the wavelength at which its continuous spectrum is most intense."
        },
        {
          "type": "formula",
          "tex": "L=4\\pi r^2\\sigma T^4",
          "label": "Stefan-Boltzmann law for a star",
          "units": "\\mathrm{W}"
        },
        {
          "type": "formula",
          "tex": "\\lambda_{\\max}T=2.9\\times10^{-3}",
          "label": "Wien's displacement law",
          "units": "\\mathrm{m\\,K}"
        },
        {
          "type": "formula",
          "tex": "r=\\sqrt{\\frac{L}{4\\pi\\sigma T^4}}",
          "label": "Stellar radius from luminosity and temperature",
          "units": "\\mathrm{m}"
        },
        {
          "type": "facts",
          "items": [
            "The Stefan-Boltzmann constant is $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W\\,m^{-2}\\,K^{-4}}$.",
            "Wien's displacement constant is $b=2.9\\times10^{-3}\\,\\mathrm{m\\,K}$.",
            "The peak wavelength of a star's spectrum moves to shorter wavelengths as the surface temperature increases.",
            "Hot stars appear bluish and cool stars appear reddish.",
            "A star's surface temperature is found from the wavelength at which its spectrum is most intense.",
            "The luminosity of a star is found from its measured flux and distance, and its radius then follows from $L=4\\pi r^2\\sigma T^4$.",
            "Red giants are large and cool, while white dwarfs are small and hot; both are far from the main sequence on a luminosity-temperature diagram.",
            "The Hertzsprung-Russell diagram plots luminosity against surface temperature, with the main sequence running from hot, bright stars to cool, dim stars."
          ]
        },
        {
          "type": "p",
          "text": "A star is modelled as a black body of surface temperature $T$ and radius $r$. The measured flux and distance give $L$, the spectrum gives $T$, and the radius follows from $r=\\sqrt{\\frac{L}{4\\pi\\sigma T^4}}$."
        },
        {
          "type": "table",
          "head": [
            "Star type",
            "Luminosity",
            "Radius",
            "Surface temperature"
          ],
          "rows": [
            [
              "Main sequence",
              "low to high",
              "low to high",
              "high for blue stars, low for red stars"
            ],
            [
              "Red giant",
              "high",
              "very large",
              "low"
            ],
            [
              "White dwarf",
              "low",
              "very small",
              "high"
            ],
            [
              "Supergiant",
              "very high",
              "very large",
              "low to moderate"
            ]
          ]
        }
      ]
    },
    {
      "id": "t25-3",
      "number": "25.3",
      "title": "Hubble's law and the Big Bang theory",
      "blocks": [
        {
          "type": "p",
          "text": "The light from distant galaxies is shifted towards longer wavelengths. The shift increases with distance, which is interpreted as the expansion of the Universe and as evidence for a hot, dense origin."
        },
        {
          "type": "def",
          "term": "Redshift",
          "text": "The fractional increase in wavelength of radiation from a receding source: $z=\\frac{\\Delta\\lambda}{\\lambda}$."
        },
        {
          "type": "def",
          "term": "Hubble constant",
          "text": "The constant of proportionality $H_0$ between the recession speed of a galaxy and its distance, with a value of about $70\\,\\mathrm{km\\,s^{-1}\\,Mpc^{-1}}$."
        },
        {
          "type": "def",
          "term": "Big Bang theory",
          "text": "The model in which the Universe expanded from a very hot, dense state and has been expanding and cooling ever since."
        },
        {
          "type": "formula",
          "tex": "z=\\frac{\\Delta\\lambda}{\\lambda}\\approx\\frac{v}{c}",
          "label": "Redshift of a receding source",
          "units": "\\text{dimensionless}"
        },
        {
          "type": "formula",
          "tex": "v=H_0d",
          "label": "Hubble's law",
          "units": "\\mathrm{m\\,s^{-1}}"
        },
        {
          "type": "formula",
          "tex": "t\\approx\\frac{1}{H_0}",
          "label": "Hubble time as an estimate of the age of the Universe",
          "units": "\\mathrm{s}"
        },
        {
          "type": "facts",
          "items": [
            "The spectral lines of distant galaxies are shifted towards longer wavelengths, which is interpreted as recession.",
            "The recession speed of a galaxy increases with its distance, which is Hubble's law.",
            "Hubble's law implies that the Universe expands uniformly: every observer sees all distant galaxies moving away.",
            "There is no preferred centre of expansion; the recession is a stretching of space between galaxies.",
            "The Hubble constant is about $70\\,\\mathrm{km\\,s^{-1}\\,Mpc^{-1}}$, equivalent to about $2.3\\times10^{-18}\\,\\mathrm{s^{-1}}$.",
            "$1\\,\\mathrm{pc}=3.09\\times10^{16}\\,\\mathrm{m}$ and $1\\,\\mathrm{Mpc}=3.09\\times10^{22}\\,\\mathrm{m}$.",
            "The Hubble time $\\frac{1}{H_0}$ is about $1.4\\times10^{10}$ years and estimates the age of the Universe.",
            "The cosmic microwave background is radiation from the early Universe, cooled by expansion to about $2.7\\,\\mathrm{K}$.",
            "The abundances of light elements, mainly hydrogen, helium and lithium, agree with predictions of the Big Bang model.",
            "Observations of distant Type Ia supernovae indicate that the expansion is accelerating."
          ]
        },
        {
          "type": "p",
          "text": "The Big Bang model describes the Universe expanding from a hot, dense state. Redshift, the cosmic microwave background and the light-element abundances are the main observational evidence for the model."
        },
        {
          "type": "table",
          "head": [
            "Evidence",
            "Observation",
            "Interpretation"
          ],
          "rows": [
            [
              "Redshift",
              "galaxy lines shifted to longer wavelengths",
              "galaxies recede and space expands"
            ],
            [
              "Cosmic microwave background",
              "uniform microwave radiation at $2.7\\,\\mathrm{K}$",
              "hot early Universe cooled by expansion"
            ],
            [
              "Light-element abundances",
              "about 75% hydrogen and 25% helium by mass",
              "nucleosynthesis in the early Universe"
            ]
          ]
        }
      ]
    }
  ]
};
