window.PR_TOPICS = window.PR_TOPICS || {};
window.PR_TOPICS["topic-11"] = {
  "id": "topic-11",
  "number": 11,
  "title": "Particle physics",
  "level": "AS",
  "papers": [
    1,
    2,
    3
  ],
  "summary": [
    "Alpha-particle scattering showed that the atom has a small, dense, positively charged nucleus containing almost all of its mass.",
    "A nuclide is written $^{A}_{Z}X$, where $Z$ is the proton number and $A$ is the nucleon number; isotopes have the same $Z$ but different $A$.",
    "Alpha, beta and gamma radiation differ in composition, charge, mass, penetration and ionising power; nuclear equations conserve nucleon number and charge.",
    "Alpha particles have discrete energies, while beta particles have a continuous energy spectrum because a neutrino is emitted with them.",
    "Hadrons are composite particles made of quarks and experience the strong force; leptons are fundamental particles that do not.",
    "Quarks have fractional charge: $+\\tfrac{2}{3}e$ for up, charm and top, and $-\\tfrac{1}{3}e$ for down, strange and bottom.",
    "Protons are $uud$ and neutrons are $udd$; beta decay changes one quark flavour, so the nucleon number is unchanged while the proton number changes by one."
  ],
  "subtopics": [
    {
      "id": "t11-1",
      "number": "11.1",
      "title": "Atoms, nuclei and radiation",
      "blocks": [
        {
          "type": "p",
          "text": "An atom consists of a small, dense, positively charged nucleus surrounded by orbital electrons. Almost all of the mass of the atom is concentrated in the nucleus, which contains protons and neutrons, collectively called nucleons, while the electrons occupy the rest of the atomic volume."
        },
        {
          "type": "def",
          "term": "Nuclide",
          "text": "A nuclide is a specific nucleus with a stated proton number $Z$ and nucleon number $A$, written in the form $^{A}_{Z}X$."
        },
        {
          "type": "def",
          "term": "Isotopes",
          "text": "Isotopes are nuclides of the same element that have the same proton number but different nucleon numbers, and therefore different numbers of neutrons."
        },
        {
          "type": "formula",
          "tex": "A = Z + N",
          "label": "Nucleon number, proton number and neutron number",
          "units": "A, Z and N are dimensionless counts"
        },
        {
          "type": "facts",
          "items": [
            "In the alpha-particle scattering experiment most alpha particles pass through a thin metal foil with little or no deflection, a few are deflected through large angles, and a very few are reflected back.",
            "This pattern is evidence that the atom is mostly empty space with a small, dense, positively charged nucleus that repels the alpha particles.",
            "The diameter of a nucleus is of the order of $10^{-15}\\,\\mathrm{m}$, about $10^{-5}$ of the atomic diameter of the order of $10^{-10}\\,\\mathrm{m}$.",
            "Isotopes of an element have the same chemical properties because they have the same electron arrangement, but their nuclear properties and masses differ."
          ]
        },
        {
          "type": "table",
          "head": [
            "Radiation",
            "Composition",
            "Charge",
            "Mass",
            "Penetration",
            "Ionising power"
          ],
          "rows": [
            [
              "Alpha",
              "helium nucleus, 2 protons and 2 neutrons",
              "$+2e$",
              "$4\\,\\mathrm{u}$",
              "a few cm in air; stopped by paper",
              "strongest"
            ],
            [
              "Beta-minus",
              "electron emitted by the nucleus",
              "$-e$",
              "$\\approx \\tfrac{1}{1840}\\,\\mathrm{u}$",
              "a few mm of aluminium",
              "moderate"
            ],
            [
              "Beta-plus",
              "positron emitted by the nucleus",
              "$+e$",
              "$\\approx \\tfrac{1}{1840}\\,\\mathrm{u}$",
              "a few mm of aluminium",
              "moderate"
            ],
            [
              "Gamma",
              "high-energy electromagnetic radiation",
              "0",
              "0",
              "stopped by thick lead or concrete",
              "weakest"
            ]
          ]
        },
        {
          "type": "formula",
          "tex": "^{A}_{Z}X \\rightarrow {}^{A-4}_{Z-2}Y + {}^{4}_{2}\\mathrm{He}",
          "label": "Alpha decay",
          "units": "A and Z are conserved"
        },
        {
          "type": "formula",
          "tex": "^{A}_{Z}X \\rightarrow {}^{A}_{Z+1}Y + {}^{0}_{-1}\\mathrm{e} + \\bar{\\nu}_e \\quad (\\beta^-),\\qquad {}^{A}_{Z}X \\rightarrow {}^{A}_{Z-1}Y + {}^{0}_{+1}\\mathrm{e} + \\nu_e \\quad (\\beta^+)",
          "label": "Beta decay",
          "units": "A and Z are conserved; the antineutrino and neutrino carry the missing energy"
        },
        {
          "type": "p",
          "text": "Penetration and ionising power are related inversely: alpha particles ionise the matter they pass through most strongly and lose their energy most quickly, while gamma radiation ionises weakly and penetrates furthest. The range of a radiation in matter therefore depends on how readily it transfers energy to the atoms it meets."
        },
        {
          "type": "facts",
          "items": [
            "In alpha decay the nucleon number falls by 4 and the proton number falls by 2.",
            "In beta-minus decay the nucleon number is unchanged and the proton number rises by 1; in beta-plus decay the proton number falls by 1.",
            "Nucleon number and electric charge are conserved in every nuclear transformation, and these conservation laws fix the balanced equation.",
            "Gamma emission changes neither the nucleon number nor the proton number; it removes excess energy from an excited nucleus."
          ]
        },
        {
          "type": "facts",
          "items": [
            "Alpha particles from a given nuclide have discrete energies because the energy released is shared in a fixed way between the alpha particle and the recoil nucleus.",
            "Beta particles have a continuous range of energies because the energy released is shared among the beta particle, the recoil nucleus and a neutrino or antineutrino.",
            "The neutrino was introduced to account for the energy and momentum that would otherwise be missing in beta decay; it has almost no mass and no charge.",
            "The unified atomic mass unit is one twelfth of the mass of a carbon-12 atom: $1\\,\\mathrm{u} = 1.66 \\times 10^{-27}\\,\\mathrm{kg}$."
          ]
        }
      ]
    },
    {
      "id": "t11-2",
      "number": "11.2",
      "title": "Fundamental particles",
      "blocks": [
        {
          "type": "def",
          "term": "Hadron",
          "text": "A hadron is a particle that experiences the strong nuclear force; hadrons are composite particles made of quarks."
        },
        {
          "type": "def",
          "term": "Lepton",
          "text": "A lepton is a fundamental particle that does not experience the strong nuclear force; leptons are not made of quarks."
        },
        {
          "type": "p",
          "text": "Particles are classified by the forces they experience. Hadrons are divided into baryons, made of three quarks, and mesons, made of a quark and an antiquark. Leptons include the electron, the muon, the tau particle and their neutrinos; they interact through the weak force and, if charged, through the electromagnetic force."
        },
        {
          "type": "formula",
          "tex": "Q_u = +\\tfrac{2}{3}e,\\qquad Q_d = -\\tfrac{1}{3}e",
          "label": "Charges of the up and down quarks",
          "units": "[Q] = \\mathrm{C},\\; e = 1.6 \\times 10^{-19}\\,\\mathrm{C}"
        },
        {
          "type": "table",
          "head": [
            "Family",
            "Composition",
            "Examples",
            "Experiences the strong force"
          ],
          "rows": [
            [
              "Baryon",
              "three quarks",
              "proton, neutron, lambda",
              "yes"
            ],
            [
              "Meson",
              "one quark and one antiquark",
              "pion, kaon",
              "yes"
            ],
            [
              "Lepton",
              "fundamental, no quarks",
              "electron, muon, neutrino",
              "no"
            ]
          ]
        },
        {
          "type": "facts",
          "items": [
            "There are six flavours of quark: up, down, strange, charm, top and bottom.",
            "The up, charm and top quarks each have charge $+\\tfrac{2}{3}e$; the down, strange and bottom quarks each have charge $-\\tfrac{1}{3}e$.",
            "Every particle has a corresponding antiparticle with the same mass but opposite charge and opposite quantum numbers.",
            "The positron is the antiparticle of the electron; the antiproton is the antiparticle of the proton; the antineutrino is the antiparticle of the neutrino.",
            "Baryon number is conserved in all interactions: a baryon has baryon number $+1$, an antibaryon $-1$, and a meson or lepton $0$.",
            "Lepton number is conserved: the electron and the electron neutrino each have lepton number $+1$, while their antiparticles have $-1$."
          ]
        },
        {
          "type": "p",
          "text": "Interactions between particles are described by the exchange of force carriers: photons for the electromagnetic force, gluons for the strong force, and the $W$ and $Z$ bosons for the weak force. Charge, energy, momentum, baryon number and lepton number are conserved in every interaction, so the charges and particle numbers on both sides of an interaction equation must balance."
        },
        {
          "type": "def",
          "term": "Quark",
          "text": "A quark is a fundamental particle with fractional electric charge that combines with other quarks or antiquarks to form hadrons."
        },
        {
          "type": "def",
          "term": "Antiquark",
          "text": "An antiquark has the same mass as its corresponding quark but opposite electric charge and opposite baryon number."
        },
        {
          "type": "table",
          "head": [
            "Flavour",
            "Symbol",
            "Charge",
            "Baryon number"
          ],
          "rows": [
            [
              "up",
              "$u$",
              "$+\\tfrac{2}{3}e$",
              "$+\\tfrac{1}{3}$"
            ],
            [
              "down",
              "$d$",
              "$-\\tfrac{1}{3}e$",
              "$+\\tfrac{1}{3}$"
            ],
            [
              "strange",
              "$s$",
              "$-\\tfrac{1}{3}e$",
              "$+\\tfrac{1}{3}$"
            ],
            [
              "charm",
              "$c$",
              "$+\\tfrac{2}{3}e$",
              "$+\\tfrac{1}{3}$"
            ],
            [
              "top",
              "$t$",
              "$+\\tfrac{2}{3}e$",
              "$+\\tfrac{1}{3}$"
            ],
            [
              "bottom",
              "$b$",
              "$-\\tfrac{1}{3}e$",
              "$+\\tfrac{1}{3}$"
            ]
          ]
        },
        {
          "type": "formula",
          "tex": "\\mathrm{p} = uud\\;(Q = +e),\\qquad \\mathrm{n} = udd\\;(Q = 0)",
          "label": "Quark composition of the proton and the neutron",
          "units": "charges in units of e = 1.6 \\times 10^{-19}\\,\\mathrm{C}"
        },
        {
          "type": "formula",
          "tex": "d \\rightarrow u + \\mathrm{e}^- + \\bar{\\nu}_e,\\qquad u \\rightarrow d + \\mathrm{e}^+ + \\nu_e",
          "label": "Quark changes in beta decay",
          "units": "charge and baryon number are conserved"
        },
        {
          "type": "facts",
          "items": [
            "The charge of a proton is $+\\tfrac{2}{3}e + \\tfrac{2}{3}e - \\tfrac{1}{3}e = +e$, and the charge of a neutron is $+\\tfrac{2}{3}e - \\tfrac{1}{3}e - \\tfrac{1}{3}e = 0$.",
            "In beta-minus decay a neutron becomes a proton, so a down quark changes into an up quark with the emission of an electron and an antineutrino.",
            "In beta-plus decay a proton becomes a neutron, so an up quark changes into a down quark with the emission of a positron and a neutrino.",
            "The baryon number of the three quarks is $3 \\times \\tfrac{1}{3} = 1$ before and after beta decay, so the baryon number of the nucleon is unchanged.",
            "A meson contains one quark and one antiquark, so its baryon number is $\\tfrac{1}{3} - \\tfrac{1}{3} = 0$; for example, a pion may be $u\\bar{d}$.",
            "An antiproton is composed of $\\bar{u}\\bar{u}\\bar{d}$, whose total charge is $-2 - 2 + 1$ in units of $\\tfrac{1}{3}e$, giving $-e$."
          ]
        },
        {
          "type": "p",
          "text": "Evidence for quarks comes from deep inelastic scattering, in which high-energy electrons or muons scattered from nucleons reveal three point-like scattering centres inside each nucleon. Quarks are never observed in isolation: they are confined within hadrons, and any attempt to separate them produces new hadrons instead."
        }
      ]
    }
  ]
};
