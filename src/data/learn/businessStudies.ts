import { ModuleLearn, SubjectLearn } from '../learnTypes';

export const BUSINESS_STUDIES_LEARN_MODULES: ModuleLearn[] = [
  {
    moduleId: 'bs-nature',
    code: 'PRELIM 9.1',
    title: 'Nature of business',
    year: 'Year 11',
    hours: '24 hrs (20%)',
    overview:
      'Builds your understanding of what a business actually is, why societies rely on businesses, how different businesses are structured and classified, what forces push or constrain them, and how they grow, mature, or close.',
    startHere:
      'Think about your morning: the phone alarm, the milk in your cereal, the bus or train, and the streaming app you open on the way to school or work. Behind each of those is an organisation turning raw inputs into something people value enough to pay for. This module teaches you how those organisations work from the ground up.',
    examFocus: [
      'Understand why businesses exist beyond just profit: employment, incomes, choice, innovation, entrepreneurship, wealth, and quality of life.',
      'Know the difference between unincorporated structures (sole trader, partnership — you and the business are legally the same) and incorporated structures (Pty Ltd, Ltd — the business is its own legal person).',
      'Explain how external forces (economy, laws, technology, society) shift jobs toward service, knowledge (quaternary), and personal-care (quinary) industries.',
      'Follow the 4 stages of the business life cycle and know what happens when a failing business shuts down (voluntary vs involuntary liquidation).',
    ],
    sections: [
      {
        id: 'role-of-business',
        title: 'Why businesses exist & what they do',
        syllabusTag: '9.1.1 · The nature of a business',
        summary:
          'At its simplest, a business is an organised effort by people to make and sell goods or services that satisfy needs and wants—hoping to earn a profit in return.',
        points: [
          {
            heading: 'Turning inputs into goods and services',
            explanation:
              'Every business takes raw ingredients (called inputs: materials, workers’ time, equipment, and ideas) and transforms them into a finished product that is more useful or convenient than the raw pieces on their own. That extra usefulness is called value adding.',
            analogy:
              'Flour, eggs, and sugar on a kitchen counter cost a few dollars. When a bakery mixes, bakes, and packages them into a birthday cake, customers gladly pay $50 because the bakery added time, skill, and convenience.',
            bullets: [
              'Goods are physical items you can touch and take home (a pair of shoes, a laptop, a loaf of bread).',
              'Services are helpful actions done for you (a haircut, a dental check-up, a rideshare trip, a music stream).',
              'Value adding is the reason customers pay more for the finished product than the raw materials cost.',
            ],
          },
          {
            heading: 'What profit really is (and why it matters)',
            explanation:
              'Revenue is all the money coming in from customers. Expenses are all the bills the business has to pay (rent, wages, electricity, stock). Profit is simply what is left over at the end.',
            workedExample: {
              title: 'Calculating simple profit',
              problem:
                'Sam runs a weekend smoothie cart. In one month, Sam sells 500 smoothies at $8 each. Ingredients, cups, and market stall fees cost $2,400.',
              steps: [
                'Calculate total revenue: $500 \\times \\$8 = \\$4,000$.',
                'Subtract all expenses: $\\$4,000 - \\$2,400 = \\$1,600$.',
              ],
              answer: 'Sam’s profit is $1,600 (this rewards Sam for taking the risk and can be saved or reinvested into a second blender).',
            },
            commonMistake: {
              misconception: 'Profit equals all the money in the cash register at the end of the day.',
              correction:
                'Money in the register is sales revenue. You only find profit after subtracting every single cost of running the business.',
            },
          },
          {
            heading: 'Seven ways businesses shape everyday life',
            explanation:
              'Even though owners start businesses to earn a living, those businesses ripple outward to support the whole community.',
            bullets: [
              'Employment: most jobs in Australia come from private businesses, giving people purpose and workplace skills.',
              'Incomes: businesses pay wages to staff, dividends (profit shares) to investors, and interest to lenders—money households then spend elsewhere.',
              'Choice: because competing businesses want your custom, you get different prices, styles, and quality levels.',
              'Innovation: businesses invent better ways to solve problems (think contactless payments, electric cars, or food delivery apps).',
              'Entrepreneurship and risk: founders risk their own savings and time to test new ideas; without risk-takers, new products wouldn’t appear.',
              'Wealth and quality of life: taxes paid by businesses and workers fund roads, hospitals, and schools, while useful goods and services make life easier.',
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Revenue',
            definition: 'Total money earned from selling goods or services before subtracting expenses.',
          },
          {
            term: 'Profit',
            definition: 'Money remaining after all business expenses are deducted from revenue ($\\text{Revenue} - \\text{Expenses}$).',
          },
          {
            term: 'Value adding',
            definition: 'Increasing the worth of raw inputs by transforming them into a finished good or helpful service.',
          },
          {
            term: 'Entrepreneur',
            definition: 'A person who spots an opportunity, organises resources, and takes on financial risk to build a business.',
          },
        ],
      },
      {
        id: 'types-of-businesses',
        title: 'How businesses are grouped & legally set up',
        syllabusTag: '9.1.2 · Classification & legal structure',
        summary:
          'Not all businesses look alike. We classify a business by how big it is, how far it sells, what kind of work it does, and what legal "container" it sits inside.',
        points: [
          {
            heading: 'Size and geographical reach',
            explanation:
              'Size tells us roughly how many people work there and how complex the organisation is. Reach tells us where its customers live.',
            bullets: [
              'Micro (0–4 staff), Small (5–19 staff, or under 100 in manufacturing), Medium (20–199 staff), Large (200+ staff). Businesses under 200 staff are grouped together as SMEs (Small to Medium Enterprises).',
              'Local: serves one neighbourhood or town (e.g. a corner café).',
              'National: operates across one country (e.g. Coles or Commonwealth Bank).',
              'Global (transnational): operates in multiple countries with overseas stores, offices, or factories (e.g. Atlassian, Apple, Aldi).',
            ],
          },
          {
            heading: 'The five industry sectors (from farm to personal care)',
            explanation:
              'Think of the economy as a chain from raw nature to finished things to helpful human services.',
            bullets: [
              'Primary: pulling raw resources directly from nature—farming, mining, fishing, forestry.',
              'Secondary: turning those raw materials into physical products—turning wheat into bread, iron ore into steel, timber into furniture.',
              'Tertiary: providing services instead of physical objects—retail shops, bus drivers, doctors, teachers.',
              'Quaternary (a knowledge-focused slice of tertiary): handling information and brainpower—software engineering, banking, consulting, media.',
              'Quinary (a home/personal slice of tertiary): services people used to do for themselves at home—childcare, aged care, restaurants, house cleaning.',
            ],
            example:
              'As machines automate factory and farm jobs, and more families have two working parents with busy schedules, Australia has shifted heavily toward quaternary (tech/finance) and quinary (hospitality/aged care) jobs.',
          },
          {
            heading: 'Legal structure: the big divide between you and a company',
            explanation:
              'When someone starts a business, they must choose a legal structure. The single most important question is: if the business goes broke and owes $200,000, can debt collectors take the owner’s personal house and car?',
            analogy:
              'An unincorporated business (sole trader or partnership) is like wearing a backpack—you and the business are the same person. An incorporated company (Pty Ltd or Ltd) is like creating a separate legal robot: the robot owns the shop, signs the lease, and owes the debts, shielding your personal savings (unless you signed a personal guarantee or broke the law).',
            bullets: [
              'Sole trader (1 owner, unincorporated): cheap and fast to start, you keep all profits, but you have unlimited liability (personal assets are on the line).',
              'Partnership (2–20 owners, unincorporated): partners pool money and skills, still have unlimited liability, and need clear agreements to prevent arguments.',
              'Private company — Pty Ltd (1–50 private shareholders, incorporated): "Proprietary Limited" means shares are sold privately (not on the stock exchange) and owners enjoy limited liability.',
              'Public company — Ltd (1+ shareholders, no limit, incorporated): listed on the Australian Securities Exchange (ASX) so anyone can buy shares; great for raising huge amounts of money, but heavily regulated and must publish audited accounts.',
              'Government Enterprise (GBE): owned by federal or state government to run essential services (e.g. Australia Post, Sydney Water). Some former GBEs like Qantas and Telstra were sold to private shareholders (privatisation).',
            ],
          },
          {
            heading: 'How owners pick a legal structure',
            explanation:
              'Three practical pressures guide the choice: size, ownership, and finance.',
            bullets: [
              'Size: a solo dog-walker doesn’t need a complex company; a national supermarket chain does.',
              'Ownership: if you want 100% control, stay a sole trader or private company; going public on the ASX means sharing control with thousands of shareholders.',
              'Finance: banks hesitate to lend big sums to one person, so growing firms incorporate to bring in investors who buy shares.',
            ],
          },
        ],
        table: {
          caption: 'Side-by-side guide to business legal structures',
          headers: ['Structure', 'Separate legal person?', 'Risk to personal assets', 'Owners', 'How it raises money'],
          rows: [
            ['Sole Trader', 'No (unincorporated)', 'Unlimited liability', '1 owner', 'Personal savings, bank loan'],
            ['Partnership', 'No (unincorporated)', 'Unlimited liability', '2–20 partners', 'Partners’ combined savings & loans'],
            ['Private Company (Pty Ltd)', 'Yes (incorporated)', 'Limited liability', '1–50 private shareholders', 'Private investors, retained profit'],
            ['Public Company (Ltd)', 'Yes (incorporated)', 'Limited liability', 'Unlimited (publicly traded)', 'Selling shares on ASX, bonds'],
            ['Government Enterprise', 'Yes (statutory/company)', 'Backed by government', 'Government', 'Taxpayer equity & service fees'],
          ],
        },
        keyTerms: [
          {
            term: 'Unlimited liability',
            definition: 'There is no legal wall between owner and business—if the business cannot pay debts, the owner’s personal property can be sold.',
          },
          {
            term: 'Limited liability',
            definition: 'Shareholders can only lose the money they put into buying shares; their house and personal savings are protected.',
          },
          {
            term: 'Incorporation',
            definition: 'The legal process of registering a company so it becomes its own "legal person" separate from its owners.',
          },
        ],
      },
      {
        id: 'influences-business-environment',
        title: 'Forces acting on a business (external, internal & stakeholders)',
        syllabusTag: '9.1.3 · Influences in the business environment',
        summary:
          'No business operates in a bubble. Some forces come from the outside world (which managers cannot control, only react to), while others come from inside the business (which managers shape directly).',
        points: [
          {
            heading: 'External influences: the weather outside the shop',
            explanation:
              'Managers cannot stop an interest rate rise or change national laws—they have to adapt to them.',
            bullets: [
              'Economic: booms (people spend freely) vs recessions (people cut back on luxuries).',
              'Financial: interest rates and how easy it is to borrow money from banks.',
              'Geographic: Australia’s location near fast-growing Asian markets, climate, and population trends.',
              'Social: changing tastes, work-from-home habits, environmental awareness, and ageing populations.',
              'Legal & Political: laws businesses must follow (e.g. minimum wage, safety rules, consumer guarantees) and government policies/taxes.',
              'Institutional: watchdogs and groups like the ACCC (fair competition), ASIC (companies), ATO (tax), and trade unions.',
              'Technological: new tools (AI, online stores, robots) that cut costs or make old products obsolete.',
              'Competitive situation & Markets: how many rivals exist, how easy it is for new rivals to enter, and changing global financial/labour markets.',
            ],
          },
          {
            heading: 'Internal influences: what managers control inside',
            explanation:
              'Inside the walls of the business, managers make direct choices about five areas.',
            bullets: [
              'Products: what goods/services to sell and how complex they are to make.',
              'Location: being near customers (retail), cheap land/highways (warehouses), or online.',
              'Resources: money, equipment, raw materials, and skilled staff.',
              'Management & Business culture: whether the workplace feels formal and strict or collaborative and experimental ("how we do things around here").',
            ],
          },
          {
            heading: 'Stakeholders: everyone affected by the business',
            explanation:
              'A stakeholder is any person or group who has an interest in—or is affected by—what a business does. Different stakeholders often want opposite things!',
            example:
              'Customers want lower prices and higher quality, workers want higher pay, shareholders want bigger profits, and neighbours want less noise and pollution. Good management balances these competing pulls.',
          },
        ],
        recall: [
          {
            question: 'What is the practical difference between an internal influence and an external influence?',
            answer:
              'Managers can directly change internal influences (like location, staff, or culture), whereas they have little or no control over external influences (like interest rates or new laws) and must adapt to them.',
          },
        ],
      },
      {
        id: 'business-life-cycle',
        title: 'The business life cycle: from launch to renewal or closure',
        syllabusTag: '9.1.4 · Business growth and decline',
        summary:
          'Just like living things, businesses go through predictable stages—and face different headaches at every stage.',
        points: [
          {
            heading: 'The four stages and how managers respond',
            explanation:
              'As sales grow over time, a business moves from survival mode to expansion, plateauing, and eventually a fork in the road.',
            bullets: [
              '1. Establishment (birth): few customers, high startup costs, cash is tight. Goal: survive and build a reliable customer base.',
              '2. Growth (rapid expansion): sales jump, new staff are hired, systems strain. Risk: growing too fast and running out of cash to pay bills before customers pay you.',
              '3. Maturity (plateau): sales flatten out and rivals copy your product. Goal: cut waste, refresh branding, and defend market share.',
              '4. Post-maturity (three paths): Renewal (launch new products/markets to grow again), Steady state (keep humming at current size), or Decline (falling sales leading toward failure).',
            ],
          },
          {
            heading: 'Why businesses decline and how they close',
            explanation:
              'Businesses rarely fail overnight. Usually decline comes from ignoring customer shifts, under-pricing, poor cash control, or taking on too much debt.',
            bullets: [
              'Voluntary cessation: the owner decides to close cleanly (e.g. retiring) and pays off all remaining debts.',
              'Involuntary cessation: creditors (people owed money) force the closure because the business cannot pay its bills.',
              'Bankruptcy (for sole traders/partnerships) vs Liquidation (for companies): a liquidator sells off all business assets to repay creditors as fairly as possible—leaving workers out of jobs, suppliers unpaid, and shareholders losing their investment.',
            ],
          },
        ],
        timeline: {
          caption: 'The four stages of the business life cycle',
          events: [
            { date: 'Stage 1', title: 'Establishment', detail: 'High costs, slow sales, negative/low cash flow—focus on surviving and winning first customers.' },
            { date: 'Stage 2', title: 'Growth', detail: 'Rising sales and staff numbers—focus on keeping quality high and controlling cash as you expand.' },
            { date: 'Stage 3', title: 'Maturity', detail: 'Market saturates and sales plateau—focus on efficiency, differentiation, and defending share.' },
            { date: 'Stage 4', title: 'Post-maturity', detail: 'Fork in the road: innovate for Renewal, hold Steady State, or slide into Decline and liquidation.' },
          ],
        },
        keyTerms: [
          {
            term: 'Liquidation',
            definition: 'When a company’s assets are sold off by an independent liquidator to pay back as much debt as possible before the company closes.',
          },
          {
            term: 'Stakeholder',
            definition: 'Anyone affected by a business’s actions—owners, employees, customers, suppliers, lenders, and the local community.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-management',
    code: 'PRELIM 9.2',
    title: 'Business management',
    year: 'Year 11',
    hours: '48 hrs (40%)',
    overview:
      'Explains what managers actually do all day: setting mixed goals, choosing a leadership style, coordinating the four core business functions (operations, marketing, finance, HR), acting ethically, and steering a business through change.',
    startHere:
      'Imagine running a busy café with 12 staff. You need coffee beans delivered on time, customers hearing about your lunch special, enough cash in the bank on payday, and staff who actually enjoy working for you. Management is the art of getting all four parts moving in the same direction.',
    examFocus: [
      'Explain how the 4 key business functions depend on each other (operations, marketing, finance, human resources).',
      'Compare the 3 management approaches: Classical (top-down rules), Behavioural (people & teams), and Contingency (adapting to the situation).',
      'Read the three core financial statements: Cash Flow Statement (cash in/out), Income Statement (revenue − expenses = profit), and Balance Sheet (Assets = Liabilities + Owner’s Equity).',
      'Understand why employees resist change and practical steps managers use to overcome resistance.',
    ],
    sections: [
      {
        id: 'nature-of-management',
        title: 'What effective managers do & business goals',
        syllabusTag: '9.2.1 · Nature of management',
        summary:
          'Management is working with and through other people to achieve business goals efficiently (without wasting resources) and effectively (getting the right result).',
        points: [
          {
            heading: 'Essential management skills',
            explanation:
              'Technical know-how isn’t enough once you lead others; managers rely on human and big-picture thinking skills.',
            bullets: [
              'Interpersonal & Communication: listening clearly, giving constructive feedback, and motivating people.',
              'Strategic thinking & Vision: seeing 3–5 years ahead instead of only putting out today’s fires.',
              'Problem-solving & Decision-making: weighing risks and choosing a workable path forward.',
              'Flexibility & Reconciling conflicting interests: balancing customers, staff, and owners when their wants clash.',
            ],
          },
          {
            heading: 'Balancing financial, social, and environmental goals',
            explanation:
              'Businesses juggle multiple goals at once—chasing short-term profit by cutting safety or polluting usually backfires.',
            bullets: [
              'Financial goals: Profit (surplus), Market share (slice of total industry sales), Growth (expanding stores/revenue), and Share price (for public companies).',
              'Social & Environmental goals: fair community contribution, safe workplaces, reducing waste/emissions (sustainability).',
              'Staff involvement: inviting workers to suggest improvements (innovation), mentoring, training, and motivation makes goals easier to hit.',
            ],
          },
        ],
      },
      {
        id: 'management-approaches',
        title: 'Three styles of management: Classical, Behavioural & Contingency',
        syllabusTag: '9.2.2 · Management approaches',
        summary:
          'Over the past century, thinkers developed three main ways to organise people at work.',
        points: [
          {
            heading: 'Comparing the three approaches',
            explanation:
              'Think of these as three different answers to the question: "How do we get the best work out of people?"',
            bullets: [
              'Classical (scientific/top-down): assumes workers are mainly motivated by money and need clear rules. Focuses on planning, organising, controlling, a tall pyramid hierarchy, and an autocratic boss who decides alone and gives orders.',
              'Behavioural (human-centred): recognises people work better when respected, heard, and part of a team. Focuses on leading, motivating, communicating, flatter teams, and a participative/democratic style where staff help shape decisions.',
              'Contingency (adaptable): says there is no single "best" style—a crisis (like a factory fire) calls for fast autocratic commands, while designing a new app calls for democratic teamwork.',
            ],
            commonMistake: {
              misconception: 'Autocratic management is always bad and democratic is always good.',
              correction:
                'Autocratic leadership works well in emergencies or with brand-new unskilled staff needing step-by-step instructions; democratic works best with skilled, creative teams when there is time to consult.',
            },
          },
        ],
        table: {
          caption: 'Classical vs Behavioural vs Contingency management',
          headers: ['Approach', 'Core Functions', 'Structure', 'Leadership Style', 'Best Used When...'],
          rows: [
            ['Classical', 'Plan, Organise, Control', 'Tall pyramid hierarchy', 'Autocratic (one-way orders)', 'Tasks are repetitive or urgent crises hit'],
            ['Behavioural', 'Lead, Motivate, Communicate', 'Flat / team-based', 'Participative / democratic', 'Work needs creativity, trust, and teamwork'],
            ['Contingency', 'Blend whatever fits', 'Flexible', 'Adapts to situation', 'Environments shift rapidly'],
          ],
        },
      },
      {
        id: 'management-process',
        title: 'The four key business functions & reading financial statements',
        syllabusTag: '9.2.3 · Coordinating operations, marketing, finance & HR',
        summary:
          'Every business—from a local gym to an airline—runs on four interconnected engines: Operations, Marketing, Finance, and Human Resources.',
        points: [
          {
            heading: 'How the four engines depend on each other',
            explanation:
              'Interdependence means a decision in one department immediately affects the other three.',
            bullets: [
              'Operations (making it): turns inputs into goods/services and checks quality.',
              'Marketing (selling it): identifies the target market (who is buying) and designs the 4 Ps—Product, Price, Promotion, Place.',
              'Human Resources (staffing it): recruits, trains, pays via employment contracts, and handles staff departures (voluntary resignation/retirement or involuntary retrenchment/dismissal).',
              'Finance (funding & tracking it): ensures cash is available and measures whether the business is healthy.',
            ],
            example:
              'If Marketing launches a 50% off weekend sale without telling Operations or HR, the warehouse runs out of stock and too few staff are rostered on—angry customers hurt the whole brand.',
          },
          {
            heading: 'The three financial statements decoded from zero',
            explanation:
              'Accountants summarise a business’s money using three different reports, because each answers a completely different question.',
            bullets: [
              'Cash Flow Statement: "Do we have enough actual cash right now to pay bills?" Tracks cash inflows (sales received) minus cash outflows (rent, wages paid).',
              'Income Statement (Revenue Statement): "Did we make a profit over the year?" Calculates Sales Revenue minus Cost of Goods Sold (COGS) = Gross Profit, then subtracts Operating Expenses = Net Profit.',
              'Balance Sheet: "What do we own and owe on one exact date?" Lists Assets (what we own: cash, stock, vans), Liabilities (what we owe: loans, unpaid supplier bills), and Owner’s Equity (owner’s net stake). Must always balance: $\\text{Assets} = \\text{Liabilities} + \\text{Owner’s Equity}$.',
            ],
            workedExample: {
              title: 'Reading a mini Income Statement',
              problem:
                'A shoe shop sells $100,000 of sneakers in a year. Those sneakers cost $45,000 from the wholesaler (COGS). Rent, wages, and power cost $35,000.',
              steps: [
                'Gross Profit = Revenue − COGS = $\\$100,000 - \\$45,000 = \\$55,000$.',
                'Net Profit = Gross Profit − Operating Expenses = $\\$55,000 - \\$35,000 = \\$20,000$.',
              ],
              answer: 'Gross Profit is $55,000 and Net Profit is $20,000.',
            },
          },
          {
            heading: 'Ethical business behaviour',
            explanation:
              'Ethics goes beyond just obeying the law—it asks whether a decision is fair, honest, and transparent (triple bottom line: profit, people, planet).',
          },
        ],
        formulas: [
          '$\\text{Gross Profit} = \\text{Sales} - \\text{COGS}$',
          '$\\text{Net Profit} = \\text{Gross Profit} - \\text{Expenses}$',
          '$\\text{Assets} = \\text{Liabilities} + \\text{Owner’s Equity}$',
        ],
      },
      {
        id: 'management-and-change',
        title: 'Steering a business through change',
        syllabusTag: '9.2.4 · Management and change',
        summary:
          'Markets, technology, and laws shift constantly. Managers use data to spot when change is needed and guide nervous staff through the transition.',
        points: [
          {
            heading: 'Spotting the need for change & overcoming resistance',
            explanation:
              'Business Information Systems (BIS) collect real-time sales, stock, and customer data so managers spot problems early instead of guessing.',
            bullets: [
              'Why people resist change: fear of losing their job, extra workload to retrain, disruption to comfortable routines, or unclear reasons.',
              'How managers help: communicate honestly early on, involve staff in planning, set realistic achievable goals, provide training, and bring in external management consultants for specialist advice.',
            ],
          },
        ],
        recall: [
          {
            question: 'Can a profitable business still run out of cash? Which statement shows this?',
            answer:
              'Yes! If customers buy on credit and pay 60 days later while rent is due today, profit on paper looks fine but cash runs dry. The Cash Flow Statement reveals cash timing problems.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-planning',
    code: 'PRELIM 9.3',
    title: 'Business planning',
    year: 'Year 11',
    hours: '48 hrs (40%)',
    overview:
      'Walks step-by-step through starting and planning a small-to-medium enterprise (SME): how to enter the market, legal/tax obligations, forecasting break-even sales and cash flow, and avoiding the classic traps that sink new startups.',
    startHere:
      'Have you ever thought, "I could open a café or launch an online clothing brand"? Good ideas fail every day without a roadmap. This module walks you through every step of turning a raw idea into a concrete, stress-tested small business plan.',
    examFocus: [
      'Understand why SMEs matter to Australia (jobs, GDP, innovation) and why many fail early (cash shortages, lack of planning).',
      'Compare the 3 ways to start: starting from scratch, buying an existing business, or buying a franchise.',
      'Calculate and interpret Break-Even Point: the exact number of units you must sell just to cover your costs ($0 profit, $0 loss).',
      'Spot critical failure traps like over-extension of finance, poor record-keeping, and failing to monitor budgets.',
    ],
    sections: [
      {
        id: 'smes-and-influences',
        title: 'SMEs & deciding how to start',
        syllabusTag: '9.3.1–9.3.2 · SMEs & influences in establishing a business',
        summary:
          'Small to Medium Enterprises (fewer than 200 employees) make up over 99% of Australian businesses and drive employment, exports, and new ideas.',
        points: [
          {
            heading: 'Three ways into business: New vs Existing vs Franchise',
            explanation:
              'Before opening the doors, an entrepreneur chooses one of three entry paths—each trading off freedom against certainty.',
            bullets: [
              'Start from scratch: total freedom to design your brand and keep costs low, but zero existing customers and high uncertainty.',
              'Buy an existing business: you inherit established customers, suppliers, and sales history—though you might also inherit hidden bad debts or a sour reputation.',
              'Buy a franchise (e.g. Boost Juice, McDonald’s): you pay fees to use a proven brand, recipes, and training—lower failure risk, but strict rules and ongoing royalty fees.',
            ],
          },
          {
            heading: 'Practical setup checks: location, money, people & laws',
            explanation:
              'Founders also check personal readiness (skills, motivation, support networks like Business.gov.au or accountants), market demand, and legal basics.',
            bullets: [
              'Finance: equity (owner’s own savings/investors—no repayments, shared control) vs debt (bank loan/overdraft—keep control, must pay back with interest).',
              'Legal rules: register a business name (ASIC), check council zoning (can you run a workshop on that street?), food/health licences.',
              'Staffing costs: you pay not just the hourly wage, but non-wage "on-costs" like superannuation, holiday leave, and workers’ compensation insurance.',
              'Taxes: Federal (income tax, company tax, GST 10%), State (payroll tax above thresholds, stamp duty), and Local (council rates).',
            ],
          },
        ],
        table: {
          caption: 'Comparing the three ways to start a business',
          headers: ['Option', 'Biggest Advantage', 'Biggest Risk'],
          rows: [
            ['Start from scratch', 'Full creative freedom, no inherited baggage', 'Slow start, no proven cash flow'],
            ['Buy existing', 'Instant customers, equipment, and track record', 'Paying for overstated goodwill or hidden flaws'],
            ['Buy a franchise', 'Proven system, brand recognition, training', 'High upfront cost, royalties, little freedom'],
          ],
        },
      },
      {
        id: 'business-planning-process',
        title: 'Writing a business plan & forecasting break-even',
        syllabusTag: '9.3.3 · Situational analysis, forecasting & monitoring',
        summary:
          'A business plan turns optimism into numbers: where are we starting, where do we want to go, how many sales do we need to survive, and how will we check progress?',
        points: [
          {
            heading: 'SWOT analysis & organising resources',
            explanation:
              'Planning starts with an honest snapshot called a SWOT analysis: Strengths and Weaknesses (inside the business) paired with Opportunities and Threats (outside in the market). From there, you set clear goals and line up operations, marketing, finance, and staff.',
          },
          {
            heading: 'Forecasting: Fixed costs, Variable costs & Break-even',
            explanation:
              'Before spending a dollar, owners split expenses into two buckets to calculate the Break-Even Point (the minimum sales needed so you don’t lose money).',
            analogy:
              'Imagine renting a market stall for $200 a day (fixed cost—you pay $200 even if nobody buys anything). Each lemonade costs $1 in lemons and cups (variable cost—it rises with every cup made) and sells for $5. Every cup leaves $4 ($5 − $1) toward paying off the $200 stall fee. Sell 50 cups ($200 ÷ $4) and you hit $0 profit—from cup 51 onward, you make money!',
            workedExample: {
              title: 'Step-by-step break-even calculation',
              problem:
                'A small t-shirt printer pays $3,000/month in rent and insurance (fixed costs). Each shirt costs $10 to buy and print (variable cost) and sells for $25.',
              steps: [
                'Find the contribution margin per shirt (how much each sale contributes toward fixed costs): $\\text{Price} - \\text{Variable Cost} = \\$25 - \\$10 = \\$15$.',
                'Divide fixed costs by contribution margin: $\\text{BEP} = \\frac{\\$3,000}{\\$15} = 200\\text{ shirts}$.',
              ],
              answer: 'The business must sell 200 shirts per month to break even ($5,000 revenue = $5,000 total costs).',
            },
            bullets: [
              'Cash flow projections estimate month-by-month cash in and cash out so you spot tight months in advance.',
              'Monitoring & corrective action: compare actual sales, budgets, and profits against the plan every month and adjust quickly if reality falls short.',
            ],
          },
          {
            heading: 'Why startups fail (and how to survive)',
            explanation:
              'Most SME failures trace back to avoidable traps: skipping a business plan, borrowing too heavily (over-extension of finance), ignoring trends, losing their competitive advantage, or underusing technology.',
          },
        ],
        formulas: [
          '$\\text{Total Cost (TC)} = \\text{Fixed Costs (FC)} + (\\text{Variable Cost per unit} \\times \\text{Quantity})$',
          '$\\text{Break-Even Quantity} = \\frac{\\text{Total Fixed Costs}}{\\text{Unit Selling Price} - \\text{Unit Variable Cost}}$',
        ],
        widget: 'break-even',
        recall: [
          {
            question: 'If rent increases, what happens to the break-even point?',
            answer:
              'Fixed costs rise, so the business must sell more units (higher break-even quantity) just to cover costs.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-operations',
    code: 'HSC 10.1',
    title: 'Operations',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Examines how large businesses turn raw inputs into finished goods or services at scale—balancing cost and quality, navigating global supply chains and ethics, scheduling work, managing inventory, and choosing operations strategies.',
    startHere:
      'Think of Operations as the engine room of a large company like Apple, Woolworths, or Qantas. How do millions of parts arrive at the right factory on time, get assembled without defects, and reach customers without costing a fortune? This module breaks down the step-by-step system.',
    examFocus: [
      'Explain the two big competitive choices in operations: Cost leadership (lowest cost) vs Good/Service differentiation (unique quality/features).',
      'Distinguish transformed resources (materials, information, customers) from transforming resources (human resources, facilities).',
      'Apply scheduling tools (Gantt charts, Critical Path Analysis) and understand the 4 Vs (Volume, Variety, Variation in demand, Visibility).',
      'Evaluate key strategies: Supply chain & global sourcing, Outsourcing, Inventory (JIT, FIFO, LIFO), Quality (control, assurance, improvement), and overcoming resistance to change.',
    ],
    sections: [
      {
        id: 'ops-role-influences',
        title: 'The strategic role of operations & outside pressures',
        syllabusTag: '10.1.1–10.1.2 · Role & influences on operations',
        summary:
          'Operations isn’t just factory work—how efficiently a company produces goods or delivers services determines whether it can beat rivals on price or quality.',
        points: [
          {
            heading: 'Cost leadership vs Differentiation',
            explanation:
              'Businesses pick a core game plan for competing in their market.',
            bullets: [
              'Cost leadership: becoming the lowest-cost producer so you can charge low prices and still profit (e.g. Aldi or Kmart buying in huge bulk and keeping stores simple).',
              'Good/service differentiation: offering standout quality, features, speed, or custom options so customers pay more (e.g. Apple or Miele).',
              'Interdependence: Operations relies on Finance for machine budgets, HR for skilled technicians, and Marketing to know what features customers want.',
            ],
          },
          {
            heading: 'Influences & Corporate Social Responsibility (CSR)',
            explanation:
              'Globalisation, new tech, tough cost-based competition, government rules, and environmental expectations all reshape how factories and service centres operate.',
            bullets: [
              'Legal compliance is the bare minimum required by law (e.g. paying minimum wages, following safety codes).',
              'Ethical responsibility goes further—doing the right thing even when local laws are weak (e.g. auditing overseas suppliers so there is no child labour, cutting packaging waste).',
            ],
            commonMistake: {
              misconception: 'Legal compliance and ethical responsibility are the same thing.',
              correction:
                'Legal compliance means obeying the law to avoid fines; ethical responsibility means voluntarily choosing fair, sustainable practices even when the law does not force you to.',
            },
          },
        ],
      },
      {
        id: 'ops-processes',
        title: 'Inside the operations engine: Inputs → Transformation → Outputs',
        syllabusTag: '10.1.3 · Operations processes',
        summary:
          'Every operations system follows a simple three-part pipeline: take inputs, transform them, and deliver outputs.',
        points: [
          {
            heading: 'Inputs: what goes in (Transformed vs Transforming)',
            explanation:
              'Inputs fall into two easy-to-remember groups: the things being changed, and the tools/people doing the changing.',
            bullets: [
              'Transformed resources (changed during the process): Materials (steel, flour), Information (customer orders, medical scans), and Customers themselves (a hairdresser transforms your hair; a flight moves you).',
              'Transforming resources (do the changing): Human resources (staff) and Facilities (factories, ovens, hospitals, software).',
            ],
          },
          {
            heading: 'Transformation: the 4 Vs & scheduling tools',
            explanation:
              'How a business sets up its workflow depends on four characteristics (the 4 Vs) and careful scheduling.',
            bullets: [
              'Volume (how many units), Variety (how many different designs), Variation in demand (seasonal spikes), Visibility (how closely customers watch—high in a restaurant, low in a car factory).',
              'Gantt chart: a horizontal bar timeline showing which tasks happen when and which overlap.',
              'Critical Path Analysis (CPA): a network diagram mapping task times to find the longest chain of dependent tasks—telling managers the shortest possible time to finish the entire project.',
            ],
            workedExample: {
              title: 'Reading a simple Critical Path',
              problem:
                'To launch a product: Path A takes 2 weeks (design) + 6 weeks (build) = 8 weeks. Path B takes 3 weeks (ad photoshoot) + 2 weeks (print posters) = 5 weeks, running at the same time.',
              steps: [
                'Compare parallel paths from start to finish: Path A = 8 weeks, Path B = 5 weeks.',
                'The longest path is the Critical Path because delaying it delays the whole launch.',
              ],
              answer: 'Minimum completion time is 8 weeks (Path A is the critical path; Path B has 3 weeks of spare "float" time).',
            },
          },
          {
            heading: 'Outputs: customer service & warranties',
            explanation:
              'Operations doesn’t stop when a box leaves the warehouse—helpful customer service and reliable warranties (promises to fix/replace faulty items) prove quality.',
          },
        ],
        flow: {
          caption: 'The operations transformation pipeline',
          steps: [
            { title: 'Inputs', detail: 'Materials, information & customers + staff & facilities' },
            { title: 'Transformation', detail: 'Design, scheduling (Gantt/CPA), tech & monitoring' },
            { title: 'Outputs', detail: 'Finished goods/services + customer service & warranties' },
          ],
        },
      },
      {
        id: 'ops-strategies',
        title: 'Operations strategies: improving quality, speed & cost',
        syllabusTag: '10.1.4 · Operations strategies',
        summary:
          'Managers choose from a toolkit of strategies to hit six performance goals: quality, speed, dependability, flexibility, customisation, and cost.',
        points: [
          {
            heading: 'Supply chain, outsourcing & technology',
            explanation:
              'Getting parts from around the world requires balancing lower costs against supply risks.',
            bullets: [
              'Supply chain management: coordinating logistics (transport/storage), e-commerce, and global sourcing (buying inputs from the best country).',
              'Outsourcing: paying a specialist outside firm to handle a task (e.g. IT support or manufacturing)—cuts costs and taps expertise, but reduces direct control and risks quality/privacy issues.',
              'Technology: leading-edge (brand-new tech—gives first-mover edge but expensive/buggy) vs established (proven, reliable tech like standard barcoding).',
            ],
          },
          {
            heading: 'Inventory & Quality management',
            explanation:
              'Holding spare stock protects against sudden orders, yet costs warehouse rent and risks items spoiling or going out of style.',
            bullets: [
              'Just-In-Time (JIT): ordering stock to arrive right as it is needed—saves huge storage costs, though one shipping delay can halt production.',
              'FIFO (First-In, First-Out: oldest stock sold first—essential for milk/food) vs LIFO (Last-In, First-Out: accounting assumption costing newest stock first).',
              'Three levels of Quality: Control (inspecting finished products to catch defects), Assurance (building systems like ISO 9001 so defects don’t happen), and Continuous Improvement (everyone constantly finding tiny ways to improve).',
            ],
          },
          {
            heading: 'Overcoming resistance to change & global factors',
            explanation:
              'Upgrading operations triggers resistance due to financial costs (buying machines, redundancy payouts, retraining, factory layout changes) and inertia (fear of the unknown). Global scale, R&D, and scanning global competitors keep operations sharp.',
          },
        ],
        recall: [
          {
            question: 'What is the risk of switching completely to Just-In-Time (JIT) inventory?',
            answer:
              'Because there is almost no buffer stock in the warehouse, any sudden spike in customer orders or supplier/shipping delay can stop production completely.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-marketing',
    code: 'HSC 10.2',
    title: 'Marketing',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Explains how businesses understand customers, follow consumer laws and ethics, plan a marketing campaign from research to launch, and use the 7 Ps plus digital and global marketing strategies.',
    startHere:
      'Marketing is much bigger than flashy ads. It starts with figuring out what people actually need, designing the right product at a fair price, making it easy to buy, and then telling the right audience why it helps them.',
    examFocus: [
      'Distinguish between the three historical approaches: Production (make more), Selling (push hard), and Marketing (start with customer wants).',
      'Know Australian Consumer Law protections (no misleading ads, implied conditions, warranties, price discrimination).',
      'Follow the 6-step Marketing Process from SWOT & market research through to monitoring and revising.',
      'Apply the marketing mix: Product, Price, Promotion, Place + People, Processes, Physical evidence (for services), plus e-marketing and global standardisation vs customisation.',
    ],
    sections: [
      {
        id: 'mkt-role-influences',
        title: 'What marketing does & what shapes customer choices',
        syllabusTag: '10.2.1–10.2.2 · Role & influences on marketing',
        summary:
          'Modern marketing puts the customer at the centre of business planning, while respecting consumer protection laws and ethical boundaries.',
        points: [
          {
            heading: 'Evolution of marketing & types of markets',
            explanation:
              'A century ago, companies focused on building factories fast (production approach) or using pushy salespeople (selling approach). Today’s marketing approach researches what customers actually want first.',
            bullets: [
              'Types of markets: Resource (farming/mining), Industrial (businesses buying parts), Intermediate (wholesalers/retailers), Consumer (everyday shoppers—split into Mass markets for everyone like milk vs Niche markets for small specific groups like gluten-free vegan snacks).',
            ],
          },
          {
            heading: 'Why customers buy, consumer laws & ethics',
            explanation:
              'Four forces steer shoppers: Psychological (motives, attitudes), Sociocultural (family, peers, culture), Economic (income/boom/recession), and Government (taxes/interest rates).',
            bullets: [
              'Consumer laws (Competition and Consumer Act 2010): ban deceptive/misleading ads (like fake "50% off" prices), unfair price discrimination, and require implied conditions (products must be fit for purpose and match description) plus warranties.',
              'Marketing ethics: truth and good taste in ads, safety around products that harm health (junk food aimed at kids), fair competition, and avoiding "sugging" (pretending a sales pitch is a survey).',
            ],
          },
        ],
      },
      {
        id: 'mkt-process-strategies',
        title: 'The marketing process & the 7 Ps toolkit',
        syllabusTag: '10.2.3–10.2.4 · Marketing process & strategies',
        summary:
          'Marketers move through a logical sequence from research to picking a target audience, then pull levers across Product, Price, Promotion, Place, People, Processes, and Physical evidence.',
        points: [
          {
            heading: 'The 6-step marketing process & Product Life Cycle',
            explanation:
              'Every campaign asks: Where are we? Who are we serving? Did it work?',
            bullets: [
              '1. Situational analysis: SWOT + where the product sits in its Product Life Cycle (Introduction → Growth → Maturity → Decline).',
              '2. Market research: gathering primary data (your own surveys/interviews) and secondary data (ABS stats/industry reports).',
              '3. Establish market objectives (e.g. grow market share by 5%) and 4. Identify target markets.',
              '5. Develop marketing strategies (the 7 Ps) and 6. Implement, monitor & control (compare actual sales against financial forecasts and tweak).',
            ],
          },
          {
            heading: 'Segmentation, differentiation & the 7 Ps',
            explanation:
              'Instead of shouting at everyone, businesses slice the market into groups (segmentation: by age/income, location, lifestyle, or loyalty), stand out (differentiation), and shape how customers picture the brand (positioning).',
            bullets: [
              'Product: features, branding (logos/reputation), and protective/eye-catching packaging.',
              'Price: methods (cost-based, market-based, competition-based) and strategies—Skimming (high launch price for early adopters), Penetration (low launch price to grab share fast), Loss leaders (under-cost item to lure shoppers in), Price points ($19/$49/$99 tiers). Higher price often signals higher quality.',
              'Promotion: Advertising, Personal selling, Sales promotions (coupons/samples), Publicity/PR—plus opinion leaders (influencers/experts) and word of mouth.',
              'Place (distribution): Intensive (everywhere like Coca-Cola), Selective (chosen stores like Nike), Exclusive (one luxury boutique like Rolex), plus transport and warehousing.',
              'Extra 3 Ps for services: People (friendly staff), Processes (fast booking/checkout), Physical evidence (clean clinic, polished website).',
              'E-marketing & Global marketing: social media, email, SEO; globally choosing between Standardisation (same product/ad everywhere to save cost, e.g. iPhone) and Customisation (adapting to local tastes, e.g. McDonald’s local menus).',
            ],
          },
        ],
        flow: {
          caption: 'The marketing planning cycle',
          steps: [
            { title: 'SWOT & Research', detail: 'Analyse position & gather customer data' },
            { title: 'Objectives & Target', detail: 'Set measurable goals & pick segment' },
            { title: '7 Ps Strategies', detail: 'Build product, price, promo & place mix' },
            { title: 'Monitor & Revise', detail: 'Track forecasts vs actuals & adjust' },
          ],
        },
        recall: [
          {
            question: 'When would a business use price skimming instead of penetration pricing?',
            answer:
              'Price skimming suits innovative, high-prestige products (like a new flagship phone) where early adopters will pay top dollar before competitors catch up. Penetration pricing suits entering a crowded market to win customers quickly.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-finance',
    code: 'HSC 10.3',
    title: 'Finance',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Teaches how businesses fund growth (internal vs external debt and equity), read financial health using five core ratios, spot misleading accounting tricks, and manage cash flow, working capital, profitability, and global currency risk.',
    startHere:
      'If Operations builds the product and Marketing brings in customers, Finance keeps the oxygen flowing. Even great ideas collapse if a business borrows the wrong kind of loan, runs out of cash on payday, or loses money on currency swings. This module shows you how managers diagnose and fix money problems.',
    examFocus: [
      'Distinguish the 5 financial objectives: Profitability, Growth, Efficiency, Liquidity (short-term bills), and Solvency (long-term debt survival).',
      'Match finance term to purpose: short-term debt (overdraft, factoring) for daily cash gaps; long-term debt/equity (mortgage, shares) for factories and expansion.',
      'Calculate and interpret all 7 financial ratios (Current, Debt-to-Equity, Gross Profit, Net Profit, ROE, Expense, Accounts Receivable Turnover).',
      'Explain limitations of financial reports and strategies for cash flow, working capital, profitability, and global payment/hedging risk.',
    ],
    sections: [
      {
        id: 'fin-role-sources',
        title: 'Financial goals & where businesses get money',
        syllabusTag: '10.3.1–10.3.2 · Objectives & sources of finance',
        summary:
          'Financial management plans how much money a business needs, raises it on sensible terms, and tracks whether it is safe in both the short run and long run.',
        points: [
          {
            heading: 'Five financial objectives (and short vs long-term tension)',
            explanation:
              'A healthy business needs profit, yet profit alone isn’t enough if bills are due tomorrow.',
            bullets: [
              'Profitability: earning strong returns after costs.',
              'Growth: increasing size and market share over time.',
              'Efficiency: keeping expenses low and collecting unpaid invoices quickly.',
              'Liquidity: having enough cash or easily sold assets to pay short-term bills due within 12 months.',
              'Solvency: ability to repay long-term debts and survive over many years.',
            ],
            commonMistake: {
              misconception: 'Liquidity and solvency mean the same thing.',
              correction:
                'Liquidity is short-term survival (paying next month’s rent and wages). Solvency is long-term survival (managing multi-year loans without going broke).',
            },
          },
          {
            heading: 'Internal vs External finance (Debt vs Equity)',
            explanation:
              'Businesses raise funds from inside their own profits or from outside banks and investors.',
            bullets: [
              'Internal: Retained profits (keeping past profits inside the business instead of paying them out).',
              'External Short-term Debt (<12 months): Overdraft (flexible bank buffer), Commercial bills (short-term IOUs from big companies), Factoring (selling unpaid customer invoices to a finance company at a small discount for instant cash).',
              'External Long-term Debt (>12 months): Mortgage (loan secured against property), Debentures & Unsecured notes (loans raised from investors), Leasing (renting equipment instead of buying outright).',
              'External Equity: Ordinary shares (New issue/IPO, Rights issue to existing owners, Placements to big institutions, Share purchase plans) and Private equity (wealthy funds investing in private firms).',
              'Institutions & Rules: Banks, investment banks, super funds, and the ASX supply capital; ASIC polices corporate behaviour; company tax and global interest rates alter borrowing costs.',
            ],
          },
        ],
      },
      {
        id: 'fin-ratios-reporting',
        title: 'Diagnosing health with financial ratios & spotting report limits',
        syllabusTag: '10.3.3 · Processes, ratios & limitations',
        summary:
          'Raw dollar figures can mislead—a $1 million profit sounds huge until you learn the company spent $100 million to earn it. Ratios turn raw numbers into fair comparisons.',
        points: [
          {
            heading: 'The matching principle & the seven ratios',
            explanation:
              'Always match the length of the loan to the life of what you buy (never put a 10-year factory on a 30-day overdraft). Then check health across four categories using comparative analysis (against past years, industry benchmarks, and rivals).',
            workedExample: {
              title: 'Reading a business using ratios',
              problem:
                'A retailer has Current Assets = $120,000, Current Liabilities = $60,000, Sales = $500,000, and Accounts Receivable (unpaid customer invoices) = $50,000.',
              steps: [
                'Liquidity (Current Ratio) = $\\frac{\\$120,000}{\\$60,000} = 2.0 : 1$ (it has $2 of short-term assets for every $1 of short-term debt—healthy!).',
                'Efficiency (Accounts Receivable Turnover) = $\\frac{\\$500,000}{\\$50,000} = 10\\text{ times/year}$. Divide $365 \\div 10 = 36.5\\text{ days}$ on average to collect cash from credit customers.',
              ],
              answer: 'Strong liquidity ($2:1$) and reasonably prompt collection (~37 days).',
            },
          },
          {
            heading: 'Six ways financial reports can mislead (Limitations)',
            explanation:
              'Numbers on a page aren’t always the full truth—managers and investors must read the fine print.',
            bullets: [
              'Normalised earnings: removing one-off events (like selling a building) so profits look steady—can hide real volatility.',
              'Capitalising expenses: treating a day-to-day expense (like R&D) as an asset on the Balance Sheet, making this year’s profit look artificially higher.',
              'Valuing assets: listing a warehouse at what it cost 20 years ago (historical cost) instead of today’s market price.',
              'Timing issues & Debt repayments: pushing bills into next month or hiding when big loans fall due.',
              'Notes to financial statements: crucial explanations buried in small footnotes at the back.',
            ],
          },
        ],
        formulas: [
          '$\\text{Current Ratio} = \\frac{\\text{Current Assets}}{\\text{Current Liabilities}} \\qquad \\text{Debt to Equity} = \\frac{\\text{Total Liabilities}}{\\text{Total Equity}}$',
          '$\\text{Gross Profit Ratio} = \\frac{\\text{Gross Profit}}{\\text{Sales}} \\qquad \\text{Net Profit Ratio} = \\frac{\\text{Net Profit}}{\\text{Sales}} \\qquad \\text{ROE} = \\frac{\\text{Net Profit}}{\\text{Total Equity}}$',
          '$\\text{Expense Ratio} = \\frac{\\text{Total Expenses}}{\\text{Sales}} \\qquad \\text{Accounts Receivable Turnover} = \\frac{\\text{Sales}}{\\text{Accounts Receivable}}$',
        ],
        widget: 'financial-ratios',
      },
      {
        id: 'fin-strategies',
        title: 'Strategies to fix cash, working capital, profit & global risk',
        syllabusTag: '10.3.4 · Financial management strategies',
        summary:
          'Once ratios reveal a weak spot, finance managers pull specific levers to steady cash, cut waste, or shield international trade.',
        points: [
          {
            heading: 'Cash flow, working capital & profitability fixes',
            explanation:
              'Each problem has a targeted solution.',
            bullets: [
              'Cash flow management: spread supplier payments out (distribution of payments), offer small discounts for early customer payment, or use factoring.',
              'Working capital (Current Assets − Current Liabilities): tighten cash, chase overdue receivables, trim excess inventory, manage payables/overdrafts, or use sale-and-lease-back (sell your building for cash and rent it back).',
              'Profitability management: separate fixed vs variable costs, set cost centres to track department spending, and align revenue goals with marketing.',
            ],
          },
          {
            heading: 'Global financial management',
            explanation:
              'Trading across borders introduces currency swings (exchange rates), overseas interest rates, and trust risk.',
            bullets: [
              'Methods of international payment (safest to riskiest for the exporter): Payment in advance → Letter of credit (bank guarantees payment) → Bill of exchange → Clean payment (ship goods and trust buyer to pay later).',
              'Hedging & Derivatives: locking in today’s exchange rate via forward contracts or options so a sudden currency drop doesn’t wipe out profit.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-hr',
    code: 'HSC 10.4',
    title: 'Human resources',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Covers how large businesses recruit, legally employ, develop, motivate, reward, and resolve disputes with people—while complying with Australian workplace laws and measuring whether HR is actually working.',
    startHere:
      'Machines and software can be bought by any competitor. Often the only real advantage a company has is its people—how skilled, motivated, and safe they feel. Human Resource Management (HRM) is how a business hires, supports, pays, and resolves conflicts with its workforce.',
    examFocus: [
      'Know the Australian workplace safety net: National Employment Standards (NES), Modern Awards, Enterprise Agreements, and Common Law contracts.',
      'Follow the 4 HR processes: Acquisition (hiring), Development (training), Maintenance (retaining/supporting), and Separation (leaving).',
      'Compare HR strategies: job design, internal/external recruitment, monetary/non-monetary rewards, and dispute resolution escalation.',
      'Measure HR effectiveness using hard indicators: staff turnover, absenteeism, accidents, disputes, corporate culture, and worker satisfaction.',
    ],
    sections: [
      {
        id: 'hr-role-influences',
        title: 'Role of HR, workplace laws & outside influences',
        syllabusTag: '10.4.1–10.4.2 · Role & key influences on HR',
        summary:
          'HR aligns people with business strategy while operating inside a strict framework of Australian employment laws, unions, and changing social expectations.',
        points: [
          {
            heading: 'Strategic HR & outsourcing',
            explanation:
              'Rather than just doing payroll paperwork, strategic HR plans what skills the business will need years ahead. Businesses sometimes outsource HR tasks (like recruitment) or hire domestic/global contractors for specialist jobs.',
          },
          {
            heading: 'Australian workplace law explained simply',
            explanation:
              'In Australia, every worker is protected by a clear ladder of minimum rights so employers cannot underpay or mistreat staff.',
            bullets: [
              'Common law contract: basic promises between employer (pay wages, provide safe work) and employee (obey lawful instructions, act honestly).',
              'National Employment Standards (NES) & Minimum Wage: 11 baseline national entitlements (like 4 weeks annual leave, sick leave, maximum 38-hour week) that no contract can go below.',
              'Modern Awards: industry-wide rulebooks setting minimum pay and penalty rates for specific jobs (e.g. Retail Award, Hospitality Award).',
              'Enterprise Agreements: negotiated deals between one employer and its workers/unions—must leave workers "better off overall" (BOOT) than the Award.',
              'Work Health & Safety (WHS), Workers’ Compensation & Anti-discrimination/EEO: employers must prevent physical/mental injury and hire/promote fairly regardless of gender, race, age, or disability.',
              'Stakeholders & shifts: Employers, Employees, Unions, Employer Associations, Fair Work Commission, plus tech (AI/remote work), economic cycles, and CSR expectations.',
            ],
          },
        ],
      },
      {
        id: 'hr-processes-strategies',
        title: 'The HR cycle, strategies & resolving workplace disputes',
        syllabusTag: '10.4.3–10.4.5 · Processes, strategies & measuring effectiveness',
        summary:
          'HR manages an employee’s entire journey from job ad to departure, using tailored rewards and fair dispute pathways to keep morale and safety high.',
        points: [
          {
            heading: 'The 4 HR processes & practical strategies',
            explanation:
              'Every stage of an employee’s time at a company requires deliberate management choices.',
            bullets: [
              '1. Acquisition: identifying staffing gaps and recruiting internally (promoting existing staff—boosts morale) or externally (fresh ideas from outside).',
              '2. Development: onboarding, training for today’s job and future tech, and performance management (developmental coaching vs administrative pay/promotion reviews).',
              '3. Maintenance: keeping staff motivated with monetary rewards (salary, bonuses, commissions) and non-monetary rewards (flexible hours, recognition, career paths), plus good job design.',
              '4. Separation: voluntary (resignation, retirement) vs involuntary (retrenchment when a job disappears, or summary/unfair-checked dismissal).',
            ],
          },
          {
            heading: 'Resolving workplace disputes: from chat to court',
            explanation:
              'When staff and managers clash over pay, hours, or safety, disputes follow an escalating ladder—starting cheap and cooperative before calling in outsiders.',
            bullets: [
              'Negotiation & Grievance procedures: talking it out directly using clear internal complaint steps.',
              'Mediation: an independent neutral third party helps both sides reach their own agreement.',
              'Courts & Tribunals (Fair Work Commission): conciliation first, then binding arbitration where a judge/commissioner imposes a legally enforceable ruling.',
            ],
          },
          {
            heading: 'How do we know HR is working? (7 Indicators)',
            explanation:
              'Good HR shows up clearly in business data: supportive corporate culture, benchmarking against rivals, low staff turnover (fewer people quitting), low absenteeism (fewer sickies), fewer workplace accidents, fewer strikes/disputes, and higher worker satisfaction.',
          },
        ],
        flow: {
          caption: 'The four-stage HR employment cycle',
          steps: [
            { title: 'Acquisition', detail: 'Plan needs, recruit & select the right fit' },
            { title: 'Development', detail: 'Induct, train & grow future skills' },
            { title: 'Maintenance', detail: 'Reward, design engaging jobs & keep safe' },
            { title: 'Separation', detail: 'Manage fair exit (voluntary or involuntary)' },
          ],
        },
        recall: [
          {
            question: 'What rule must every Enterprise Agreement pass before the Fair Work Commission approves it?',
            answer:
              'The Better Off Overall Test (BOOT)—employees must be better off overall under the agreement than under the relevant Modern Award, and it can never undercut the NES.',
          },
        ],
      },
    ],
  },
];

export const BUSINESS_STUDIES_LEARN: SubjectLearn = {
  subjectId: 'business-studies',
  subjectName: 'Business Studies',
  code: 'BUS-11/12',
  overview:
    'A from-scratch, plain-English guide to the entire NESA Stage 6 Business Studies syllabus—covering Year 11 (Nature of business, Management, Planning) and Year 12 (Operations, Marketing, Finance, Human resources).',
  modules: BUSINESS_STUDIES_LEARN_MODULES,
};
