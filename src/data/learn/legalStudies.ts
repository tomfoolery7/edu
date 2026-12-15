import { ModuleLearn, SubjectLearn } from '../learnTypes';

export const LEGAL_STUDIES_LEARN_MODULES: ModuleLearn[] = [
  {
    moduleId: 'ls-legal-system',
    code: 'PRELIM PART I',
    title: 'The legal system',
    year: 'Year 11',
    hours: '40% of course time',
    overview:
      'Explains what law actually is (and how it differs from customs and everyday rules), where Australian laws come from (courts, parliament, the Constitution, First Nations customary law, international law), how laws are grouped, and how outdated laws get reformed.',
    startHere:
      'Imagine playing a sport where the referee makes up penalties mid-game, or where there are no boundaries at all. Law is the shared rulebook that lets millions of strangers live, trade, and resolve disagreements without violence. This module shows how Australia’s rulebook was built and how it keeps changing.',
    examFocus: [
      'Distinguish customs, rules, laws, values, and ethics—and explain the rule of law, procedural fairness, anarchy, and tyranny.',
      'Explain clearly the difference between Division of Powers (Federal vs State) and Separation of Powers (Parliament, Executive, Judiciary).',
      'Compare Common Law (judge-made precedent + adversarial trials) with Statute Law (Acts of Parliament) and Civil Law systems (inquisitorial).',
      'Trace Native Title law reform from terra nullius through Mabo (1992), Native Title Act 1993, and Wik (1996).',
    ],
    sections: [
      {
        id: 'ls-basic-concepts',
        title: '1. Basic legal concepts: what makes a law "just"?',
        syllabusTag: 'PRELIM I.1 · Meaning of law, justice, rule of law',
        summary:
          'Not every rule is a law, and not every law is automatically fair. Legal Studies starts by separating everyday customs from enforceable laws and defining what justice requires.',
        points: [
          {
            heading: 'Customs, rules, laws, values & ethics',
            explanation:
              'Society has layers of behavioural expectations—only one layer is backed by courts and police.',
            bullets: [
              'Customs: traditional habits passed down over time (shaking hands, taking shoes off indoors).',
              'Rules: agreements for a specific group or place (school uniform rules, netball rules)—break them and the coach or school penalises you.',
              'Laws: binding rules made by parliament or courts for EVERYONE in society—enforced by police and courts with fines or prison.',
              'Values & Ethics: what a society cares about (values) and believes is morally right (ethics)—laws usually reflect changing ethics over time.',
            ],
          },
          {
            heading: 'Justice, procedural fairness, rule of law, anarchy & tyranny',
            explanation:
              'A law is considered "just" when it is equal, widely known, stable yet adaptable, and matches community values.',
            bullets: [
              'Three pillars of justice: Equality (same law applies to everyone), Fairness (free from bias), and Access (everyone can actually afford and use the legal system).',
              'Procedural fairness (natural justice): two simple guarantees—you have the right to be heard (know the case against you and reply), and the decision-maker must be unbiased.',
              'Rule of law: nobody is above the law—not the Prime Minister, police, or billionaires.',
              'Anarchy vs Tyranny: Anarchy is the breakdown of law and order (zero rules, chaos). Tyranny is the opposite extreme—one ruler holds unchecked power above any law.',
            ],
          },
        ],
      },
      {
        id: 'ls-sources-australian-law',
        title: '2. Where Australian laws come from',
        syllabusTag: 'PRELIM I.2 · Common law, statute, Constitution, ATSI & international law',
        summary:
          'Australian law is a blend of judge-made rules (common law), laws voted on by politicians (statute law), the Constitution, First Nations customary traditions, and global treaties.',
        points: [
          {
            heading: 'Common law, equity, precedent & court hierarchy',
            explanation:
              'Inherited from Britain, common law grows case-by-case as judges decide real disputes.',
            bullets: [
              'Precedent (stare decisis): lower courts MUST follow the binding legal reasoning (ratio decidendi) set by higher courts in similar cases, making outcomes predictable. Side remarks by a judge (obiter dicta) are persuasive only.',
              'Equity: fairness remedies (like injunctions stopping someone knocking down a heritage tree, or specific performance forcing someone to complete a contract) created when strict common law damages aren’t enough.',
              'Adversarial system: two opposing sides present their best evidence while an impartial judge acts like a referee.',
            ],
          },
          {
            heading: 'Statute law & the Australian Constitution',
            explanation:
              'Parliament makes statute laws (Acts), which override judge-made common law if they clash. When Parliament delegates technical details (like road speed rules or council bylaws) to ministers or councils, that is delegated legislation.',
            bullets: [
              'How a Bill becomes an Act: Draft Bill → First, Second & Third Readings in Lower House → repeated in Upper House → Royal Assent by Governor/Governor-General.',
              'Division of Powers (who handles what level): splits topics between Federal Parliament (s 51: defence, immigration, currency) and States (residual powers: schools, police, hospitals). If a federal and state law clash on a shared (concurrent) topic, federal wins (s 109).',
              'Separation of Powers (preventing dictatorship): splits government into three independent arms—Legislature (Parliament makes law), Executive (Prime Minister/ministers/police enforce law), and Judiciary (Courts interpret law).',
              'High Court: guardian of the Constitution—strikes down unconstitutional laws and settles disputes between states and the Commonwealth.',
            ],
            commonMistake: {
              misconception: 'Mixing up Division of Powers and Separation of Powers.',
              correction:
                'DIVISION splits power vertically between Federal vs State governments. SEPARATION splits power horizontally across the 3 branches (Parliament, Executive, Courts) so no single group controls all three.',
            },
          },
          {
            heading: 'Aboriginal & Torres Strait Islander customary laws and International law',
            explanation:
              'First Nations customary laws vary across nations and are rooted in spiritual connection to land and water, kinship duties, oral traditions, and community mediation/sanctions. Today, elements appear in circle sentencing and native title.',
            bullets: [
              'Domestic vs International law: Domestic law applies inside one country and is enforced by police/courts. International law applies between nations (from treaties, international customary law, UN declarations, and ICJ/ICC rulings)—because of State Sovereignty, no country can be forced to sign a treaty unless it agrees.',
              'Incorporation: signing an international treaty does NOT make it Australian law automatically—Parliament must pass domestic legislation to turn it into enforceable Australian law.',
            ],
          },
        ],
        widget: 'court-hierarchy',
        flow: {
          caption: 'How a Bill becomes an Act of Parliament',
          steps: [
            { title: 'Draft & Intro', detail: 'First reading introduces the Bill in Parliament' },
            { title: 'Debate & Vote', detail: 'Second reading debate, amendments & Third reading' },
            { title: 'Upper House', detail: 'Senate / Legislative Council reviews and votes' },
            { title: 'Royal Assent', detail: 'Governor-General / Governor signs → law commences' },
          ],
        },
      },
      {
        id: 'ls-classification-reform',
        title: '3–5. Classifying law & Law reform in action (Native Title)',
        syllabusTag: 'PRELIM I.3–I.5 · Public vs private law & reforming outdated law',
        summary:
          'Laws are split into Public (society vs individual) and Private/Civil (individual vs individual), and change over time when social values, ideas of justice, or technology outgrow old rules.',
        points: [
          {
            heading: 'Public vs Private law & Common vs Civil law systems',
            explanation:
              'In criminal cases (Public law: state prosecutes offender), the prosecution must prove guilt "beyond reasonable doubt". In civil disputes (Private law: contract, tort/negligence, property), the plaintiff only needs to win on the "balance of probabilities" (>50% likely).',
            bullets: [
              'Public law: Criminal, Administrative (government decisions), Constitutional.',
              'Private (Civil) law: Contract (broken agreements), Tort (negligence, defamation, nuisance), Property.',
              'Common law (Australia/UK/US — adversarial, judge precedent) vs Civil law systems (France/Japan — codified statutes, inquisitorial judge actively investigates).',
            ],
          },
          {
            heading: 'How law reform works & Native Title',
            explanation:
              'Changing values, new notions of justice, and new technology create pressure for reform. Agencies (Law Reform Commissions, parliamentary committees, media, NGOs) investigate and recommend changes; Mechanisms (parliaments, courts, UN) enact them.',
            bullets: [
              'Terra nullius ("nobody’s land"): the false legal fiction used in 1788 to claim Australia belonged to no one, erasing Indigenous land ownership.',
              'Mabo v Queensland (No 2) (1992): the High Court threw out terra nullius and recognised Native Title where traditional connection continued.',
              'Native Title Act 1993 (Cth) & Wik (1996): created the National Native Title Tribunal and confirmed pastoral leases and native title can coexist.',
            ],
          },
        ],
        timeline: {
          caption: 'Native Title law reform milestones',
          events: [
            { date: '1788', title: 'Terra Nullius Applied', detail: 'British settlement declares land "unowned", denying First Nations law.' },
            { date: '1992', title: 'Mabo (No 2) Decision', detail: 'High Court overturns terra nullius and recognises common law Native Title.' },
            { date: '1993', title: 'Native Title Act (Cth)', detail: 'Federal Parliament creates statutory process and Native Title Tribunal.' },
            { date: '1996', title: 'Wik Peoples v Queensland', detail: 'High Court rules pastoral leases do not automatically extinguish Native Title.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ls-individual-law',
    code: 'PRELIM PART II',
    title: 'The individual and the law',
    year: 'Year 11',
    hours: '30% of course time',
    overview:
      'Explores your personal rights and responsibilities, how everyday disputes between people (and against the government) are resolved without or with courts, and why rapidly changing technology makes enforcing rights tricky.',
    startHere:
      'You don’t have to commit a crime to deal with the law. What happens if a neighbour builds over your fence, a landlord withholds your bond, a government agency wrongly fines you, or someone posts private photos online? This module explains your rights and real-world ways to defend them.',
    examFocus: [
      'Explain how rights and responsibilities depend on each other (e.g. your right to free speech comes with a responsibility not to defame others).',
      'Compare ways to resolve disputes between individuals: Alternative Dispute Resolution (negotiation, mediation, conciliation, arbitration), Tribunals (NCAT), and Courts.',
      'Compare Legal vs Non-legal ways to challenge the government (state): media/MPs/unions/NGOs vs internal review, administrative review, judicial review, Ombudsman, ICAC, AHRC, and Royal Commissions.',
      'Evaluate why cyberspace, AI, cyberbullying, and privacy make enforcing individual rights across borders so difficult.',
    ],
    sections: [
      {
        id: 'ls-ind-rights-disputes',
        title: 'Rights, responsibilities & resolving disputes',
        syllabusTag: 'PRELIM II.1–II.2 · Rights, ADR, tribunals & challenging the state',
        summary:
          'Most everyday disputes are settled far away from expensive Supreme Court trials using faster, cheaper tools.',
        points: [
          {
            heading: 'Resolving disputes between individuals',
            explanation:
              'Going straight to court costs tens of thousands of dollars and takes years—so the system pushes people to try simpler steps first.',
            bullets: [
              'Negotiation: talking directly to solve it yourselves (cheapest, preserves relationships).',
              'Mediation & Conciliation: a neutral third party helps you find middle ground (in conciliation, the conciliator can also suggest legal options).',
              'Arbitration: an independent arbitrator hears both sides and makes a legally binding decision (faster and more private than court).',
              'Tribunals (e.g. NCAT in NSW): informal, low-cost specialist panels handling tenancy, consumer, and small disputes—usually without expensive barristers.',
            ],
          },
          {
            heading: 'Challenging a government decision (individual vs the state)',
            explanation:
              'When a government department or official acts unfairly, citizens have both non-legal pressure tools and formal legal checks.',
            bullets: [
              'Non-legal: contacting the media, lobbying your Member of Parliament (MP), joining trade unions, or campaigning via NGOs.',
              'Legal: Internal review (a fresh officer inside the agency checks it), Administrative review (NCAT/ART reviews the merits), Judicial review (a court checks if the decision was legal/procedurally fair), plus watchdogs like the Ombudsman, AHRC, ICAC (corruption), and Royal Commissions.',
            ],
          },
        ],
      },
      {
        id: 'ls-ind-technology',
        title: 'Technology, privacy & enforcing rights online',
        syllabusTag: 'PRELIM II.3 · The individual and technology',
        summary:
          'The internet crosses national borders in milliseconds, while laws stop at borders—creating a constant race between new tech and law reform.',
        points: [
          {
            heading: 'Why online rights are hard to enforce',
            explanation:
              'Anonymity, encryption, overseas servers, and fast-evolving AI mean laws written five years ago quickly fall behind issues like cyberbullying, image-based abuse, genetic profiling, copyright piracy, and mass surveillance—requiring agile watchdogs like Australia’s eSafety Commissioner.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-law-in-practice',
    code: 'PRELIM PART III',
    title: 'Law in practice',
    year: 'Year 11',
    hours: '30% of course time',
    overview:
      'Shows you how to investigate real-world contemporary legal issues (involving disadvantaged groups, major court cases, or Australians overseas) and judge how well the legal system actually achieved justice.',
    startHere:
      'Law on paper often looks neat—everybody has rights! Law in practice asks the harder real-world question: when someone with little money, a mental illness, or a language barrier enters the legal system, does justice actually happen?',
    examFocus: [
      'Investigate at least TWO contemporary issues showing how the law treats real people in Australia or Australians abroad.',
      'Describe BOTH legal responses (laws, courts, police, commissions) and non-legal responses (media, NGOs, protests, charities).',
      'Always evaluate effectiveness using the syllabus criteria: resource efficiency, accessibility, enforceability, responsiveness, protection of rights, meeting society’s needs, and rule of law.',
    ],
    sections: [
      {
        id: 'ls-lip-framework',
        title: 'How to evaluate whether the law actually delivers justice',
        syllabusTag: 'PRELIM III · Evaluating legal & non-legal responses',
        summary:
          'Whenever you study a real issue—such as over-representation of First Nations people in custody, disability access, bail reform, or an Australian detained overseas—grade the system using clear criteria.',
        points: [
          {
            heading: 'The 8 effectiveness criteria checklist',
            explanation:
              'Instead of just saying "the law worked well" or "the law failed", test the response against these exact questions:',
            bullets: [
              'Accessibility: can ordinary people afford and understand it?',
              'Resource efficiency: does it deliver results without wasting money or dragging on for years?',
              'Enforceability: can authorities actually make people obey the ruling?',
              'Responsiveness: does the law react quickly when society or harm becomes clear?',
              'Protection of individual rights & Rule of Law: are vulnerable people treated fairly without abuse of power?',
              'Meeting society’s needs & Achieving justice: does the outcome feel fair to both the individual and the wider community?',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-crime',
    code: 'HSC CORE I',
    title: 'Crime',
    year: 'Year 12',
    hours: '30% of course time',
    overview:
      'Follows the entire criminal justice journey from start to finish: what makes an act a crime, police investigation powers, the trial and defences, sentencing and post-sentencing, young offenders, and international crime.',
    startHere:
      'Every stage of criminal law balances two opposing pulls: protecting the community from harm vs protecting a suspect’s freedoms so innocent people aren’t locked up. Follow this module like a movie from the moment a crime happens to the final sentence.',
    examFocus: [
      'Understand Actus Reus (guilty physical act) + Mens Rea (guilty mind/intent) vs Strict Liability (no intent needed, e.g. speeding).',
      'Track the constant tension between police investigation powers (arrest, search, interrogation) and suspect rights (silence, bail, Legal Aid).',
      'Know criminal trial elements: burden & standard of proof (beyond reasonable doubt), charge negotiation, complete vs partial defences, and the jury’s role.',
      'Evaluate sentencing (purposes, aggravating/mitigating factors, circle sentencing, young offenders/doli incapax, and post-sentencing laws) + international crime (ICC & transnational crime).',
    ],
    sections: [
      {
        id: 'ls-crime-nature-investigation',
        title: '1–2. What makes a crime & how police investigate',
        syllabusTag: 'HSC CORE I.1–I.2 · Nature of crime & investigation process',
        summary:
          'A crime is an act or omission harming society that the state prosecutes. Before anyone is convicted, police gather evidence within strict legal boundaries.',
        points: [
          {
            heading: 'Elements of a crime: Actus Reus, Mens Rea & Strict Liability',
            explanation:
              'For most serious crimes, the prosecution must prove two things AND a causal link (causation—that the accused’s act directly caused the harm):',
            bullets: [
              'Actus Reus: the guilty physical act (or failing to act when legally required).',
              'Mens Rea: the guilty state of mind—intention, recklessness, or criminal negligence.',
              'Strict liability offences: minor rules (speeding, selling alcohol to a minor) where only Actus Reus matters—saying "I didn’t mean to" isn’t an excuse.',
              'Summary vs Indictable: Summary = less serious (heard quickly in Local Court by a magistrate, e.g. shoplifting). Indictable = serious (murder, robbery—eligible for District/Supreme Court jury trial).',
              'Parties to a crime: Principal in the 1st degree (commits the act), 2nd degree (helps at the scene), Accessory before the fact (plans/aids earlier), Accessory after the fact (helps hide/escape afterward).',
            ],
          },
          {
            heading: 'Police powers, warrants, bail & suspect rights',
            explanation:
              'Under LEPRA (Law Enforcement (Powers and Responsibilities) Act 2002 (NSW)), police can stop/search on reasonable suspicion, use warrants for home searches, arrest on reasonable grounds, and question suspects (with right to silence and mandatory recording). After charging, a suspect either gets Bail (released conditionally until trial) or Remand (held in custody—especially for serious "show cause" charges).',
          },
        ],
        flow: {
          caption: 'The criminal justice pathway in NSW',
          steps: [
            { title: 'Report & Investigate', detail: 'Police gather evidence, warrants & arrest' },
            { title: 'Charge & Bail', detail: 'Summons/charge laid; bail or remand decided' },
            { title: 'Trial & Verdict', detail: 'Plea, evidence, defences & jury/magistrate ruling' },
            { title: 'Sentence & Beyond', detail: 'Penalty imposed; parole or rehabilitation' },
          ],
        },
      },
      {
        id: 'ls-crime-trial-sentencing',
        title: '3–4. The criminal trial, defences & sentencing',
        syllabusTag: 'HSC CORE I.3–I.4 · Trial process & punishment',
        summary:
          'In court, the accused is presumed innocent until proven guilty beyond reasonable doubt—and if convicted, sentencing weighs punishment against rehabilitation.',
        points: [
          {
            heading: 'Trial roles, burden of proof & defences',
            explanation:
              'The prosecution (Police Prosecutor in Local Court, DPP in higher courts) carries the burden of proof. Defendants may hire lawyers, apply for Legal Aid (Dietrich v R 1992 confirms serious trials require fair representation), or agree to charge negotiation (pleading guilty to a lesser charge to save trial time).',
            bullets: [
              'Complete defences (lead to full acquittal / not guilty): mental illness, self-defence, necessity, duress, automatism, consent.',
              'Partial defences to murder ONLY (reduce murder to manslaughter): substantial impairment of the mind, extreme provocation.',
              'Juries: 12 ordinary citizens decide guilt on facts; 11–1 majority verdicts allowed after deadlock in NSW.',
            ],
          },
          {
            heading: 'Purposes of punishment, alternatives & post-sentencing',
            explanation:
              'Judges balance 4 purposes—Deterrence (warning the offender and public), Retribution (fair payback), Rehabilitation (fixing root causes), and Incapacitation (locking away to protect society)—alongside aggravating and mitigating factors and Victim Impact Statements.',
            bullets: [
              'Alternative sentencing: Circle sentencing (Aboriginal elders & magistrate talk through harm together) and Restorative Justice (Youth Justice Conferencing).',
              'Post-sentencing: security classification, parole, sex offender register, deportation, and controversial preventative/continued detention after a sentence ends.',
            ],
          },
        ],
      },
      {
        id: 'ls-crime-young-intl',
        title: '5–6. Young offenders & International crime',
        syllabusTag: 'HSC CORE I.5–I.6 · Youth justice & global crime',
        summary:
          'Children’s brains and circumstances differ from adults—and some crimes cross borders or shock the whole world.',
        points: [
          {
            heading: 'Young offenders & doli incapax',
            explanation:
              'In NSW, children under 10 cannot be charged. Between ages 10 and 13, doli incapax presumes a child lacks capacity to know their act was seriously wrong unless the prosecution proves otherwise. Police use warnings, cautions, Youth Justice Conferences, and the private Children’s Court—prioritising rehabilitation over jail.',
          },
          {
            heading: 'International crime: Crimes against the community vs Transnational',
            explanation:
              'Crimes against the international community (genocide, war crimes, crimes against humanity) can be tried at the International Criminal Court (ICC), though state sovereignty limits enforcement. Transnational crimes (drug/people trafficking, cybercrime) cross borders and require extradition treaties and AFP/Interpol cooperation.',
          },
        ],
        authorities: {
          caption: 'Key criminal legislation & cases',
          items: [
            { name: 'Crimes Act 1900 (NSW)', kind: 'Legislation', summary: 'Primary NSW statute defining offences, defences, and maximum penalties.' },
            { name: 'LEPRA 2002 (NSW)', kind: 'Legislation', summary: 'Sets police powers of arrest, search, warrants, and suspect safeguards.' },
            { name: 'Young Offenders Act 1997 (NSW)', kind: 'Legislation', summary: 'Diverts young people away from court via warnings, cautions, and conferences.' },
            { name: 'Rome Statute (1998)', kind: 'Treaty', summary: 'Established the International Criminal Court (ICC) for genocide, war crimes, and crimes against humanity.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'ls-human-rights',
    code: 'HSC CORE II',
    title: 'Human rights',
    year: 'Year 12',
    hours: '20% of course time',
    overview:
      'Traces how basic human freedoms evolved historically, examines international declarations and courts vs state sovereignty, explains how Australia protects (and limits) human rights without a federal Charter of Rights, and investigates a real contemporary human rights issue.',
    startHere:
      'Human rights are basic freedoms you hold simply because you are human—like not being enslaved, getting a fair trial, or going to school. The tricky puzzle of this module is: if a country signs a global rights treaty and then ignores it, who can actually stop them?',
    examFocus: [
      'Trace the 7 historical movements: abolition of slavery, trade unionism, universal suffrage, universal education, self-determination, environmental rights, and peace rights.',
      'Know the International Bill of Rights: UDHR (1948 declaration—persuasive) + ICCPR & ICESCR (1966 binding treaties).',
      'Explain how State Sovereignty both helps (states join treaties freely) and blocks enforcement (states refuse courts or UN interference).',
      'Know how Australia protects rights (Constitution, Statute, Common law, Courts, NGOs, Media) and weigh arguments for vs against an Australian Charter of Rights.',
    ],
    sections: [
      {
        id: 'ls-hr-development',
        title: '1. What human rights are & how they developed',
        syllabusTag: 'HSC CORE II.1 · Nature & development of human rights',
        summary:
          'Human rights are universal (for everyone), inalienable (cannot be taken away), inherent (born with them), and indivisible (all equally vital). They didn’t appear overnight—people fought for each wave.',
        points: [
          {
            heading: 'Seven key human rights milestones & the International Bill of Rights',
            explanation:
              'After World War II exposed horrific atrocities, the UN wrote the first global blueprint for human dignity.',
            bullets: [
              'Historical waves: Abolition of slavery → Trade unionism & labour rights → Universal suffrage (everyone voting) → Universal education → Self-determination (peoples choosing their own governance) → Environmental & Peace rights (third-generation collective rights).',
              'UDHR (1948): Universal Declaration of Human Rights—soft law (inspiring benchmark, not legally binding on its own).',
              'ICCPR & ICESCR (1966): hard-law treaties covering Civil/Political rights (free speech, fair trial) and Economic/Social/Cultural rights (work, health, education).',
            ],
          },
        ],
        timeline: {
          caption: 'Key milestones in human rights recognition',
          events: [
            { date: '1833 / 1926', title: 'Abolition of Slavery', detail: 'British Slavery Abolition Act (1833) & League of Nations Slavery Convention (1926).' },
            { date: '1894 / 1902', title: 'Women’s Suffrage in Aust.', detail: 'South Australia (1894) and Federal Parliament (1902) extend votes to women (First Nations full federal vote 1962).' },
            { date: '1948', title: 'UDHR Adopted', detail: 'UN General Assembly adopts 30 universal articles—persuasive moral benchmark.' },
            { date: '1966', title: 'ICCPR & ICESCR', detail: 'Binding twin covenants turning UDHR promises into international treaty law.' },
          ],
        },
      },
      {
        id: 'ls-hr-enforcement-aus',
        title: '2–3. Enforcing rights globally, in Australia & contemporary issues',
        syllabusTag: 'HSC CORE II.2–II.3 · International & Australian protection',
        summary:
          'International enforcement relies heavily on persuasion, NGOs, media "naming and shaming", and rare prosecutions—while Australia protects rights through a patchwork of laws rather than a single federal Bill of Rights.',
        points: [
          {
            heading: 'Global tools vs State Sovereignty',
            explanation:
              'State sovereignty means every country governs itself without outside interference. So the UN, ICJ, ICC, NGOs (Amnesty, Human Rights Watch), and media often rely on diplomatic pressure and sanctions unless a nation voluntarily submits to a court.',
          },
          {
            heading: 'How Australia protects rights & the Charter of Rights debate',
            explanation:
              'Australia has a dualist system: Parliament must pass a domestic Act (like the Racial Discrimination Act 1975 or Sex Discrimination Act 1984) to make a treaty enforceable here. The Constitution gives only a handful of express rights (e.g. trial by jury for federal indictable offences, freedom of religion) plus implied political communication.',
            bullets: [
              'For a Charter of Rights: fills gaps for minorities/refugees, educates citizens, stops governments passing harsh laws quietly.',
              'Against a Charter of Rights: shifts power from elected MPs to unelected judges, risks locking rights in outdated wording, and common law + statute already work well.',
              'Contemporary issue example (e.g. human trafficking, child soldiers, asylum seekers): always evaluate legal treaties/laws alongside NGO/media pressure.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-options',
    code: 'HSC PART III',
    title: 'Options (Choose Two)',
    year: 'Year 12',
    hours: '25% each (50% total)',
    overview:
      'Covers all seven HSC Legal Studies Options in plain English—Consumers, Global environmental protection, Family, Indigenous peoples, Shelter, Workplace, and World order—so you can learn whichever two your school studies from zero.',
    startHere:
      'In the HSC exam you answer essays on TWO of these seven real-world legal arenas. Each option follows the same three-part rhythm: (1) What is this area of law? (2) What legal & non-legal tools respond to problems? (3) How well do they handle 4 contemporary issues?',
    examFocus: [
      'Pick the two Options you are studying and learn both legal (statutes, courts, tribunals, treaties) and non-legal (NGOs, media, unions, ADR) responses.',
      'For every Option, connect your points back to the mandatory contemporary issues listed in the syllabus.',
      'Always evaluate effectiveness (enforceability, accessibility, responsiveness, resource efficiency, justice).',
    ],
    sections: [
      {
        id: 'opt-consumers',
        title: 'Option 1: Consumers',
        syllabusTag: 'HSC PART III · Option 1: Consumers',
        summary:
          'Protects everyday buyers against unfair contracts, faulty products, misleading ads, and predatory loans.',
        points: [
          {
            heading: 'Contracts, Australian Consumer Law & remedies',
            explanation:
              'A valid contract needs an offer, acceptance, consideration (something of value exchanged), intention, and capacity. Because giant companies hold way more bargaining power than shoppers, the Australian Consumer Law (ACL 2010) steps in with automatic consumer guarantees (goods must be safe, match description, and do their job), bans misleading conduct and unconscionable contracts, and regulates occupational licensing and advertising (ACCC, NSW Fair Trading, NCAT).',
            bullets: [
              'Contemporary issues: Credit (buy-now-pay-later & payday loans), Product certification (safety ticks & greenwashing), Marketing innovations (influencer sponsorships & targeted data ads), and Technology (online scams & cross-border dropshipping).',
            ],
          },
        ],
      },
      {
        id: 'opt-global-env',
        title: 'Option 2: Global environmental protection',
        syllabusTag: 'HSC PART III · Option 2: Global environmental protection',
        summary:
          'Examines how international law tries to stop climate change, deforestation, and ocean loss across sovereign borders.',
        points: [
          {
            heading: 'ESD principles, sovereignty & Australia’s federal structure',
            explanation:
              'Ecologically Sustainable Development (ESD) rests on four ideas: protecting biodiversity, intergenerational equity (fairness to future kids), intragenerational equity (fairness across rich/poor nations today), and the precautionary principle (don’t wait for 100% proof before preventing serious irreversible harm).',
            bullets: [
              'Tools & tension: Treaties like the Paris Agreement (2015) and Montreal Protocol rely on state sovereignty—nations set voluntary targets unless domestic laws (like Australia’s EPBC Act 1999) enforce them. States and Federal government sometimes clash over mining vs conservation.',
              'Contemporary issues: Global environmental threats, demand for resources vs conservation, Australia’s responses to global treaties, and barriers to global action.',
            ],
          },
        ],
      },
      {
        id: 'opt-family',
        title: 'Option 3: Family',
        syllabusTag: 'HSC PART III · Option 3: Family',
        summary:
          'Covers marriage, de facto relationships, divorce, children & property after separation, domestic violence, and evolving family laws.',
        points: [
          {
            heading: 'Marriage, separation & protecting children and victims',
            explanation:
              'Family law balances private relationships with protecting vulnerable partners and children under the Family Law Act 1975 (Cth) (federal) and Crimes (Domestic and Personal Violence) Act 2007 (NSW) (state).',
            bullets: [
              'Valid marriage: consensual union of two people (including same-sex since 2017), over 18, not closely related, properly witnessed.',
              'Separation & divorce: no-fault divorce after 12 months’ separation; mandatory mediation (Family Dispute Resolution) unless family violence exists; child decisions put the "best interests of the child" first; property split weighs financial and homemaking contributions.',
              'Domestic violence: Apprehended Domestic Violence Orders (ADVOs) give fast protection, though breaches remain a serious enforcement challenge.',
              'Contemporary issues: Recognition of same-sex relationships, changing parental responsibility, surrogacy & birth technologies, and care and protection of children.',
            ],
          },
        ],
      },
      {
        id: 'opt-indigenous',
        title: 'Option 4: Indigenous peoples',
        syllabusTag: 'HSC PART III · Option 4: Indigenous peoples',
        summary:
          'Investigates how domestic and international law recognise—or fail to recognise—the rights of First Nations peoples globally.',
        points: [
          {
            heading: 'Self-determination, UNDRIP & contemporary rights struggles',
            explanation:
              'Indigenous peoples share deep ancestral continuity with lands pre-colonisation and often face historical dispossession. Self-determination means the collective right to govern their own communities, culture, and future.',
            bullets: [
              'Instruments & sovereignty: UN Declaration on the Rights of Indigenous Peoples (UNDRIP 2007) sets global standards, yet remains non-binding soft law—dependent on domestic statutes (Native Title Act, state land rights, heritage acts) and NGO/media advocacy.',
              'Contemporary issues: Loss of cultural rights & languages, land rights, legal rights to natural resources, and intellectual property rights (ICIP).',
            ],
          },
        ],
      },
      {
        id: 'opt-shelter',
        title: 'Option 5: Shelter',
        syllabusTag: 'HSC PART III · Option 5: Shelter',
        summary:
          'Explores the legal rules around buying a home, renting, social housing, and protecting people from unfair eviction or homelessness.',
        points: [
          {
            heading: 'Buying, leasing & housing justice',
            explanation:
              'While international law recognises a right to adequate housing (ICESCR Art 11), Australia treats housing mainly through property and tenancy law rather than an enforceable constitutional right.',
            bullets: [
              'Purchasing: separate houses vs strata/shared spaces, private treaty vs auction (no cooling-off at auction!), Torrens title registration, mortgages, and buyer protections.',
              'Leasing: Residential Tenancies Act 2010 (NSW) balances landlord rights with tenant protections (bonds, repairs, ending no-grounds evictions), enforced at NCAT—boarders/lodgers and aged care have separate, often weaker rules.',
              'Contemporary issues: Housing affordability, discrimination, homelessness, and social/public/community/cooperative housing.',
            ],
          },
        ],
      },
      {
        id: 'opt-workplace',
        title: 'Option 6: Workplace',
        syllabusTag: 'HSC PART III · Option 6: Workplace',
        summary:
          'Explains how employment contracts, Awards, Enterprise Agreements, safety rules, and industrial tribunals protect workers and employers.',
        points: [
          {
            heading: 'Contracts, Fair Work framework & workplace protections',
            explanation:
              'Notice the critical distinction between a contract OF service (an employee protected by leave, awards, and unfair dismissal laws) and a contract FOR services (an independent contractor running their own gig/business).',
            bullets: [
              'Framework: Fair Work Act 2009 (Cth) sets the 11 National Employment Standards (NES), Modern Awards, Enterprise Agreements (BOOT test), and Fair Work Commission dispute resolution, alongside trade unions, employer associations, and SafeWork NSW.',
              'Contemporary issues: Workplace discrimination, WHS safety, termination of employment (unfair/unlawful dismissal), and leave entitlements (parental, domestic violence, sick/annual).',
            ],
          },
        ],
      },
      {
        id: 'opt-world-order',
        title: 'Option 7: World order',
        syllabusTag: 'HSC PART III · Option 7: World order',
        summary:
          'Studies how nations prevent war, regulate conflict, and build peace through the UN, treaties, courts, diplomacy, and humanitarian law.',
        points: [
          {
            heading: 'Inter-state vs intra-state conflict, UN & Responsibility to Protect',
            explanation:
              'Modern conflicts are often intra-state (civil wars inside one country) rather than classic inter-state wars between armies—making UN intervention tricky because of state sovereignty.',
            bullets: [
              'Tools: UN Charter (bans aggressive force except self-defence or Security Council approval), ICJ (state disputes), ICC (war crimes), Geneva Conventions (rules of war protecting civilians), diplomacy, sanctions, NGOs (Red Cross), and media.',
              'Contemporary issues: Responsibility to Protect (R2P—if a state slaughters its own people, the world has a duty to intervene), regional/global flashpoints, success of global cooperation, and rules regarding the conduct of hostilities (autonomous weapons, civilian targeting).',
            ],
          },
        ],
      },
    ],
  },
];

export const LEGAL_STUDIES_LEARN: SubjectLearn = {
  subjectId: 'legal-studies',
  subjectName: 'Legal Studies',
  code: 'LEG-11/12',
  overview:
    'A from-scratch guide to the NESA Stage 6 Legal Studies syllabus—explaining how laws are made, how courts and rights work in practice, criminal justice, human rights, and all seven Year 12 Options.',
  modules: LEGAL_STUDIES_LEARN_MODULES,
};
