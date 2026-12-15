import { ModuleLearn, SubjectLearn } from '../learnTypes';

export const MATH_ADVANCED_LEARN_MODULES: ModuleLearn[] = [
  {
    moduleId: 'ma-working-with-functions',
    code: 'MAV-11-01 / 02',
    title: 'Working with functions',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Builds your algebraic foundation (indices, surds, quadratics, discriminant) and introduces what functions and relations are—covering straight lines, parabolas, cubics, hyperbolas, variation, circles/semicircles, even/odd symmetry, composite functions, piecewise curves, and absolute value.',
    startHere:
      'Think of a function as a reliable vending machine: you press button $x$ (input), and the machine gives you ONE predictable snack $f(x)$ (output). Almost all of Stage 6 calculus builds on knowing how different function "machines" behave and look on a graph.',
    examFocus: [
      'Rationalise surd denominators like $\\frac{a}{\\sqrt{b} \\pm \\sqrt{c}}$ by multiplying top and bottom by the conjugate $\\sqrt{b} \\mp \\sqrt{c}$.',
      'Use the vertical line test to check whether a graph is a function, and know domain (allowed $x$-values) vs range (resulting $y$-values).',
      'Always sketch a quick parabola or sign diagram for quadratic inequalities—never divide by an unknown that could be negative.',
      'Remember $\\sqrt{x^2} = |x|$ (not $x$), and test parity with $f(-x) = f(x)$ (even) or $f(-x) = -f(x)$ (odd).',
    ],
    sections: [
      {
        id: 'ma-fn-algebra',
        title: 'Algebraic toolkit: indices, surds, quadratics & discriminant',
        syllabusTag: 'MAV-11-01 · Algebraic techniques',
        summary:
          'Clean algebra prevents small sign mistakes from derailing calculus problems later on.',
        points: [
          {
            heading: 'Indices, conjugates & solving quadratics',
            explanation:
              'Negative indices flip fractions ($a^{-n} = \\frac{1}{a^n}$), fractional indices represent roots ($a^{m/n} = (\\sqrt[n]{a})^m$), and multiplying a surd sum by its opposite-sign conjugate wipes out square roots via $(A+B)(A-B)=A^2-B^2$.',
            workedExample: {
              title: 'Rationalising a denominator with a conjugate',
              problem: 'Simplify $\\frac{6}{\\sqrt{5} - \\sqrt{2}}$.',
              steps: [
                'Multiply top and bottom by the conjugate $\\sqrt{5} + \\sqrt{2}$: $\\frac{6(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})}$.',
                'Expand the denominator using difference of two squares: $(\\sqrt{5})^2 - (\\sqrt{2})^2 = 5 - 2 = 3$.',
                'Cancel $6 \\div 3 = 2$.',
              ],
              answer: '$2(\\sqrt{5} + \\sqrt{2})$',
            },
          },
          {
            heading: 'What the discriminant $\\Delta = b^2 - 4ac$ tells you visually',
            explanation:
              'Inside the quadratic formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$, the part under the square root controls how many times the parabola $y = ax^2 + bx + c$ touches the $x$-axis.',
            bullets: [
              '$\\Delta > 0$: 2 distinct real $x$-intercepts (rational if $\\Delta$ is a perfect square).',
              '$\\Delta = 0$: 1 repeated root—the vertex just kisses the $x$-axis.',
              '$\\Delta < 0$: no real roots—the parabola floats entirely above ($a > 0$, positive definite) or below ($a < 0$, negative definite) the $x$-axis.',
            ],
          },
        ],
        formulas: [
          '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad \\Delta = b^2 - 4ac$',
        ],
      },
      {
        id: 'ma-fn-families',
        title: 'Functions, families of graphs, circles & absolute value',
        syllabusTag: 'MAV-11-02 · Functions, relations, variation & graphs',
        summary:
          'Every equation has a recognisable shape—and knowing domain, range, symmetry, and discontinuities lets you sketch unfamiliar combinations confidently.',
        points: [
          {
            heading: 'Relations vs Functions, Domain & Range',
            explanation:
              'A relation connects $x$ and $y$ in any way (like a full circle). A function insists each $x$ gets only ONE $y$—so any vertical line cuts the graph at most once. Domain is the set of valid $x$-inputs; range is the set of $y$-outputs produced.',
            bullets: [
              'Linear: $y = mx + c$, or $y - y_1 = m(x - x_1)$. Parallel lines have $m_1 = m_2$; perpendicular lines have $m_1 m_2 = -1$.',
              'Quadratics & Cubics: axis of symmetry $x = -\\frac{b}{2a}$; cubics $k(x-a)(x-b)(x-c)$ cross the $x$-axis at $a, b, c$.',
              'Reciprocal ($f(x) = \\frac{k}{x}$): hyperbolic curve getting closer and closer to the axes (asymptotes $x=0, y=0$) without ever touching them.',
              'Direct ($y = kx^n$) vs Inverse variation ($y = \\frac{k}{x^n}$): plug in one known $(x,y)$ pair to solve for $k$.',
              'Circles & Semicircles: $x^2 + y^2 = r^2$ comes straight from Pythagoras; solving for $y$ splits it into upper ($y = \\sqrt{r^2 - x^2}$) and lower ($y = -\\sqrt{r^2 - x^2}$) semicircle functions.',
            ],
          },
          {
            heading: 'Even/odd symmetry, composites, piecewise & $|x|$',
            explanation:
              'Test symmetry algebraically by replacing $x$ with $-x$: if you get the exact same $f(x)$, it is even (mirror image across the $y$-axis); if you get $-f(x)$, it is odd ($180^\\circ$ spin around the origin).',
            bullets: [
              'Composite $f(g(x))$: run $x$ through $g$ first, then feed that output into $f$.',
              'Piecewise functions: use different formulas on different parts of the $x$-axis; watch for jumps or holes (discontinuities) where pieces don’t meet.',
              'Absolute value $|x|$: turns negatives into positives (distance from $0$), giving a V-shape with a sharp corner at $x = 0$.',
            ],
            commonMistake: {
              misconception: 'Writing $\\sqrt{x^2} = x$.',
              correction:
                'Try $x = -3$: $\\sqrt{(-3)^2} = \\sqrt{9} = +3 = |-3|$. Always write $\\sqrt{x^2} = |x|$ unless you know $x \\ge 0$.',
            },
          },
        ],
        formulas: [
          '$y - y_1 = m(x - x_1), \\qquad m = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad x^2 + y^2 = r^2$',
          '$|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-trig-angles',
    code: 'MAV-11-04',
    title: 'Trigonometry and measure of angles',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Takes you from right-angled triangle ratios ($30^\\circ, 45^\\circ, 60^\\circ$, bearings) to angles of ANY size on the unit circle, non-right-angled triangle laws (sine rule, ambiguous case, cosine rule, area), and radian measure for waves, arcs, and sectors.',
    startHere:
      'Right-angled SOH-CAH-TOA breaks down as soon as an angle hits $90^\\circ$ or $210^\\circ$. By putting an angle at the centre of a circle and reading coordinates $(x, y)$, trig suddenly works for every angle—and switching to radians makes calculus possible.',
    examFocus: [
      'Memorise exact triangles for $30^\\circ, 45^\\circ, 60^\\circ$ and use ASTC + related acute angle to evaluate any multiple of $30^\\circ$ or $45^\\circ$.',
      'Watch out for the ambiguous case of the Sine Rule (two possible triangles when given SSA with an acute angle opposite the shorter side).',
      'Convert cleanly between degrees and radians ($\\pi\\text{ rad} = 180^\\circ$) and use radians ONLY for $l = r\\theta$ and $A = \\frac{1}{2}r^2\\theta$.',
    ],
    sections: [
      {
        id: 'ma-trig-unit-triangle',
        title: 'Unit circle, angles of any size & non-right-angled triangles',
        syllabusTag: 'MAV-11-04 · Unit circle, ASTC, sine & cosine rules',
        summary:
          'Instead of triangle side lengths that must stay positive, defining $\\cos\\theta = x/r$, $\\sin\\theta = y/r$, and $\\tan\\theta = y/x$ gives trig functions signs (+ or −) depending on which quadrant the ray lands in.',
        points: [
          {
            heading: 'How ASTC works without guessing',
            explanation:
              'As you sweep an angle counterclockwise from the positive $x$-axis, only certain coordinates are positive in each quadrant: Quadrant 1 (All $+$, $0^\\circ$–$90^\\circ$), Q2 (Sin $+$, $90^\\circ$–$180^\\circ$), Q3 (Tan $+$, $180^\\circ$–$270^\\circ$), Q4 (Cos $+$, $270^\\circ$–$360^\\circ$). Find the acute angle back to the horizontal $x$-axis, look up its exact value, then attach the quadrant sign.',
            workedExample: {
              title: 'Finding an exact value in Quadrant 3',
              problem: 'Find the exact value of $\\cos(240^\\circ)$.',
              steps: [
                '$240^\\circ$ lies in Quadrant 3 ($180^\\circ + 60^\\circ$), where only Tan is positive, so $\\cos$ is negative.',
                'The related acute angle to the $x$-axis is $240^\\circ - 180^\\circ = 60^\\circ$.',
                'Since $\\cos(60^\\circ) = \\frac{1}{2}$, attach the minus sign.',
              ],
              answer: '$\\cos(240^\\circ) = -\\frac{1}{2}$',
            },
          },
          {
            heading: 'Sine rule, Cosine rule & Radians',
            explanation:
              'Use the Sine Rule ($\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$) when you know an opposite side–angle pair (and check whether $180^\\circ - \\theta$ also fits!). Use the Cosine Rule ($c^2 = a^2 + b^2 - 2ab\\cos C$) for two sides + included angle or three sides. One radian is simply the angle where arc length equals radius—so a full $360^\\circ$ circle of circumference $2\\pi r$ holds exactly $2\\pi$ radians.',
            commonMistake: {
              misconception: 'Plugging degrees into $l = r\\theta$ or $A = \\frac{1}{2}r^2\\theta$.',
              correction:
                'Always convert $\\theta$ to radians first ($\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$).',
            },
          },
        ],
        formulas: [
          '$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}, \\qquad c^2 = a^2 + b^2 - 2ab\\cos C, \\qquad A = \\frac{1}{2}ab\\sin C$',
          '$l = r\\theta, \\qquad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta, \\qquad A_{\\text{segment}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$',
        ],
        widget: 'trig-unit-circle',
      },
    ],
  },
  {
    moduleId: 'ma-trig-identities',
    code: 'MAV-11-05',
    title: 'Trigonometric identities and equations',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Introduces reciprocal ratios ($\\sec$, $\\operatorname{cosec}$, $\\cot$), complementary $90^\\circ - \\theta$ links, the three Pythagorean identities, proving new identities, and solving trig equations on a restricted domain.',
    startHere:
      'Think of trig identities as algebraic shortcuts that let you rewrite messy fractions into one clean ratio—essential when solving equations or simplifying calculus later.',
    examFocus: [
      'Remember which ratio flips which: $\\sec A = 1/\\cos A$, $\\operatorname{cosec} A = 1/\\sin A$, $\\cot A = 1/\\tan A$ (look at the 3rd letter: seC → cos, coSec → sin, coT → tan!).',
      'Derive all three Pythagorean identities from $\\cos^2 x + \\sin^2 x = 1$ by dividing by $\\cos^2 x$ or $\\sin^2 x$.',
      'When solving equations like $\\sin(2x) = \\frac{1}{2}$ for $0 \\le x \\le 2\\pi$, adjust the domain for $2x$ ($0 \\le 2x \\le 4\\pi$) BEFORE taking $\\sin^{-1}$ so you don’t lose half the solutions.',
    ],
    sections: [
      {
        id: 'ma-trig-id-eq',
        title: 'Reciprocal ratios, Pythagorean identities & solving trig equations',
        syllabusTag: 'MAV-11-05 · Identities & equations',
        summary:
          'When proving an identity ($\\text{LHS} = \\text{RHS}$), work on one side at a time—converting everything to $\\sin x$ and $\\cos x$ usually reveals the simplification.',
        points: [
          {
            heading: 'Proving identities & solving equations on restricted domains',
            explanation:
              'Never move terms across the equals sign when proving an identity! Start from the messier side (LHS), substitute reciprocal/Pythagorean rules, combine fractions, and simplify until it matches RHS.',
            workedExample: {
              title: 'Solving a trig equation with a multiple angle',
              problem: 'Solve $\\cos(2x) = -\\frac{1}{2}$ for $0 \\le x \\le 2\\pi$.',
              steps: [
                'Adjust the domain for $2x$: since $0 \\le x \\le 2\\pi$, we must look across $0 \\le 2x \\le 4\\pi$ (two full revolutions!).',
                'Cosine is negative in Q2 and Q3 with related acute angle $\\frac{\\pi}{3}$.',
                'In the first turn: $2x = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$. Add $2\\pi$ for the second turn: $\\frac{8\\pi}{3}, \\frac{10\\pi}{3}$.',
                'Divide every solution by 2.',
              ],
              answer: '$x = \\frac{\\pi}{3},\\; \\frac{2\\pi}{3},\\; \\frac{4\\pi}{3},\\; \\frac{5\\pi}{3}$',
            },
          },
        ],
        formulas: [
          '$\\cos^2 x + \\sin^2 x = 1 \\qquad 1 + \\tan^2 x = \\sec^2 x \\qquad 1 + \\cot^2 x = \\operatorname{cosec}^2 x$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-intro-diff',
    code: 'MAV-11-06',
    title: 'Introduction to differentiation',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Builds calculus from zero: average vs instantaneous rate of change, differentiating from first principles using limits, the power rule, tangents & normals, product/quotient/chain rules, and sketching derivative curves.',
    startHere:
      'Imagine driving 120 km in 2 hours: your average speed was 60 km/h, yet your speedometer jumped from 0 to 110 along the way. Differentiation is the mathematical speedometer—finding the exact steepness (rate of change) of any curve at a single instant.',
    examFocus: [
      'Understand why shrinking step size $h \\to 0$ turns a two-point secant into a one-point tangent: $f\'(x) = \\lim_{h \\to 0}\\frac{f(x+h)-f(x)}{h}$.',
      'Use $\\frac{d}{dx}(x^n) = nx^{n-1}$ cleanly (rewrite roots and fractions as indices first!).',
      'Know when to apply Product Rule ($u v\' + v u\'$), Quotient Rule ($\\frac{v u\' - u v\'}{v^2}$), and Chain Rule ("outside derivative $\\times$ inside derivative").',
      'Connect $f\'(x)$ sign to the graph: $f\' > 0$ increasing, $f\' < 0$ decreasing, $f\' = 0$ stationary.',
    ],
    sections: [
      {
        id: 'ma-diff-basics',
        title: 'From average speed to first principles & core rules',
        syllabusTag: 'MAV-11-06 · Limits, first principles & differentiation rules',
        summary:
          'To measure steepness at a single point $(x, f(x))$, take a nearby point $(x+h, f(x+h))$, find the slope between them, and let $h$ shrink toward $0$.',
        points: [
          {
            heading: 'First principles & the power, product, quotient, and chain rules',
            explanation:
              'Once first principles proves the pattern $\\frac{d}{dx}(x^n) = nx^{n-1}$, we use shortcuts for combinations of functions.',
            workedExample: {
              title: 'Using the Chain Rule ("onion peel")',
              problem: 'Differentiate $y = (3x^2 - 5)^4$.',
              steps: [
                'Treat the bracket as an outer layer $u^4$ where $u = 3x^2 - 5$.',
                'Differentiate the outer layer keeping the inside untouched: $4(3x^2 - 5)^3$.',
                'Multiply by the derivative of the inside ($\\frac{du}{dx} = 6x$).',
              ],
              answer: '$\\frac{dy}{dx} = 24x(3x^2 - 5)^3$',
            },
          },
          {
            heading: 'Tangents, normals & rectilinear velocity',
            explanation:
              'Evaluating $f\'(a)$ gives the tangent’s gradient $m_T$ at $x=a$ (and $\\tan\\theta = m_T$ gives the angle with the $x$-axis). The normal is perpendicular, so $m_N = -\\frac{1}{m_T}$. For straight-line motion, velocity $v = \\dot{x} = \\frac{dx}{dt}$ tells both speed and direction.',
          },
        ],
        formulas: [
          '$f\'(x) = \\lim_{h \\to 0}\\frac{f(x+h)-f(x)}{h} \\qquad \\frac{d}{dx}(x^n) = nx^{n-1}$',
          '$(uv)\' = u\'v + uv\' \\qquad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2} \\qquad \\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-exp-log',
    code: 'MAV-11-07 / 08',
    title: 'Exponential and logarithmic functions',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Explains exponential curves, where Euler’s special number $e \\approx 2.71828$ comes from, what a logarithm actually asks, and how to use log laws and change-of-base to solve equations.',
    startHere:
      'A logarithm looks intimidating only because of the notation. $\\log_2 8$ is literally just asking one plain question: "2 to WHAT power gives 8?" Answer: 3, because $2^3 = 8$. Logs are simply exponents written backwards.',
    examFocus: [
      'Know what makes $e$ unique: $y = e^x$ has tangent gradient $1$ at $(0, 1)$, making $\\frac{d}{dx}(e^x) = e^x$ (it is its own derivative!).',
      'Switch fluently between $y = a^x$ and $x = \\log_a y$ ($a > 0, a \\neq 1, y > 0$).',
      'Apply log laws ($\\log(mn) = \\log m + \\log n$, $\\log(m/n) = \\log m - \\log n$, $\\log(m^n) = n\\log m$) and change of base.',
    ],
    sections: [
      {
        id: 'ma-explog-core',
        title: 'Euler’s number $e$ & understanding logarithms',
        syllabusTag: 'MAV-11-07/08 · Exponentials & logarithms',
        summary:
          'Exponentials model rapid multiplying growth; logarithms undo exponentials so we can pull unknowns down from the exponent.',
        points: [
          {
            heading: 'Why $e$ matters & translating logs to powers',
            explanation:
              'Every exponential curve $y = a^x$ crosses $(0,1)$ with horizontal asymptote $y=0$. When $a = e \\approx 2.71828$, the slope at $(0,1)$ is exactly $1$, so $\\frac{d}{dx}(e^x) = e^x$. Its mirror image across $y=x$ is the natural logarithm $y = \\ln x = \\log_e x$.',
            workedExample: {
              title: 'Solving an exponential equation using logs',
              problem: 'Solve $3^x = 20$ correct to 2 decimal places.',
              steps: [
                'Take $\\ln$ of both sides: $\\ln(3^x) = \\ln(20)$.',
                'Use the power log law to pull $x$ out front: $x\\ln 3 = \\ln 20$.',
                'Divide by $\\ln 3$: $x = \\frac{\\ln 20}{\\ln 3}$ (this is the change-of-base rule!).',
              ],
              answer: '$x \\approx 2.73$',
            },
          },
        ],
        formulas: [
          '$\\frac{d}{dx}(e^x) = e^x \\qquad \\log_a(mn) = \\log_a m + \\log_a n \\qquad \\log_a(m^n) = n\\log_a m \\qquad \\log_a x = \\frac{\\log_b x}{\\log_b a}$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-graph-transformations',
    code: 'MAV-11-03',
    title: 'Graph transformations',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Explains how reflections, translations (shifts), and dilations (stretches) move and reshape any graph—plus how to find the centre and radius of shifted circles by completing the square.',
    startHere:
      'Once you know 5 basic parent curves ($x^2$, $x^3$, $1/x$, $e^x$, $\\sqrt{r^2-x^2}$), transformations let you slide, flip, and stretch them anywhere on the page without plotting 20 points.',
    examFocus: [
      'Horizontal changes sit inside $f(\\cdot)$ and act OPPOSITE to the sign: $f(x - a)$ shifts RIGHT by $a$; $f(x/k)$ stretches horizontally by factor $k$.',
      'Vertical changes act OUTSIDE $y = f(x)$ and act intuitively: $f(x) + b$ shifts UP by $b$; $l\\,f(x)$ stretches vertically by factor $l$.',
      'Order matters! Shifting then reflecting gives a different curve than reflecting then shifting.',
      'Complete the square on $x^2 + y^2 + ax + by + c = 0$ to read centre $(h, k)$ and radius $r$ from $(x-h)^2 + (y-k)^2 = r^2$.',
    ],
    sections: [
      {
        id: 'ma-gt-core',
        title: 'Shifts, flips, stretches & shifted circles',
        syllabusTag: 'MAV-11-03 · Transformations & general circles',
        summary:
          'Think of every transformation as replacing $x$ or $y$ in the equation—doing the exact same thing to $x$ moves sideways, and to $y$ moves up/down.',
        points: [
          {
            heading: 'Complete the square to find a circle’s centre and radius',
            explanation:
              'Halve the coefficients of $x$ and $y$ to group into squares, remembering to add the same squared constants to the right-hand side.',
            workedExample: {
              title: 'Finding centre and radius',
              problem: 'Find the centre and radius of $x^2 - 6x + y^2 + 4y = 3$.',
              steps: [
                'Half of $-6$ is $-3$ (add $(-3)^2 = 9$); half of $+4$ is $+2$ (add $2^2 = 4$).',
                'Add $9 + 4$ to both sides: $(x^2 - 6x + 9) + (y^2 + 4y + 4) = 3 + 9 + 4$.',
                'Factor: $(x - 3)^2 + (y + 2)^2 = 16$.',
              ],
              answer: 'Centre $(3, -2)$ and radius $r = \\sqrt{16} = 4$.',
            },
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-prob-data',
    code: 'MAV-11-09 / 10',
    title: 'Probability and data',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Introduces set notation, Venn diagrams, addition rule, conditional probability $P(A|B)$, testing whether events are independent, and organising discrete vs continuous data in frequency tables and graphs.',
    startHere:
      'Probability is simply counting carefully: what fraction of equally likely outcomes match what you want? Conditional probability just zooms into a smaller universe after you already know one clue happened.',
    examFocus: [
      'Use Venn diagrams and the inclusion–exclusion formula $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ so you never double-count the overlap.',
      'Calculate conditional probability $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ ("given $B$ happened, restrict the denominator to $B$").',
      'Test independence mathematically: two events are independent ONLY if $P(A \\cap B) = P(A) \\times P(B)$ (never confuse with mutually exclusive!).',
    ],
    sections: [
      {
        id: 'ma-pd-core',
        title: 'Sets, Venn diagrams, conditional probability & independence',
        syllabusTag: 'MAV-11-09/10 · Sets, probability & data',
        summary:
          'Visualising events inside a sample-space box makes set symbols ($\\cap, \\cup, \\overline{A}, \\emptyset$) and conditional formulas intuitive.',
        points: [
          {
            heading: 'Independent vs Mutually Exclusive (the classic trap)',
            explanation:
              'Mutually exclusive means two events CANNOT happen together ($P(A \\cap B) = 0$). Independent means knowing $B$ happened gives you zero extra information about $A$ ($P(A|B) = P(A)$).',
            commonMistake: {
              misconception: 'Assuming mutually exclusive events are independent.',
              correction:
                'Unless one event has probability $0$, mutually exclusive events are strongly DEPENDENT—if one occurs, the other definitely did NOT occur!',
            },
          },
        ],
        formulas: [
          '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) \\qquad P(A|B) = \\frac{P(A \\cap B)}{P(B)}$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-further-graph',
    code: 'MAV-12-01 / 02',
    title: 'Further graph transformations and modelling',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Extends shifts, reflections, and stretches to $\\sin x$, $\\cos x$, and $\\tan x$ to model tides, ferris wheels, and daylight—plus using logarithmic scales (decibels, Richter earthquakes, pH, star magnitudes) for huge number ranges.',
    startHere:
      'Ocean tides rise and fall smoothly every 12.4 hours—just like a stretched and shifted sine wave. Meanwhile, earthquakes release millions of times more energy than tiny tremors, so scientists squash them onto a readable logarithmic scale.',
    examFocus: [
      'For $y = k\\sin(a(x + b)) + c$: Amplitude $= |k|$, Period $= \\frac{2\\pi}{|a|}$ (or $\\frac{\\pi}{|a|}$ for $\\tan$), Vertical shift $= c$ (centre line).',
      'Factor out $a$ BEFORE reading horizontal shift: $\\sin(2x - \\pi) = \\sin(2(x - \\frac{\\pi}{2}))$ shifts right by $\\frac{\\pi}{2}$, not $\\pi$!',
      'Remember each $+1$ step on a base-10 log scale multiplies the underlying intensity by $10$.',
    ],
    sections: [
      {
        id: 'ma-fg-trig-log',
        title: 'Periodic modelling & logarithmic scales',
        syllabusTag: 'MAV-12-01/02 · Trig graphs & log scales',
        summary:
          'Four numbers ($k, a, b, c$) control height, speed, starting phase, and vertical centre of any periodic wave.',
        points: [
          {
            heading: 'Reading amplitude, period & shift from a wave',
            explanation:
              'Given max height $M$ and min height $m$: centre line $c = \\frac{M+m}{2}$ and amplitude $k = \\frac{M-m}{2}$. Match the time between two peaks to Period $= \\frac{2\\pi}{a}$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-sequences-series',
    code: 'MAV-12-03',
    title: 'Sequences and series',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Covers ordered number lists (sequences), adding them up (series & $\\Sigma$ notation), Arithmetic Progressions (adding a steady amount $d$), Geometric Progressions (multiplying by a ratio $r$), and infinite limiting sums when $|r| < 1$.',
    startHere:
      'Add $5 every week to your savings jar and you get an Arithmetic sequence (a straight line). Multiply by $1.05$ every year and you get a Geometric sequence (an exponential curve). This module gives fast formulas to jump to term 100 or add 100 terms in one step.',
    examFocus: [
      'Test a sequence first: subtract consecutive terms to check for a constant difference $d$ (AP); divide consecutive terms to check for a constant ratio $r$ (GP).',
      'Use $S_\\infty = \\frac{a}{1 - r}$ ONLY when $|r| < 1$ (terms shrink toward zero so the infinite sum settles to a finite limit).',
    ],
    sections: [
      {
        id: 'ma-ss-ap-gp',
        title: 'APs, GPs & infinite limiting sums',
        syllabusTag: 'MAV-12-03 · Arithmetic & geometric sequences',
        summary:
          'Recognising whether a pattern adds or multiplies unlocks every sequence, series, and financial annuity problem.',
        points: [
          {
            heading: 'Worked example: bouncing ball limiting sum',
            explanation:
              'When $|r| < 1$, adding infinitely many shrinking terms never blows up—it approaches $\\frac{a}{1-r}$.',
            workedExample: {
              title: 'Summing an infinite geometric series',
              problem: 'Find the limiting sum of $12 + 4 + \\frac{4}{3} + \\dots$',
              steps: [
                'Identify first term $a = 12$ and common ratio $r = \\frac{4}{12} = \\frac{1}{3}$.',
                'Check convergence condition: $|r| = \\frac{1}{3} < 1$, so $S_\\infty$ exists.',
                'Substitute into $S_\\infty = \\frac{a}{1-r} = \\frac{12}{1 - 1/3} = \\frac{12}{2/3}$.',
              ],
              answer: '$S_\\infty = 18$',
            },
          },
        ],
        formulas: [
          'AP: $a_n = a + (n-1)d, \\quad S_n = \\frac{n}{2}(a + a_n) = \\frac{n}{2}[2a + (n-1)d]$',
          'GP: $a_n = ar^{n-1}, \\quad S_n = \\frac{a(1 - r^n)}{1 - r}, \\quad S_\\infty = \\frac{a}{1 - r}\\,(|r|<1)$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-diff-calc',
    code: 'MAV-12-04',
    title: 'Differential calculus',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Extends differentiation to exponential ($e^{f(x)}$, $a^x$), logarithmic ($\\ln f(x)$, $\\log_a x$), and trigonometric functions ($\\sin, \\cos, \\tan, \\sec, \\operatorname{cosec}, \\cot$) combined with product, quotient, and chain rules.',
    startHere:
      'In Year 11 you differentiated polynomials like $x^3$. Here you add three more essential building blocks—exponentials, logs, and trig—using the exact same chain, product, and quotient rules.',
    examFocus: [
      'Chain-rule shortcuts: $\\frac{d}{dx}e^{f(x)} = f\'(x)e^{f(x)}$ and $\\frac{d}{dx}\\ln f(x) = \\frac{f\'(x)}{f(x)}$.',
      'Trig derivatives (radians ONLY!): $\\frac{d}{dx}\\sin x = \\cos x$, $\\frac{d}{dx}\\cos x = -\\sin x$, $\\frac{d}{dx}\\tan x = \\sec^2 x$.',
      'Remember $x$ must be in RADIANS whenever differentiating or integrating trig functions.',
    ],
    sections: [
      {
        id: 'ma-dc-rules',
        title: 'Derivatives of $e^x$, $\\ln x$ & trig functions',
        syllabusTag: 'MAV-12-04 · Exponential, log & trig derivatives',
        summary:
          'Notice how log differentiation produces a fraction $\\frac{f\'(x)}{f(x)}$—a pattern you will recognise in reverse when integrating!',
        points: [
          {
            heading: 'Chain rule in action with $\\ln$ and $\\sin$',
            explanation:
              'Spot the inner function $f(x)$ first, differentiate the outer rule, then multiply by $f\'(x)$.',
            workedExample: {
              title: 'Differentiating $y = \\ln(x^2 + 1)$ and $y = \\sin(3x)$',
              problem: 'Find $\\frac{dy}{dx}$ for both functions.',
              steps: [
                'For $\\ln(f(x))$, put $f(x)$ on bottom and $f\'(x)$ on top: $\\frac{2x}{x^2 + 1}$.',
                'For $\\sin(3x)$, derivative of $\\sin$ is $\\cos$, multiplied by inside derivative $3$: $3\\cos(3x)$.',
              ],
              answer: '$\\frac{2x}{x^2+1}$ and $3\\cos(3x)$',
            },
          },
        ],
        formulas: [
          '$\\frac{d}{dx}(e^{f(x)}) = f\'(x)e^{f(x)} \\qquad \\frac{d}{dx}(\\ln f(x)) = \\frac{f\'(x)}{f(x)}$',
          '$\\frac{d}{dx}(\\sin x) = \\cos x \\qquad \\frac{d}{dx}(\\cos x) = -\\sin x \\qquad \\frac{d}{dx}(\\tan x) = \\sec^2 x$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-integral-calc',
    code: 'MAV-12-05',
    title: 'Integral calculus',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Teaches integration as both the reverse of differentiation (primitives + $C$) and the signed area under a curve—covering the Fundamental Theorem of Calculus, $e^x$, $\\frac{1}{x} \\to \\ln|x|$, trig integrals, areas below the axis or to the $y$-axis, and the Trapezoidal rule.',
    startHere:
      'If differentiation takes a distance graph and finds speed, integration runs backwards: given your speed every second, how far did you travel in total? Visually, that total change equals the area under the curve, built by adding ultra-thin rectangles.',
    examFocus: [
      'Always add $+ C$ on indefinite integrals—unless given an initial point $(a, b)$ to solve for $C$.',
      'Spot $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ (reverse log rule) and $\\int f\'(x)e^{f(x)}\\,dx = e^{f(x)} + C$.',
      'Definite integrals give SIGNED area (below the $x$-axis is negative!). To find geometric AREA, split at $x$-intercepts and take absolute values.',
      'Know the Trapezoidal rule with $n$ subintervals (so $n+1$ function values!).',
    ],
    sections: [
      {
        id: 'ma-ic-primitives-ftc',
        title: 'Primitives, Fundamental Theorem & signed vs geometric area',
        syllabusTag: 'MAV-12-05 · Integration & areas',
        summary:
          'By the Fundamental Theorem of Calculus, the area under $y=f(x)$ from $a$ to $b$ equals $F(b) - F(a)$ using any antiderivative $F(x)$.',
        points: [
          {
            heading: 'Why definite integrals can be negative (and area cannot)',
            explanation:
              'If a curve dips below the $x$-axis, $\\int_a^b f(x)\\,dx$ counts that region as negative. Always sketch or solve $f(x)=0$ first when a question asks for total area!',
            commonMistake: {
              misconception: 'Computing $\\int_0^{2\\pi} \\sin x\\,dx = 0$ and concluding the area between $\\sin x$ and the $x$-axis is $0$.',
              correction:
                'The positive arch $[0,\\pi]$ (area $+2$) and negative arch $[\\pi,2\\pi]$ (signed $-2$) cancel in the integral. True geometric area is $2 + |-2| = 4$.',
            },
          },
        ],
        formulas: [
          '$\\int_a^b f(x)\\,dx = F(b) - F(a) \\qquad \\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C\\,(n \\neq -1)$',
          '$\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C \\qquad \\int_a^b f(x)\\,dx \\approx \\frac{b-a}{2n}\\big[y_0 + 2(y_1 + \\dots + y_{n-1}) + y_n\\big]$',
        ],
      },
    ],
  },
  {
    moduleId: 'ma-apps-calc',
    code: 'MAV-12-06',
    title: 'Applications of calculus',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Uses first and second derivatives to sketch curves (turning points, concavity, points of inflection), solve real-world optimisation problems (checking endpoints!), model exponential growth/decay ($Q = Ae^{kt}$), and link displacement, velocity, and acceleration.',
    startHere:
      'Why learn all those derivative rules? Because real life constantly asks: "What box shape holds the most volume with the least cardboard?" or "When does a rocket stop climbing and hit peak height?" Calculus finds exact peaks, valleys, and rates.',
    examFocus: [
      'First derivative $f\'(x)$ controls slope (increasing/decreasing/stationary); second derivative $f\'\'(x)$ controls concavity (cup up $f\'\'>0$, frown down $f\'\'<0$, inflection where sign changes!).',
      'In optimisation, always check BOTH stationary points AND domain endpoints to find the true global max/min.',
      'For exponential growth/decay $\\frac{dQ}{dt} = kQ \\iff Q = Ae^{kt}$, $A$ is the initial value at $t=0$.',
    ],
    sections: [
      {
        id: 'ma-ac-curve-opt-rates',
        title: 'Turning points, inflection, optimisation & motion',
        syllabusTag: 'MAV-12-06 · Sketching, optimisation & rates of change',
        summary:
          'Think of $y\'$ as steering direction and $y\'\'$ as how the curve bends—positive $y\'\'$ holds water (concave up), negative $y\'\'$ spills water (concave down).',
        points: [
          {
            heading: 'Testing stationary points & points of inflection',
            explanation:
              'Find stationary points by solving $f\'(x) = 0$. If $f\'\'(c) > 0$ it is a local minimum; if $f\'\'(c) < 0$ it is a local maximum. If $f\'\'(c) = 0$, ALWAYS check a sign table on both sides of $c$—an inflection only exists if concavity actually flips sign.',
          },
        ],
        widget: 'calculus-curve',
        flow: {
          caption: 'Calculus links between motion variables',
          steps: [
            { title: 'Displacement x(t)', detail: 'Differentiate → Velocity v = dx/dt' },
            { title: 'Velocity v(t)', detail: 'Differentiate → Acceleration a = dv/dt' },
            { title: 'Reverse via ∫', detail: 'Integrate a → v (+C), integrate v → x (+C)' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ma-random-vars',
    code: 'MAV-12-07',
    title: 'Random variables',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Explains discrete probability distributions (expectation $E(X)$ and variance), continuous PDFs and CDFs (where probabilities are areas under a curve), and the bell-shaped Normal Distribution ($68\\text{–}95\\text{–}99.7$ empirical rule and $z$-scores).',
    startHere:
      'If you roll a die, outcomes jump in whole numbers ($1, 2, 3\\dots$ — discrete). If you measure human heights, outcomes flow smoothly across decimals (continuous), so we find the chance of falling inside a range by measuring area under a smooth curve.',
    examFocus: [
      'Discrete: $\\Sigma P(x) = 1$, mean $E(X) = \\Sigma x P(x)$, variance $\\operatorname{Var}(X) = \\Sigma x^2 P(x) - \\mu^2$.',
      'Continuous PDF $f(x) \\ge 0$ with total area $\\int_a^b f(x)\\,dx = 1$; CDF $F(x) = \\int_a^x f(t)\\,dt$ so median solves $F(m) = 0.5$.',
      'Normal curve: use $z = \\frac{x - \\mu}{\\sigma}$ to see how many standard deviations a score sits above or below the mean.',
    ],
    sections: [
      {
        id: 'ma-rv-normal',
        title: 'Discrete vs continuous distributions & Normal $z$-scores',
        syllabusTag: 'MAV-12-07 · Random variables & normal distribution',
        summary:
          '$z$-scores put completely different tests (like Maths vs Physics) onto one fair ruler measured in standard deviations from the mean.',
        points: [
          {
            heading: 'Worked example: comparing two results with $z$-scores',
            explanation:
              'A raw score of 75 means something totally different if the class average was 60 vs 80.',
            workedExample: {
              title: 'Comparing scores across two subjects',
              problem:
                'Sam scored $78$ in Maths ($\\mu = 68, \\sigma = 5$) and $82$ in English ($\\mu = 74, \\sigma = 8$). Which result was relatively stronger?',
              steps: [
                'Maths $z = \\frac{78 - 68}{5} = +2.0$ (2 standard deviations above the mean—top ~2.5%!).',
                'English $z = \\frac{82 - 74}{8} = +1.0$ (1 standard deviation above the mean—top ~16%).',
              ],
              answer: 'Maths ($z = +2.0$) was relatively much stronger than English ($z = +1.0$).',
            },
          },
        ],
        formulas: [
          '$E(X) = \\Sigma xP(x), \\quad \\operatorname{Var}(X) = \\Sigma x^2P(x) - \\mu^2$',
          '$P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad z = \\frac{x - \\mu}{\\sigma}$',
        ],
        widget: 'normal-zscore',
      },
    ],
  },
  {
    moduleId: 'ma-financial-maths',
    code: 'MAV-12-08',
    title: 'Financial mathematics',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Models reducing-balance loans (home/car loans where interest compounds each period AND a repayment reduces the balance) and annuities (regular savings or drawdown accounts) using geometric series.',
    startHere:
      'Why does a $500,000 home loan end up costing nearly $900,000 over 30 years? Because every month the bank adds interest on what you still owe before subtracting your repayment. Using geometric series lets us calculate the exact balance after any month.',
    examFocus: [
      'Always convert the annual interest rate $r_{\\text{annual}}$ and years $n$ to match the payment frequency (e.g. monthly: divide rate by $12$, multiply years by $12$).',
      'Know the recurrence pattern for a loan: $A_1 = P(1+r) - M$, $A_2 = A_1(1+r) - M$, which expands into a geometric series for $M$.',
      'For annuities with regular deposits $M$ at the end of each period, sum the geometric series $FV = M\\frac{(1+r)^n - 1}{r}$.',
    ],
    sections: [
      {
        id: 'ma-fm-loans-annuities',
        title: 'Reducing-balance loans & annuities step by step',
        syllabusTag: 'MAV-12-08 · Loans & annuities via geometric series',
        summary:
          'Every loan or savings plan simply repeats two steps each month: grow by $(1+r)$, then add or subtract the payment $M$.',
        points: [
          {
            heading: 'Deriving the loan formula without memorising blindly',
            explanation:
              'After 1 month you owe $A_1 = P(1+r) - M$. After 2 months, $A_2 = P(1+r)^2 - M(1+r) - M$. After $n$ months when the loan hits $0$: $P(1+r)^n = M(1 + (1+r) + \\dots + (1+r)^{n-1})$, and summing that geometric series gives the exact monthly repayment $M$.',
            workedExample: {
              title: 'Future value of a regular savings annuity',
              problem:
                'You deposit $200 at the end of each month into an account paying $6\\%$ p.a. compounded monthly for 2 years. Find the total balance.',
              steps: [
                'Match units to months: $r = \\frac{0.06}{12} = 0.005$, $n = 2 \\times 12 = 24$ months.',
                'Apply geometric series sum: $FV = 200 \\times \\frac{(1.005)^{24} - 1}{0.005}$.',
                'Evaluate $(1.005)^{24} \\approx 1.12716$.',
              ],
              answer: '$FV \\approx 200 \\times \\frac{0.12716}{0.005} \\approx \\$5,086.39$ (you put in $4,800 and earned ~$286.39 interest).',
            },
          },
        ],
        flow: {
          caption: 'How a reducing-balance loan evolves each period',
          steps: [
            { title: 'Start Balance', detail: 'Amount still owing $A_{k-1}$' },
            { title: 'Add Interest', detail: 'Multiply by $(1 + r)$ for the period' },
            { title: 'Subtract Repayment', detail: 'Minus $M$ → new balance $A_k$' },
          ],
        },
      },
    ],
  },
];

export const MATH_ADVANCED_LEARN: SubjectLearn = {
  subjectId: 'math-advanced',
  subjectName: 'Mathematics Advanced',
  code: 'MA-11/12',
  overview:
    'A from-scratch guide to the NESA Mathematics Advanced 11–12 Syllabus (2024)—explaining intuition first, walking step-by-step through algebra, trigonometry, calculus, probability, normal distributions, and financial mathematics.',
  modules: MATH_ADVANCED_LEARN_MODULES,
};
