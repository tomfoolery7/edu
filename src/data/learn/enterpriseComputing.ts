import { ModuleLearn, SubjectLearn } from '../learnTypes';

export const ENTERPRISE_COMPUTING_LEARN_MODULES: ModuleLearn[] = [
  {
    moduleId: 'ec-interactive-media',
    code: 'EC-11-01–11',
    title: 'Interactive media and the user experience',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Introduces how interactive apps, websites, games, and VR/AR communicate with people—covering how UI shapes UX, how digital platforms nudge behaviour and build online identities, how media files are digitised and compressed, and how to design a web-based interactive project.',
    startHere:
      'Have you ever opened an app and immediately felt lost—or opened another and finished what you wanted in 10 seconds? That feeling is User Experience (UX). This module explains what happens behind the screen: how buttons, file formats, compression, and psychology combine to build interactive systems.',
    examFocus: [
      'Explain the difference between UI (the buttons, screens, and layout you touch/see) and UX (how smooth, clear, or frustrating the whole experience feels).',
      'Spot persuasive design/nudging (default cookies, autofill, pop-ups) and privacy/IP issues including Indigenous Cultural and Intellectual Property (ICIP).',
      'Choose the right file format and compression type: lossless (exact recovery, e.g. PNG/WAV) vs lossy (smaller files by discarding subtle detail, e.g. JPEG/MP3).',
      'Distinguish identifier (a username or ID number) from digital identity (your full reputation and profile built across platforms).',
    ],
    sections: [
      {
        id: 'ec-im-ubiquity',
        title: 'Interactive media, nudging & digital identity',
        syllabusTag: 'EC-11 · Ubiquity of interactive media',
        summary:
          'Interactive media responds to what the user does—powering education, entertainment, shopping, and social communities, while also raising big privacy and ethics questions.',
        points: [
          {
            heading: 'Where interactive media helps enterprises',
            explanation:
              'Unlike a printed poster that just sits there, interactive media adapts to the user in real time.',
            bullets: [
              'Training & learning: simulations, gamification (points/badges), AR (overlaying digital labels onto the real world), and MOOCs (Massive Open Online Courses).',
              'Entertainment & connection: streaming platforms, VR, sandbox games, MMOGs (Massive Multiplayer Online Games), and social crowdsourcing.',
              'Everyday services & accessibility: parcel tracking apps, and assistive interfaces (screen readers, voice control, switch navigation) helping people with disability participate independently.',
            ],
          },
          {
            heading: 'Digital nudging, digital identity & intellectual property',
            explanation:
              'Designers can gently steer what you click—and platforms track your clicks to build a picture of who you are.',
            bullets: [
              'Guided choice (nudging): pre-ticked boxes, bright "Accept All Cookies" buttons, autofill forms, and timed shopping pop-ups.',
              'Identifier vs Identity: an identifier is just a tag like `@alex_99` or a student ID; your digital identity is the whole portrait formed by posts, likes, e-profiles, and auto-profiling.',
              'IP & ICIP: copyright protects creators’ work (or Creative Commons allows legal sharing), while Indigenous Cultural and Intellectual Property (ICIP) protects First Nations stories, art, and cultural knowledge from misuse.',
            ],
          },
        ],
        keyTerms: [
          { term: 'User Interface (UI)', definition: 'The visual and interactive surface of a system—menus, buttons, colours, typography, and controls.' },
          { term: 'User Experience (UX)', definition: 'A person’s overall feeling, ease, and satisfaction when interacting with a product or service.' },
          { term: 'ICIP', definition: 'Indigenous Cultural and Intellectual Property—rights of First Nations peoples to control and protect their heritage and cultural expressions.' },
        ],
      },
      {
        id: 'ec-im-capture-build',
        title: 'Digitising media, compression & design thinking',
        syllabusTag: 'EC-11 · Capturing data & creating interactive systems',
        summary:
          'Computers store everything as 1s and 0s. Capturing sound, photos, and video means sampling the real world and shrinking file sizes smartly.',
        points: [
          {
            heading: 'Lossy vs Lossless compression & picking file formats',
            explanation:
              'Uncompressed video and audio files are enormous. Compression shrinks them in two very different ways:',
            analogy:
              'Lossless compression is like vacuum-sealing winter clothes—you squeeze out air to save space, and when you open the bag, every single fibre is still there. Lossy compression is like trimming tiny details your eyes or ears barely notice—the suitcase is tiny, though you cannot restore the trimmed bits.',
            bullets: [
              'Lossless (PNG, FLAC, WAV/ZIP): reconstructs the original data bit-for-bit; ideal for logos, sharp text, medical images, and code.',
              'Lossy (JPEG, MP3, MP4/H.264): discards subtle colour/sound detail to dramatically shrink files; ideal for photos, streaming music, and web video.',
              'Vector graphics (SVG): store math paths instead of pixels, so logos stay razor-sharp at any zoom size.',
            ],
          },
          {
            heading: 'Design thinking: building for real users',
            explanation:
              'Good interactive web systems (like data journalism stories or retail filters/search) follow Design Thinking: Empathise with users → Define the problem → Ideate sketches → Prototype wireframes → Test and refine.',
          },
        ],
        flow: {
          caption: 'Design thinking cycle for UX/UI systems',
          steps: [
            { title: 'Empathise', detail: 'Understand user needs, habits & accessibility' },
            { title: 'Define', detail: 'Pinpoint the exact problem & success criteria' },
            { title: 'Ideate & Prototype', detail: 'Wireframe layouts & interactive flows' },
            { title: 'Test & Refine', detail: 'Observe real users & fix friction' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ec-networking',
    code: 'EC-11-01–11',
    title: 'Networking systems and social computing',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Explains how devices connect across local and cloud networks, how IoT and edge computing work, how graph theory maps social and computer networks, what slows data down, and how to set up and secure a network.',
    startHere:
      'Every time you send a message, stream a video, or watch a smart watch sync to your phone, data travels across cables, Wi-Fi, and distant server farms. This module demystifies how those networks are built, measured, and secured.',
    examFocus: [
      'Compare cloud models: SaaS (use ready apps), PaaS (rent platform to build apps), IaaS (rent raw servers/storage), and public vs private vs hybrid vs on-premises.',
      'Understand IoT (Internet of Things), IoMe (wearables/personal sensors), edge computing, and SCADA (industrial control systems).',
      'Apply graph theory ideas: nodes, edges, adjacency, centrality (key hubs), connectedness, and weighted graphs (distance/latency/cost).',
      'Know network security basics: passwords, biometrics, MFA, TPM, firewalls, port management, VPNs, and disaster recovery.',
    ],
    sections: [
      {
        id: 'ec-net-cloud-iot',
        title: 'Human-centric computing, IoT & cloud storage',
        syllabusTag: 'EC-11 · Human-centric computing & enterprise workflows',
        summary:
          'Modern enterprises combine mobile apps, smart sensors, and cloud platforms so teams can collaborate from anywhere.',
        points: [
          {
            heading: 'IoT, IoMe, edge computing & start-up culture',
            explanation:
              'The Internet of Things (IoT) puts sensors and Wi-Fi chips into everyday objects (thermostats, factory motors, farm soil probes). When worn on your body (smartwatches, fitness trackers), it’s called the Internet of Me (IoMe).',
            bullets: [
              'Edge computing: processing sensor data right next to the device (e.g. a factory camera spotting defects instantly) rather than waiting for a distant cloud server.',
              'SCADA: industrial monitoring and control networks running power grids, water plants, and factories.',
              'ML + IoT: pairing sensors with machine learning predicts machine breakdowns early, guides farm irrigation, and improves traffic flow.',
            ],
          },
          {
            heading: 'Cloud service models (IaaS, PaaS, SaaS) explained simply',
            explanation:
              'Instead of buying servers and stacking them in a back room, businesses rent computing power over the internet.',
            analogy:
              'Think of getting pizza. On-premises = growing wheat and baking at home (you manage everything). IaaS = renting a kitchen and oven (you bring the recipe and cook). PaaS = buying pre-made dough and toppings (you just assemble). SaaS = ordering a hot pizza delivered to your table (you just use it).',
            bullets: [
              'Public cloud (shared servers run by AWS/Azure/Google): cheap and scalable; Private cloud (dedicated to one organisation): tighter control; Hybrid cloud: mixes sensitive data on private servers with burst capacity in public cloud.',
            ],
          },
        ],
        table: {
          caption: 'Cloud models at a glance',
          headers: ['Model', 'You Manage', 'Provider Manages', 'Everyday Example'],
          rows: [
            ['IaaS (Infrastructure)', 'OS, runtime, apps, data', 'Physical servers, storage, network', 'Amazon EC2 virtual servers'],
            ['PaaS (Platform)', 'Your app code & data', 'Servers, OS, database engine', 'Google App Engine / Heroku'],
            ['SaaS (Software)', 'Your files & user settings', 'Everything from servers to app updates', 'Google Docs, Microsoft 365, Canva'],
          ],
        },
      },
      {
        id: 'ec-net-arch-security',
        title: 'Network hardware, graph theory & securing home/enterprise networks',
        syllabusTag: 'EC-11 · Network architecture & creating a secure network',
        summary:
          'Networks rely on physical transmission media, smart routing paths modelled with graphs, and layered locks to keep attackers out.',
        points: [
          {
            heading: 'Transmission media & what slows signals down',
            explanation:
              'Data moves over copper Ethernet cables, fibre-optic glass strands (pulses of light—super fast over long distances), or wireless radio waves (Wi-Fi, Bluetooth, 4G/5G, microwave, satellite). Distance, hills (topography), concrete walls, and weather interfere with signals—fixed by better antenna placement, traffic filtering, QoS scheduling, and firmware updates.',
          },
          {
            heading: 'Graph theory in social and computer networks',
            explanation:
              'Draw people or routers as dots (nodes/vertices) and connections as lines (edges).',
            bullets: [
              'Adjacency: which nodes connect directly.',
              'Centrality: which node sits at the crossroads of the most paths (an influencer in a social graph, or a core switch whose failure splits the network).',
              'Connectedness & Weighted graphs: assigning numbers (cost, distance, delay) to edges so routing algorithms find the fastest path.',
            ],
          },
          {
            heading: 'Practical network security checklist',
            explanation:
              'Setting up a safe network means naming devices clearly, updating firmware, disabling risky defaults like open UPnP (Universal Plug and Play), locking router ports, positioning Wi-Fi centrally, using VPNs for encrypted remote tunnels, and keeping offline backups.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-cybersecurity',
    code: 'EC-11-01/03/04/06/07/09',
    title: 'Principles of cybersecurity',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Explains how data stays private and trustworthy (the CIA triad), how social engineering, phishing, evil twins, and botnets break in, how enterprises score risk using a risk matrix, and what laws govern data breaches.',
    startHere:
      'Why do hackers rarely "break through" encryption like in movies? Because it is much easier to trick a human into clicking a fake link or leaving a default password. Cybersecurity protects people, processes, and technology together.',
    examFocus: [
      'Always evaluate breaches against the CIA Triad: Confidentiality (kept secret), Integrity (not altered), and Availability (accessible when needed).',
      'Recognise common attacks: phishing, smishing (SMS phishing), evil twin rogue Wi-Fi hotspots, and botnets (armies of hijacked devices).',
      'Know layered defences: encryption, MFA, biometrics, isolation, firewalls, antivirus, and tested disaster recovery backups.',
      'Calculate risk level using Likelihood × Impact in a risk matrix and know Australian privacy/cybercrime laws.',
    ],
    sections: [
      {
        id: 'ec-cyb-cia-threats',
        title: 'Privacy, the CIA Triad & common cyber threats',
        syllabusTag: 'EC-11 · Privacy, vulnerabilities & threats',
        summary:
          'Every security incident breaks at least one of three pillars—Confidentiality, Integrity, or Availability—usually by exploiting human error, weak processes, or unpatched software.',
        points: [
          {
            heading: 'The CIA Triad: the three goals of security',
            explanation:
              'Whenever you read about a data breach, ask which of these three failed:',
            bullets: [
              'Confidentiality: only authorised people can read the data (broken if customer passwords leak online).',
              'Integrity: data hasn’t been secretly tampered with (broken if someone alters bank balances or medical doses).',
              'Availability: legitimate users can access systems when needed (broken by ransomware locking files or a DDoS flood crashing a website).',
            ],
          },
          {
            heading: 'How attackers actually get in',
            explanation:
              'Threat actors target people just as often as code.',
            bullets: [
              'Phishing & Smishing: fake emails or text messages pretending to be your bank or delivery company to steal logins.',
              'Evil twin: a fake free Wi-Fi hotspot named like a café’s network that intercepts everything you send.',
              'Bots & Botnets: malware secretly hijacking thousands of devices to launch coordinated attacks.',
              'Employee error: reusing weak passwords, clicking attachments, or leaving cloud buckets public.',
            ],
          },
        ],
      },
      {
        id: 'ec-cyb-risk-law',
        title: 'Defences, risk matrices & cyber laws',
        syllabusTag: 'EC-11 · Risk management, protection & cyber law',
        summary:
          'Because no organisation has infinite money, security teams score risks by likelihood and impact, apply layered defences, and follow mandatory breach-reporting laws.',
        points: [
          {
            heading: 'Defence in depth & risk matrices',
            explanation:
              'Don’t rely on a single lock. Combine Multi-Factor Authentication (MFA—something you know + have + are), encryption, network isolation, firewalls, regular staff training, and tested backups. Use a risk matrix (Likelihood × Consequence) to fix high-impact, likely flaws first.',
          },
        ],
        widget: 'risk-matrix',
        authorities: {
          caption: 'Key Australian cybersecurity & privacy laws',
          items: [
            { name: 'Privacy Act 1988 (Cth) & APPs', kind: 'Legislation', summary: 'Sets 13 Australian Privacy Principles and the Notifiable Data Breaches scheme requiring prompt disclosure of serious leaks.' },
            { name: 'Cybercrime Act 2001 (Cth)', kind: 'Legislation', summary: 'Criminalises unauthorised access, data modification, and impairment of computer systems.' },
            { name: 'SOCI Act 2018 (Cth)', kind: 'Legislation', summary: 'Requires critical infrastructure (energy, hospitals, telcos) to maintain strict cyber risk programs.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ec-data-science',
    code: 'EC-12-01–08/10/11',
    title: 'Data science',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Covers types and scales of data (qualitative vs quantitative, NOIR levels), sampling and data quality, blockchain and big data (volume, variety, velocity), Indigenous data sovereignty, spreadsheet dashboards, and relational databases with SQL.',
    startHere:
      'Raw facts on their own—like a list of 10,000 timestamps or temperatures—mean nothing until we clean, organise, and query them. Data science turns messy raw numbers and text into reliable answers.',
    examFocus: [
      'Classify measurement scales (NOIR): Nominal (labels), Ordinal (ordered ranks), Interval (equal steps, arbitrary zero like °C), Ratio (true zero like height/cost).',
      'Check data quality: accuracy, validity, reliability, bias, metadata, ICIP, and Aboriginal and Torres Strait Islander data sovereignty.',
      'Understand Big Data’s 3 Vs (Volume, Variety, Velocity) and how blockchain creates tamper-evident shared ledgers.',
      'Design relational databases (primary/foreign keys, data dictionaries) and write basic SQL queries (`SELECT`, `FROM`, `WHERE`, `ORDER BY`).',
    ],
    sections: [
      {
        id: 'ec-ds-types-quality',
        title: 'Data types, measurement scales (NOIR) & data quality',
        syllabusTag: 'EC-12 · Collecting, storing & data quality',
        summary:
          'Before building a chart or database, you have to know what kind of data you collected—and whether you can actually trust it.',
        points: [
          {
            heading: 'Quantitative vs Qualitative & the NOIR scales',
            explanation:
              'Qualitative data describes qualities or categories (words, colours, survey comments). Quantitative data is numeric (counts or measurements). Every variable sits on one of four NOIR levels:',
            bullets: [
              'Nominal (names/categories with no order): eye colour, postcode, favourite sport.',
              'Ordinal (categories with a clear order, uneven gaps): 1st/2nd/3rd place, "Disagree / Neutral / Agree".',
              'Interval (numeric with equal steps, NO true zero): Celsius temperature ($20^\\circ\\text{C}$ is not "twice as hot" as $10^\\circ\\text{C}$).',
              'Ratio (numeric with equal steps AND a true zero): height, price, age, download speed ($0$ means none).',
            ],
          },
          {
            heading: 'Bias, Big Data, Blockchain & Data Sovereignty',
            explanation:
              'Garbage in, garbage out: skewed sampling (only surveying social media users) or uncleaned "data swamps" lead to bad predictions.',
            bullets: [
              'Big Data 3 Vs: Volume (massive scale), Variety (structured tables + unstructured video/tweets/likes), Velocity (real-time streaming).',
              'Blockchain: a shared, append-only ledger chained with cryptographic hashes—useful for verifying supply-chain items, credentials, or recordkeeping without one central gatekeeper.',
              'Data Sovereignty & ICIP: recognising the right of Aboriginal and Torres Strait Islander Peoples to govern how data about their communities, lands, and culture is collected, stored, and shared.',
            ],
          },
        ],
      },
      {
        id: 'ec-ds-spreadsheets-sql',
        title: 'Spreadsheets, relational databases & writing SQL from scratch',
        syllabusTag: 'EC-12 · Processing & presenting data',
        summary:
          'Spreadsheets (with pivot tables, slicers, and what-if models) handle fast analysis, while relational databases prevent duplicate mess by splitting data into linked tables.',
        points: [
          {
            heading: 'Why relational databases beat flat files',
            explanation:
              'In a single giant spreadsheet (flat file), a customer’s address gets typed 50 times—if they move, half the rows go stale. A relational database stores Customers in one table and Orders in another, linked by a unique ID.',
            bullets: [
              'Primary Key (PK): unique ID for each row in its own table (e.g. `CustomerID`).',
              'Foreign Key (FK): a column in another table pointing back to that Primary Key.',
              'Data Dictionary: the blueprint listing every field’s name, data type (text, integer, date, boolean), length, and validation rule.',
            ],
            workedExample: {
              title: 'Reading a basic SQL query step by step',
              problem: 'List the names and scores of Year 12 students scoring over 85, highest first.',
              steps: [
                '`SELECT Name, Score` chooses which columns to show.',
                '`FROM Students` tells the database which table to read.',
                '`WHERE Year = 12 AND Score > 85` filters only matching rows.',
                '`ORDER BY Score DESC;` sorts from highest to lowest.',
              ],
              answer: '`SELECT Name, Score FROM Students WHERE Year = 12 AND Score > 85 ORDER BY Score DESC;`',
            },
          },
        ],
        widget: 'sql-sandbox',
      },
    ],
  },
  {
    moduleId: 'ec-data-vis',
    code: 'EC-12-01–08/10/11',
    title: 'Data visualisation',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Explains how charts, dashboards, and OLAP turn complex datasets into clear visual stories—while guarding against misleading axes, outliers, unconscious bias, and weak data integrity.',
    startHere:
      'A wall of 5,000 spreadsheet numbers hides patterns; one well-chosen chart reveals them in two seconds. Yet a misleading chart can trick people just as fast. This module teaches how to both design honest visuals and question bad ones.',
    examFocus: [
      'Understand OLAP (Online Analytical Processing): slicing, dicing, and drilling down through multi-dimensional data cubes.',
      'Spot bias and misleading visuals: truncated y-axes, cherry-picked timeframes, outliers distorting averages, and missing source metadata.',
      'Match visualisations to the story: line charts for trends over time, bar charts for category comparisons, scatter plots for correlations.',
    ],
    sections: [
      {
        id: 'ec-dv-story-integrity',
        title: 'Telling honest stories with data, OLAP & bias',
        syllabusTag: 'EC-12 · Data storytelling, OLAP & interrogation',
        summary:
          'Great visualisations simplify complexity without hiding uncertainty or distorting scale.',
        points: [
          {
            heading: 'OLAP, data warehouses & interrogating charts',
            explanation:
              'Enterprise data warehouses collect historical records from across a company so OLAP tools can slice sales by region, product, and month in seconds.',
            bullets: [
              'Interrogating a chart: ask who funded it, check whether axes start at zero, look for outliers pulling the mean up, and verify sample size.',
              'UX for visualisations: tailor chart complexity to the audience, support interactive filtering/live updates, and protect sensitive source data with access controls and backups.',
            ],
            commonMistake: {
              misconception: 'Picking the fanciest 3D pie chart makes a dashboard more impressive.',
              correction:
                '3D effects and crowded pie slices distort proportions. Simple bar, line, and scatter charts almost always communicate faster and more accurately.',
            },
          },
        ],
        table: {
          caption: 'Choosing the right chart for your story',
          headers: ['Goal', 'Best Chart', 'Avoid When...'],
          rows: [
            ['Trend over time', 'Line chart', 'Categories have no time or continuous order'],
            ['Compare categories', 'Horizontal/vertical bar chart', 'Y-axis is truncated so tiny gaps look huge'],
            ['Relationship between two numbers', 'Scatter plot', 'Data is purely categorical'],
            ['Part-to-whole (few slices)', 'Stacked bar or clean pie (≤5 slices)', 'You have 12 tiny slices that look identical'],
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ec-intelligent-systems',
    code: 'EC-12-01–08/10/11',
    title: 'Intelligent systems',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Demystifies Decision Support Systems (DSS) and Expert Systems—showing how knowledge bases, IF-THEN rules, forward vs backward chaining, fuzzy logic, sensors/actuators, and modern AI/neural networks help enterprises make decisions.',
    startHere:
      'When your phone suggests the fastest route home, a hospital flags a risky scan, or a smart greenhouse turns on sprinklers automatically, an intelligent system is making decisions. This module opens the hood to show how rule-based logic and modern AI actually reason.',
    examFocus: [
      'Distinguish structured (clear automated rules), semi-structured (rules + human judgement), and unstructured (pure human judgement) decisions.',
      'Know the 3 parts of an expert system: Knowledge base (facts + IF-THEN rules), Inference engine (forward vs backward chaining), and User Interface.',
      'Compare reasoning styles: forward chaining (facts → conclusion), backward chaining (hypothesis → check facts), fuzzy logic, and certainty factors.',
      'Understand hardware (sensors gather input, microcontrollers decide, actuators/motors act) and ethics (surveillance, bias, automation & jobs).',
    ],
    sections: [
      {
        id: 'ec-is-expert-inference',
        title: 'Decision support, expert systems & how inference engines think',
        syllabusTag: 'EC-12 · Applications & inference techniques',
        summary:
          'Traditional expert systems capture human specialist knowledge as explicit rules, while modern AI adds probability and neural networks trained on vast data.',
        points: [
          {
            heading: 'Knowledge base + Inference engine = Expert system',
            explanation:
              'An expert system splits what it knows from how it reasons.',
            bullets: [
              'Knowledge Base: stores facts and IF-THEN rules written with domain experts (e.g. `IF engine_cranks = false AND battery_voltage < 11V THEN fault = flat_battery`).',
              'Forward chaining (data-driven): start with known symptoms/facts and fire matching rules until you reach a conclusion.',
              'Backward chaining (goal-driven): start with a guess ("Is it a flat battery?") and work backward checking if the required facts are true.',
              'Beyond strict Yes/No: Certainty factors attach confidence (e.g. 0.8), while Fuzzy logic handles shades of grey ("warm" vs "hot") instead of rigid cutoffs.',
            ],
            analogy:
              'Forward chaining is like a detective looking at clues on the floor and figuring out what happened. Backward chaining is like suspecting one culprit and checking whether the alibi holds up.',
          },
          {
            heading: 'Smart hardware, IoT automation & ethics',
            explanation:
              'Intelligent systems connect software brains to the physical world via sensors (temperature, motion, cameras), microcontrollers, and actuators/motors—while raising real ethical issues around CCTV/biometric surveillance, algorithmic bias, distraction, and job automation.',
          },
        ],
        widget: 'expert-system',
        recall: [
          {
            question: 'When is backward chaining more efficient than forward chaining?',
            answer:
              'When you already have a specific diagnosis or goal to test (e.g. checking if a customer qualifies for a specific loan) so the system only asks questions relevant to that goal.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-project',
    code: 'EC-12-06–11',
    title: 'Enterprise project',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Guides you through planning, building, testing, and evaluating a real enterprise system from start to finish—choosing between Waterfall, Agile, Prototyping, End-User, and Outsourcing approaches and using diagrams and test plans.',
    startHere:
      'Knowing concepts is half the story; building an actual working solution for real users is where everything clicks. This module walks through the four project stages from fuzzy idea to tested, maintainable product.',
    examFocus: [
      'Follow the 4 project phases: Identifying & defining → Researching & planning → Producing & implementing → Testing & evaluating.',
      'Choose the right development approach: Waterfall (strict sequential phases), Agile (short iterative sprints), Prototyping (quick mockups for feedback), End-user, or Outsourcing.',
      'Apply planning tools: Gantt charts, data flow diagrams (DFDs), system flowcharts, decision trees, process diaries, and test data (normal, boundary, abnormal).',
      'Distinguish Verification (did we build the system right—no crashes/bugs?) from Validation (did we build the right system for the client’s real needs?).',
    ],
    sections: [
      {
        id: 'ec-proj-lifecycle',
        title: 'From idea to tested system: project methods & verification',
        syllabusTag: 'EC-12 · Project lifecycle & development approaches',
        summary:
          'Successful tech projects rely on clear client communication, the right build method, and disciplined testing before launch.',
        points: [
          {
            heading: 'Picking the right development approach',
            explanation:
              'Different projects need different ways of working:',
            bullets: [
              'Waterfall (structured): step-by-step sequence; great when requirements are fixed and safety/compliance matters, slow if needs change.',
              'Agile: short 1–2 week sprints delivering working slices early with frequent client feedback—ideal when requirements evolve.',
              'Prototyping: build quick visual mockups early so clients can react before full coding starts.',
              'End-user / Outsourcing: staff build simple tools themselves (fast, small scale) vs hiring external specialists (saves internal time, needs tight contracts).',
            ],
          },
          {
            heading: 'Testing: Verification vs Validation',
            explanation:
              'Test with normal inputs, boundary values (right on the edge, like age = 0 or 18), and abnormal/invalid inputs (letters in a phone field) to verify code reliability, then validate with real users and operation/maintenance guides.',
          },
        ],
        flow: {
          caption: 'The four stages of an enterprise computing project',
          steps: [
            { title: 'Identify & Define', detail: 'Scope problem, client needs & feasibility' },
            { title: 'Research & Plan', detail: 'Gantt chart, DFDs, budget & method choice' },
            { title: 'Produce & Implement', detail: 'Build, integrate, train & deploy' },
            { title: 'Test & Evaluate', detail: 'Verify test data & validate user impact' },
          ],
        },
      },
    ],
  },
];

export const ENTERPRISE_COMPUTING_LEARN: SubjectLearn = {
  subjectId: 'enterprise-computing',
  subjectName: 'Enterprise Computing',
  code: 'EC-11/12',
  overview:
    'A from-scratch guide to the NESA Enterprise Computing 11–12 Syllabus (2022)—explaining UX/UI, networks, cybersecurity, data science & SQL, data visualisation, intelligent systems, and project management in plain language.',
  modules: ENTERPRISE_COMPUTING_LEARN_MODULES,
};
