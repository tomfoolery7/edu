import { ModuleLearn, SubjectLearn } from '../learnTypes';

export const PHYSICS_LEARN_MODULES: ModuleLearn[] = [
  {
    moduleId: 'ph-kinematics',
    code: 'MOD 1',
    title: 'Kinematics',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 1–2)',
    overview:
      'Teaches how to describe and predict motion in 1D and 2D without worrying about forces yet—covering scalars vs vectors, reading motion graphs, SUVAT equations for constant acceleration, vector resolution, and relative velocity.',
    startHere:
      'If you walk 100 m north and then 100 m south back to your front door, your Fitbit says 200 m (distance), yet you ended up right where you started (displacement = 0 m). Kinematics starts by separating "how much ground you covered" from "where you ended up and which way you are headed".',
    examFocus: [
      'Separate scalars (distance, speed — size only) from vectors (displacement, velocity, acceleration — size AND direction).',
      'Read motion graphs: gradient of $s$–$t$ = velocity; gradient of $v$–$t$ = acceleration; area under $v$–$t$ = displacement; area under $a$–$t$ = change in velocity.',
      'Only use SUVAT equations ($v=u+at$, $s=ut+\\frac{1}{2}at^2$, $v^2=u^2+2as$) when acceleration $a$ is constant.',
      'Solve 2D vector and relative velocity problems by splitting into perpendicular $x$ (horizontal) and $y$ (vertical) components.',
    ],
    sections: [
      {
        id: 'ph-kin-1d',
        title: 'Motion in a straight line: scalars, vectors, graphs & SUVAT',
        syllabusTag: 'MOD 1 · Motion in a straight line',
        summary:
          'Every 1D motion problem links five variables: displacement ($s$), initial velocity ($u$), final velocity ($v$), constant acceleration ($a$), and time ($t$).',
        points: [
          {
            heading: 'Scalars vs Vectors & reading motion graphs',
            explanation:
              'Pick one direction (say, right or up) as $+$, and the opposite direction automatically becomes $-$. That single sign tells you direction in 1D!',
            bullets: [
              'Average velocity $= \\frac{\\Delta s}{\\Delta t}$ depends only on start-to-finish displacement; instantaneous velocity is the slope of the $s$–$t$ curve at one moment.',
              'On a $v$–$t$ graph, the area between the line and the time axis equals displacement (area below the $t$-axis means moving backwards).',
            ],
            workedExample: {
              title: 'Using SUVAT cleanly',
              problem: 'A car accelerates steadily from $10\\text{ m s}^{-1}$ to $26\\text{ m s}^{-1}$ in $4.0\\text{ s}$. How far does it travel?',
              steps: [
                'List what you know: $u = 10$, $v = 26$, $t = 4.0$, want $s$.',
                'Find acceleration: $a = \\frac{v - u}{t} = \\frac{26 - 10}{4.0} = 4.0\\text{ m s}^{-2}$.',
                'Plug into $s = ut + \\frac{1}{2}at^2 = (10)(4) + \\frac{1}{2}(4)(4^2) = 40 + 32$.',
              ],
              answer: '$s = 72\\text{ m}$',
            },
          },
        ],
        formulas: [
          '$v = u + at \\qquad s = ut + \\frac{1}{2}at^2 \\qquad v^2 = u^2 + 2as$',
        ],
      },
      {
        id: 'ph-kin-2d',
        title: 'Motion on a plane: splitting vectors & relative velocity',
        syllabusTag: 'MOD 1 · Motion on a plane',
        summary:
          'Diagonal vectors look messy until you project them onto flat $x$ and $y$ axes—East/West never interferes with North/South.',
        points: [
          {
            heading: 'Components ($A_x, A_y$) & relative motion ($\\vec{v}_A - \\vec{v}_B$)',
            explanation:
              'Split any vector $A$ at angle $\\theta$ to the horizontal into $A_x = A\\cos\\theta$ and $A_y = A\\sin\\theta$. Add all $x$ pieces together, add all $y$ pieces together, then recombine with Pythagoras. To find velocity of $A$ relative to $B$, subtract: $\\vec{v}_{A\\text{ rel }B} = \\vec{v}_A - \\vec{v}_B$.',
            commonMistake: {
              misconception: 'Thinking an object turning a corner at a steady $60\\text{ km/h}$ has zero acceleration.',
              correction:
                'Acceleration is ANY change in velocity vector ($\\Delta\\vec{v} = \\vec{v}_f - \\vec{v}_i$). Changing direction changes velocity, so turning always involves acceleration!',
            },
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-dynamics',
    code: 'MOD 2',
    title: 'Dynamics',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 1–2)',
    overview:
      'Explains WHY motion changes: contact and field forces, Newton’s three laws, friction and inclined planes, work, mechanical energy, power, and momentum conservation in collisions.',
    startHere:
      'Kinematics described how things move; Dynamics asks what makes them start, stop, or turn. The answer is a push or pull (a force)—and when multiple forces tug on an object, only the leftover unbalanced "net force" causes acceleration.',
    examFocus: [
      'Newton’s 3rd Law pairs ($\\vec{F}_{AB} = -\\vec{F}_{BA}$) ALWAYS act on two DIFFERENT bodies (e.g. Earth pulls book down; book pulls Earth up).',
      'On an inclined plane at angle $\\theta$, resolve gravity $mg$ into $mg\\sin\\theta$ pulling down the ramp and $mg\\cos\\theta$ pressing into the ramp.',
      'Momentum ($p = mv$) is conserved in ALL isolated collisions; kinetic energy is conserved ONLY in elastic collisions.',
      'Distinguish Work ($W = Fs\\cos\\theta$), Power ($P = \\frac{\\Delta E}{\\Delta t} = Fv\\cos\\theta$), and Impulse ($\\Delta p = F_{\\text{net}}\\Delta t$).',
    ],
    sections: [
      {
        id: 'ph-dyn-newton-energy',
        title: 'Forces, Newton’s laws, work, energy & momentum',
        syllabusTag: 'MOD 2 · Forces, energy & collisions',
        summary:
          'Whether analysing a car braking, a crate sliding down a ramp, or two ice skaters pushing apart, free-body diagrams and conservation laws give clean answers.',
        points: [
          {
            heading: 'Newton’s 3 Laws & inclined planes in plain English',
            explanation:
              '1st Law (inertia): if net force is zero, velocity stays constant (resting OR cruising steadily). 2nd Law: $\\vec{F}_{\\text{net}} = m\\vec{a}$—bigger mass resists acceleration, bigger net force increases it. 3rd Law: forces come in equal-and-opposite twins acting on opposite objects. Friction opposes sliding via $f = \\mu F_N$.',
            commonMistake: {
              misconception: 'Saying Gravity pulling a book down and the Table pushing the book up are a Newton’s 3rd Law pair.',
              correction:
                'Both act on the SAME book! The 3rd Law reaction to the table pushing the book up is the book pushing the TABLE down.',
            },
          },
          {
            heading: 'Work, mechanical energy & collisions',
            explanation:
              'Work transfers energy by pushing something through a distance ($W = Fs\\cos\\theta$). Raising a mass stores gravitational potential energy ($\\Delta U = mg\\Delta h$); moving stores kinetic energy ($K = \\frac{1}{2}mv^2$). In crashes, air bags stretch out collision time $\\Delta t$ so the same impulse $\\Delta p = F\\Delta t$ needs much smaller peak force $F$!',
          },
        ],
        formulas: [
          '$\\vec{F}_{\\text{net}} = m\\vec{a}, \\quad f = \\mu F_N, \\quad W = Fs\\cos\\theta, \\quad \\Delta U = mg\\Delta h, \\quad P = \\frac{\\Delta E}{\\Delta t} = Fv\\cos\\theta$',
          '$\\sum m\\vec{v}_{\\text{before}} = \\sum m\\vec{v}_{\\text{after}}, \\qquad \\Delta\\vec{p} = \\vec{F}_{\\text{net}}\\Delta t$',
        ],
      },
    ],
  },
  {
    moduleId: 'ph-waves',
    code: 'MOD 3',
    title: 'Waves and Thermodynamics',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 3–4)',
    overview:
      'Explains how waves carry energy without carrying matter—covering transverse vs longitudinal waves, superposition, standing waves, sound & Doppler effect, refraction/Snell’s Law & inverse-square intensity of light, and heat transfer ($Q = mc\\Delta T$, latent heat, conductivity).',
    startHere:
      'Drop a pebble in a pond: ripples race outward to the edge, yet a floating cork just bobs up and down in place. That is the core idea of every wave—energy travels from A to B while the medium only vibrates locally.',
    examFocus: [
      'Wave equation $v = f\\lambda$ and $f = 1/T$: when a wave enters a new medium (like light entering glass), frequency $f$ stays constant while speed $v$ and wavelength $\\lambda$ change.',
      'Use Snell’s Law $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ (angles measured from the NORMAL line!) and check critical angle $\\sin\\theta_c = n_2/n_1$ for total internal reflection.',
      'Understand temperature as average particle kinetic energy, and distinguish specific heat ($Q = mc\\Delta T$ changing temperature) from latent heat ($Q = mL$ changing state at constant temperature).',
    ],
    sections: [
      {
        id: 'ph-waves-sound-light',
        title: 'Waves, sound, standing waves & optics (Snell’s Law)',
        syllabusTag: 'MOD 3 · Waves, sound & ray model of light',
        summary:
          'From guitar strings and ambulance sirens (Doppler shift) to fibre-optic cables bending light via total internal reflection, a few core wave rules explain it all.',
        points: [
          {
            heading: 'Wave types, superposition, beats & Doppler effect',
            explanation:
              'In transverse waves (ripples, light), vibrations are perpendicular to travel; in longitudinal waves (sound), particles compress and stretch along the travel direction. When two waves meet, their displacements simply add (superposition)—creating standing waves on strings/pipes, beats ($f_{\\text{beat}} = |f_2 - f_1|$), and resonance when driving frequency matches natural frequency.',
          },
          {
            heading: 'Refraction, Total Internal Reflection & Thermodynamics',
            explanation:
              'Light slows down in optically denser media ($n = c/v$), bending toward the normal. Going from high-$n$ glass into low-$n$ air above the critical angle reflects 100% inside (fibre optics!). Meanwhile, heat flows from hot to cold via conduction ($\\frac{Q}{t} = \\frac{kA\\Delta T}{d}$), convection, and radiation until reaching thermal equilibrium.',
          },
        ],
        formulas: [
          '$v = f\\lambda, \\quad f = \\frac{1}{T}, \\quad f_{\\text{beat}} = |f_2 - f_1|, \\quad n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\quad \\sin\\theta_c = \\frac{n_2}{n_1}$',
          '$I_1 r_1^2 = I_2 r_2^2, \\qquad Q = mc\\Delta T, \\qquad \\frac{Q}{t} = \\frac{kA\\Delta T}{d}$',
        ],
        widget: 'snell-optics',
      },
    ],
  },
  {
    moduleId: 'ph-elec',
    code: 'MOD 4',
    title: 'Electricity and Magnetism',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 3–4)',
    overview:
      'Introduces electric charge and fields, voltage as energy per unit charge, electric current and Ohm’s Law, solving series vs parallel circuits using Kirchhoff’s laws, and magnetic fields created by magnets, wires, and solenoids.',
    startHere:
      'Think of an electric circuit like water pumped uphill to a water slide: voltage ($V$) is the height push giving each coulomb of charge energy, current ($I$) is how many coulombs rush past per second, and resistance ($R$) is a narrow pipe squeezing the flow.',
    examFocus: [
      'Draw electric field lines pointing from $+$ to $-$ (direction a positive test charge would feel force $\\vec{F} = q\\vec{E}$); between parallel plates $E = V/d$.',
      'Series circuits share the SAME current ($I$) and split voltage; parallel branches share the SAME voltage ($V$) and split current.',
      'Apply Kirchhoff’s conservation laws (charge $\\Sigma I = 0$ at junctions; energy $\\Sigma V = 0$ around loops) and power $P = VI = I^2R = V^2/R$.',
      'Use right-hand grip rule for magnetic fields around straight wires ($B = \\frac{\\mu_0 I}{2\\pi r}$) and solenoids ($B = \\frac{\\mu_0 NI}{L}$).',
    ],
    sections: [
      {
        id: 'ph-elec-circuits-mag',
        title: 'Electric fields, circuits & magnetic fields',
        syllabusTag: 'MOD 4 · Electrostatics, circuits & magnetism',
        summary:
          'Moving electric charges don’t just light bulbs—every electric current wraps itself in a magnetic field.',
        points: [
          {
            heading: 'Solving series vs parallel circuits cleanly',
            explanation:
              'Total resistance in series simply adds ($R_1 + R_2 + \\dots$), increasing opposition. Adding another parallel branch opens a brand-new highway for current, so total parallel resistance DROPS ($\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$) and total current from the battery goes UP.',
            workedExample: {
              title: 'Parallel vs Series resistors',
              problem: 'Two $6\\,\\Omega$ resistors are connected in parallel across a $12\\text{ V}$ battery. Find total resistance and total current.',
              steps: [
                'Use parallel formula: $\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6} = \\frac{1}{3}$, so $R_p = 3\\,\\Omega$ (less than either resistor!).',
                'Apply Ohm’s Law: $I = \\frac{V}{R_p} = \\frac{12}{3} = 4\\text{ A}$.',
              ],
              answer: '$R_{\\text{total}} = 3\\,\\Omega$ and $I_{\\text{total}} = 4\\text{ A}$ ($2\\text{ A}$ in each branch).',
            },
          },
        ],
        formulas: [
          '$\\vec{F} = q\\vec{E}, \\quad E = \\frac{V}{d}, \\quad F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}, \\quad V = \\frac{\\Delta U}{q}$',
          '$I = \\frac{q}{t}, \\quad V = IR, \\quad P = VI, \\quad B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r}, \\quad B_{\\text{solenoid}} = \\frac{\\mu_0 NI}{L}$',
        ],
      },
    ],
  },
  {
    moduleId: 'ph-adv-mech',
    code: 'MOD 5',
    title: 'Advanced Mechanics',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 5–6)',
    overview:
      'Applies 2D kinematics and Newton’s laws to curved paths: projectile motion, uniform circular motion and torque, and planetary/satellite orbits governed by Universal Gravitation, Kepler’s Laws, and gravitational potential energy.',
    startHere:
      'Throw a ball sideways and it arcs to the floor; throw it fast enough from a high mountain and the Earth curves away beneath it at the exact rate it falls—that’s an orbit! Everything in Module 5 comes from resolving horizontal and vertical motion or pulling inward toward a circle’s centre.',
    examFocus: [
      'In projectile motion, horizontal velocity $v_x = u\\cos\\theta$ is CONSTANT ($a_x = 0$), while vertical motion accelerates downward at $g = 9.8\\text{ m s}^{-2}$ ($v_y = 0$ at max height).',
      'Centripetal force ($F_c = \\frac{mv^2}{r}$) is NOT a brand-new force—it is the inward NET force supplied by tension, friction, gravity, or normal banking component.',
      'Equate gravitational force to centripetal force ($\\frac{GMm}{r^2} = \\frac{mv^2}{r}$) to derive orbital speed $v = \\sqrt{\\frac{GM}{r}}$ and Kepler’s Third Law $\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}$.',
      'Understand why gravitational potential energy $U = -\\frac{GMm}{r}$ is negative (zero at $\\infty$; energy must be added to escape!).',
    ],
    sections: [
      {
        id: 'ph-am-proj-circ-grav',
        title: 'Projectiles, circular motion, torque & orbits',
        syllabusTag: 'MOD 5 · Projectiles, circular motion & gravity',
        summary:
          'Splitting projectiles into independent $x$ and $y$ tables and remembering that orbits are simply perpetual free-fall unlocks every calculation.',
        points: [
          {
            heading: 'Why $U = -\\frac{GMm}{r}$ is negative & total orbital energy',
            explanation:
              'Physicists define $U = 0$ infinitely far away from a planet where gravity fades to zero. Since gravity pulls inward, an orbiting satellite sits inside an "energy well", so $U = -\\frac{GMm}{r}$ is negative; adding kinetic energy $K = +\\frac{GMm}{2r}$ gives total bound orbital energy $E = U + K = -\\frac{GMm}{2r}$. Reaching $E = 0$ gives escape velocity $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}$.',
            commonMistake: {
              misconception: 'Thinking "centrifugal force" flings a car outward on a roundabout.',
              correction:
                'Nothing pushes outward! Your body tries to keep going straight (inertia), while inward tyre friction supplies the centripetal force curving you into the turn.',
            },
          },
        ],
        formulas: [
          '$a_c = \\frac{v^2}{r}, \\quad F_c = \\frac{mv^2}{r}, \\quad v = \\frac{2\\pi r}{T}, \\quad \\tau = rF\\sin\\theta$',
          '$F = \\frac{GMm}{r^2}, \\quad \\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}, \\quad U = -\\frac{GMm}{r}, \\quad v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}$',
        ],
        widget: 'projectile-motion',
      },
    ],
  },
  {
    moduleId: 'ph-em',
    code: 'MOD 6',
    title: 'Electromagnetism',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 5–6)',
    overview:
      'Explores how charged particles steer in electric vs magnetic fields, the motor effect ($F = lIB\\sin\\theta$), Faraday’s and Lenz’s Laws of electromagnetic induction, step-up/step-down transformers, DC motors, AC/DC generators, and AC induction motors.',
    startHere:
      'Almost all electricity powering your home—and every electric fan, train, and EV—runs on one magical symmetry: electricity creates magnetism (motors), and changing magnetism creates electricity (generators and transformers).',
    examFocus: [
      'Compare electric fields (parabolic path, does work, changes speed) vs magnetic fields (circular path when perpendicular, does ZERO work, only turns direction).',
      'Always explain Lenz’s Law via conservation of energy: induced current creates a magnetic field OPPOSING the change in flux that made it (explaining back emf and magnetic braking).',
      'Use ideal transformer ratios $\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}$ and explain why high-voltage transmission slashes $I^2R$ heat losses.',
    ],
    sections: [
      {
        id: 'ph-em-core',
        title: 'Motor effect, Faraday/Lenz induction, transformers & motors',
        syllabusTag: 'MOD 6 · Fields, induction & machines',
        summary:
          'Whenever magnetic flux $\\Phi = BA\\cos\\theta$ through a coil changes, Faraday’s Law induces voltage $\\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$—driving generators, transformers, and eddy-current brakes.',
        points: [
          {
            heading: 'Why Lenz’s Law MUST oppose the change (Energy Conservation)',
            explanation:
              'If pushing a magnet toward a coil induced a current that pulled the magnet IN faster, you’d get free runaway energy from nothing! Instead, the induced current creates a repelling pole so you have to do mechanical work—converting your push into electrical energy. In a spinning DC motor, that same effect produces "back emf" limiting current so the motor doesn’t melt.',
          },
        ],
        formulas: [
          '$F = qvB\\sin\\theta, \\quad F = lIB\\sin\\theta, \\quad \\frac{F}{l} = \\frac{\\mu_0}{2\\pi}\\frac{I_1I_2}{r}$',
          '$\\Phi = BA\\cos\\theta, \\quad \\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}, \\quad \\frac{V_p}{V_s} = \\frac{N_p}{N_s}, \\quad V_pI_p = V_sI_s, \\quad \\tau = nIAB\\sin\\theta$',
        ],
        flow: {
          caption: 'Why high voltage cuts power-line heat loss',
          steps: [
            { title: 'Step-Up Transformer', detail: 'Raises $V$ ($10\\times$), drops current $I$ ($\\div 10$)' },
            { title: 'Long Power Lines', detail: 'Heat loss $P_{\\text{loss}} = I^2R$ drops by $100\\times$' },
            { title: 'Step-Down Transformer', detail: 'Lowers $V$ safely to $230\\text{ V}$ for homes' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ph-light',
    code: 'MOD 7',
    title: 'The Nature of Light',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 7–8)',
    overview:
      'Traces how light unified electricity and magnetism (Maxwell), revealed stellar secrets via spectroscopy, behaved unmistakably like a wave (diffraction, Young’s double slit, Malus’s Law), forced quantum physics into existence (black body & photoelectric effect), and led Einstein to Special Relativity ($t, l, p_v, E=mc^2$).',
    startHere:
      'What IS light? Over 300 years, physicists proved light travels as electromagnetic waves (interfering like water ripples), YET arrives in tiny energy packets called photons—AND its speed $c$ is so stubbornly constant for everyone that time and space themselves must stretch and shrink to preserve it!',
    examFocus: [
      'Know Maxwell’s unification (changing $E$ creates $B$ and vice versa, predicting EM waves at $c$) and how star spectra reveal temp, composition, density, and Doppler velocity.',
      'Wave evidence: double-slit / diffraction grating ($d\\sin\\theta = m\\lambda$) and polarisation (Malus’s Law $I = I_{\\max}\\cos^2\\theta$ proves light is transverse!).',
      'Quantum evidence: Planck solved the UV catastrophe ($E=hf$) and Einstein explained the photoelectric effect ($K_{\\max} = hf - \\phi$) showing instant emission above threshold frequency $f_0$.',
      'Special Relativity: recognise proper time $t_0$ (clock at rest relative to event) and proper length $l_0$ (ruler at rest relative to object) so moving clocks run slow ($t > t_0$) and moving rulers contract ($l < l_0$).',
    ],
    sections: [
      {
        id: 'ph-light-wave-quantum-rel',
        title: 'Spectroscopy, wave vs quantum models & Special Relativity',
        syllabusTag: 'MOD 7 · EM spectrum, wave/quantum light & relativity',
        summary:
          'Light acts like a wave as it travels (diffraction, interference, polarisation) and like particles (photons) when exchanging energy—while Einstein’s postulates rewrite time, length, momentum, and mass-energy.',
        points: [
          {
            heading: 'Who measures $t_0$ and $l_0$ in Special Relativity?',
            explanation:
              'Beginners often swap $t$ and $t_0$. Proper time $t_0$ is ALWAYS measured by a clock sitting right with the event (e.g. the muon’s own clock, or the astronaut’s wristwatch). Proper length $l_0$ is measured when the ruler and distance are at rest relative to each other (e.g. Earth-to-star distance measured from Earth). Moving observers see dilated time $t = \\gamma t_0$ ($> t_0$) and contracted length $l = l_0/\\gamma$ ($< l_0$).',
          },
        ],
        formulas: [
          '$d\\sin\\theta = m\\lambda, \\quad I = I_{\\max}\\cos^2\\theta, \\quad \\lambda_{\\max} = \\frac{b}{T}, \\quad K_{\\max} = hf - \\phi$',
          '$t = \\frac{t_0}{\\sqrt{1 - v^2/c^2}}, \\quad l = l_0\\sqrt{1 - v^2/c^2}, \\quad p_v = \\frac{m_0 v}{\\sqrt{1 - v^2/c^2}}, \\quad E = mc^2$',
        ],
        widget: 'special-relativity',
      },
    ],
  },
  {
    moduleId: 'ph-atom',
    code: 'MOD 8',
    title: 'From the Universe to the Atom',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 7–8)',
    overview:
      'Connects the largest scales (Big Bang, Hubble expansion, H-R diagrams, stellar fusion) to the smallest (discovering electron/nucleus/neutron, Bohr & de Broglie & Schrödinger quantum atom, radioactive decay, nuclear fission/fusion & binding energy, and the Standard Model of quarks and leptons).',
    startHere:
      'Look at the iron in your blood or the gold in a ring—none of it existed right after the Big Bang. Stars forged those elements using $E=mc^2$. Meanwhile inside every atom, protons and neutrons themselves are built out of smaller quarks held together by fundamental forces.',
    examFocus: [
      'Link Hubble redshift to Universe expansion, read Hertzsprung–Russell (H-R) diagrams, and compare Main Sequence proton–proton chain vs CNO cycle fusion.',
      'Trace atomic discoveries: Thomson ($q/m$ of electron) & Millikan (charge $e$) → Geiger–Marsden & Rutherford (tiny positive nucleus) → Chadwick (neutron) → Bohr (quantised orbits, Rydberg) → de Broglie ($\\lambda = h/mv$) → Schrödinger (probability orbitals).',
      'Calculate radioactive decay ($N_t = N_0 e^{-\\lambda t}$, $\\lambda = \\frac{\\ln 2}{t_{1/2}}$) and energy released from mass defect ($\\Delta E = \\Delta m c^2$).',
      'Know the Standard Model: 6 quarks + 6 leptons + force-carrier bosons (protons $= uud$, neutrons $= udd$).',
    ],
    sections: [
      {
        id: 'ph-atom-cosmos-quantum',
        title: 'From stars & H-R diagrams to quantum atoms, nuclei & quarks',
        syllabusTag: 'MOD 8 · Cosmology, quantum atom, nuclear & Standard Model',
        summary:
          'Every nuclear reaction releases energy when products have slightly less total mass (mass defect) than the starting nuclei—converted directly via $E = \\Delta m c^2$.',
        points: [
          {
            heading: 'Why classical atoms should have collapsed—and how quantum physics saved them',
            explanation:
              'Under Maxwell’s laws, an orbiting accelerating electron should radiate energy and spiral into the nucleus in a billionth of a second! Bohr proposed quantised energy levels ($\\Delta E = hf$), de Broglie showed electrons form standing matter waves ($2\\pi r = n\\lambda$, $\\lambda = h/mv$), and Schrödinger replaced fixed orbits with 3D electron probability clouds.',
          },
          {
            heading: 'Fission, fusion & inside protons/neutrons',
            explanation:
              'Light nuclei fuse together (fusion in stars) and heavy nuclei split (fission in reactors) because moving toward iron-56 increases binding energy per nucleon—releasing $\\Delta E = \\Delta m c^2$. Particle accelerators reveal protons ($uud$) and neutrons ($udd$) are hadrons made of quarks bound by gluons (strong force), alongside leptons like electrons and neutrinos.',
          },
        ],
        formulas: [
          '$E = hf = \\frac{hc}{\\lambda}, \\quad \\frac{1}{\\lambda} = R\\left[\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right], \\quad \\lambda = \\frac{h}{mv}$',
          '$N_t = N_0 e^{-\\lambda t}, \\quad \\lambda = \\frac{\\ln 2}{t_{1/2}}, \\quad E = mc^2$',
        ],
        authorities: {
          caption: 'Landmark experiments that built atomic physics',
          items: [
            { name: 'Thomson (1897) & Millikan (1909)', kind: 'Experiment', summary: 'Measured electron $q/m$ via crossed $E$ and $B$ fields, then exact electron charge $e$ via charged oil drops.' },
            { name: 'Geiger–Marsden / Rutherford (1911)', kind: 'Experiment', summary: 'Alpha particles bouncing straight back from gold foil proved atoms are mostly empty space with a tiny dense positive nucleus.' },
            { name: 'Chadwick (1932)', kind: 'Experiment', summary: 'Uncharged penetrating radiation knocking protons out of paraffin wax proved the neutral neutron exists.' },
          ],
        },
      },
    ],
  },
];

export const PHYSICS_LEARN: SubjectLearn = {
  subjectId: 'physics',
  subjectName: 'Physics',
  code: 'PHYS-11/12',
  overview:
    'A from-scratch guide to the NESA Physics Stage 6 Syllabus (2017)—building physical intuition first across Year 11 (Kinematics, Dynamics, Waves, Electricity) and Year 12 (Advanced Mechanics, Electromagnetism, Light & Relativity, Universe to the Atom).',
  modules: PHYSICS_LEARN_MODULES,
};
