import { ModuleLearn, SubjectLearn } from '../learnTypes';

export const ENGLISH_STANDARD_LEARN_MODULES: ModuleLearn[] = [
  {
    moduleId: 'es-reading-to-write',
    code: 'EST-11-01–06',
    title: 'Reading to write: Transition to English Standard',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Shows you how reading great writing closely unlocks your own writing—teaching what mode, medium, context, and figurative language actually mean, and how to compose persuasive, discursive, and imaginative pieces from scratch.',
    startHere:
      'Many people think English is just "remembering quotes". Really, it is a workshop: first you open up how a writer built a powerful effect (Reading), then you borrow those tools to build your own piece (Writing).',
    examFocus: [
      'Understand the difference between mode (spoken, written, visual), medium (novel, podcast, film, article), and context (when/where it was made).',
      'Always connect a language technique to what it makes the reader think or feel—never just name-drop a metaphor.',
      'Know the three main writing styles: Persuasive (argue one side), Discursive (explore several sides conversationally), and Imaginative (tell a story).',
      'Use metalanguage (words like tone, syntax, imagery, motif) when reflecting on why your editing choices work.',
    ],
    sections: [
      {
        id: 'es-rtw-understanding',
        title: 'How language creates meaning (Understanding)',
        syllabusTag: 'EST-11 · Understanding how texts work',
        summary:
          'Every text is built out of deliberate choices—from the big picture (its form and medium) down to tiny word and sentence choices.',
        points: [
          {
            heading: 'Mode, medium, and context decoded',
            explanation:
              'Before analysing a single quote, ask three basic questions: How is it communicated? What format is it in? And what world was it made in?',
            analogy:
              'Think of a story like a song. The medium is the instrument (podcast, novel, short film), the mode is whether you read, hear, or watch it, and the context is the time and culture the songwriter lived in.',
            bullets: [
              'Mode: written words, spoken voice, still images, moving video, or a mix (multimodal).',
              'Medium: the delivery format—a print short story, a newspaper op-ed, an Instagram reel, a graphic novel.',
              'Context: the author’s personal background, historical moment, and social values—which shape what seems normal or urgent.',
            ],
          },
          {
            heading: 'How to analyse language without sounding robotic',
            explanation:
              'Figurative language (like metaphors, similes, personification) and sentence choices (short punchy sentences vs long flowing ones) aren’t decorative—they control the reader’s pace and emotion.',
            workedExample: {
              title: 'Turning a quote into genuine analysis',
              problem: 'Analyse the sentence: "The factory chimney coughed grey smoke over the quiet street."',
              steps: [
                'Spot the device: "coughed" gives a brick chimney human sickness (personification).',
                'Notice the word feeling: "grey" and "coughed" feel heavy, unhealthy, and tired.',
                'Connect to meaning: the writer makes pollution feel like an illness choking an innocent neighbourhood.',
              ],
              answer:
                'By personifying the chimney as "coughing" grey smoke, the composer portrays industrial progress as a sickness quietly suffocating everyday community life.',
            },
            commonMistake: {
              misconception: '"The author uses a metaphor to grab the reader’s attention and make the text flow."',
              correction:
                'Generic phrases earn almost no marks. Always say specifically WHAT idea, emotion, or relationship the technique reveals.',
            },
          },
        ],
        keyTerms: [
          { term: 'Metalanguage', definition: 'Words used to talk about language itself (e.g., tone, syntax, metaphor, modality, juxtaposition).' },
          { term: 'Syntax', definition: 'How words and clauses are arranged into sentences—short sentences create tension; long ones slow time down.' },
          { term: 'Figurative language', definition: 'Non-literal expressions (metaphor, simile, symbolism) that link concrete images to abstract ideas.' },
        ],
      },
      {
        id: 'es-rtw-responding',
        title: 'Writing in three styles & editing your draft (Responding)',
        syllabusTag: 'EST-11 · Persuasive, discursive & imaginative writing',
        summary:
          'Using texts you read as inspiration, you practise writing for real audiences—and then drafting, cutting, and reflecting to make each piece sharper.',
        points: [
          {
            heading: 'Choosing between Imaginative, Discursive & Persuasive',
            explanation:
              'Each form has a different relationship with the reader.',
            bullets: [
              'Imaginative: pulls the reader inside a moment through sensory detail ("show, don’t just tell") rather than dumping plot.',
              'Discursive: thinks out loud about an intriguing question—exploring multiple angles with curiosity, anecdotes, and a conversational voice.',
              'Persuasive: takes a clear stand and uses evidence, tone, and rhetorical questions to move the audience to agree.',
            ],
          },
          {
            heading: 'Why drafting and reflecting matter',
            explanation:
              'Great writers rarely nail a piece on the first try. Reading your draft aloud exposes clunky syntax, vague verbs, and flat endings—and reflection asks you to explain why your edits improved the piece.',
          },
        ],
        flow: {
          caption: 'The Reading-to-Write loop',
          steps: [
            { title: 'Read closely', detail: 'Spot how a mentor text creates voice or tension' },
            { title: 'Borrow & draft', detail: 'Test those moves in your own story or essay' },
            { title: 'Revise & edit', detail: 'Cut filler, sharpen verbs & vary sentence rhythm' },
            { title: 'Reflect', detail: 'Explain how your choices shaped meaning for readers' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'es-contemporary-possibilities',
    code: 'EST-11-01–06',
    title: 'Contemporary possibilities',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Explores how storytelling changes when it moves onto screens, apps, podcasts, and multimodal platforms—and how modern creators adapt older stories (intertextuality and appropriation) for new audiences.',
    startHere:
      'A story used to mean ink on paper. Today a story can mix video, sound, clickable maps, text messages, and live feeds all at once. This module asks: how do digital tools change the story being told?',
    examFocus: [
      'Analyse multimodal texts across more than one channel: written text, sound/music, visuals/camera framing, and interactive design.',
      'Explain intertextuality (referencing another text) and appropriation (reworking an older text in a new setting).',
      'Question what values or assumptions digital platforms silently bake in (e.g., algorithms, curated identities, clickbait).',
    ],
    sections: [
      {
        id: 'es-cp-multimodal',
        title: 'Digital storytelling, adaptation & intertextuality',
        syllabusTag: 'EST-11 · Multimodal texts & emerging mediums',
        summary:
          'When you move a story from a book to a film, podcast, or interactive website, the medium itself shapes what the audience notices and trusts.',
        points: [
          {
            heading: 'How multimodal texts layer meaning',
            explanation:
              'A complex digital text doesn’t just repeat words—its visuals, sound, and pacing work together (or clash ironically) to guide your reaction.',
            bullets: [
              'Visual & spatial: camera angle (low angle feels powerful; close-up feels intimate), colour palette, and layout.',
              'Audio: voice tone, silence, sound effects, and background music.',
              'Interactive: scrolling reveals, hyperlinks, or branching choices that turn the reader into a participant.',
            ],
          },
          {
            heading: 'Adaptation, appropriation & intertextuality',
            explanation:
              'Stories constantly talk to older stories.',
            bullets: [
              'Intertextuality: nodding to another well-known text (a myth, Bible verse, song lyric, or movie) so its meaning enriches the new scene.',
              'Appropriation: taking an older story and rebuilding it for a new time or audience (e.g., turning a Shakespeare play into a modern teen film).',
              'Values & assumptions: notice who gets a voice in digital media and what assumptions about privacy, truth, or success the platform promotes.',
            ],
          },
        ],
        keyTerms: [
          { term: 'Multimodal text', definition: 'A text combining two or more communication modes (such as written text + sound + moving image).' },
          { term: 'Intertextuality', definition: 'When one text references or echoes another text to add layers of meaning.' },
          { term: 'Appropriation', definition: 'Reimagining an existing story or character in a new context, medium, or cultural perspective.' },
        ],
        recall: [
          {
            question: 'Why does changing the medium (e.g. novel → interactive website) change a story’s meaning?',
            answer:
              'Each medium controls pace and intimacy differently: a novel builds interior thoughts through words, whereas an interactive site uses sound, visuals, and user clicks to create immediacy or choice.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-close-study-y11',
    code: 'EST-11-01–06',
    title: 'Close study of literature',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Teaches you how to read ONE full literary work (a novel, play, or poetry collection) deeply—tracking how form, tone, point of view, and conventions build a cohesive world and invite different personal interpretations.',
    startHere:
      'Instead of skimming short extracts, you stay with one substantial book, play, or poet from start to finish. By slowing down, you start noticing patterns—repeated images, shifting tone, and moments where the writer breaks expectations.',
    examFocus: [
      'Explain how form (novel vs drama vs poetry), tone, and point of view shape the reader’s sympathy and judgement.',
      'Spot where the text follows traditional genre rules (conventions) and where it deliberately breaks them.',
      'Support your own personal interpretation with precise, well-chosen textual evidence.',
    ],
    sections: [
      {
        id: 'es-cs11-reading',
        title: 'Form, tone, point of view & literary conventions',
        syllabusTag: 'EST-11 · Literary form & interpretation',
        summary:
          'Close study asks how the "what" (the ideas and characters) is inseparable from the "how" (the structure, voice, and craft).',
        points: [
          {
            heading: 'Point of view, tone & genre conventions',
            explanation:
              'Notice who holds the microphone in the text and how the writer’s attitude comes through.',
            bullets: [
              'Point of view: first-person ("I" — intimate but biased/unreliable) vs third-person (limited to one mind, or omniscient knowing all).',
              'Tone: the speaker’s emotional stance—tender, satirical, bitter, detached—built through word choice (diction).',
              'Conforming vs challenging conventions: a detective story usually ends with neat justice; challenging that convention by leaving the crime unsolved forces the reader to stay uncomfortable.',
            ],
          },
          {
            heading: 'Building an evidence-backed interpretation',
            explanation:
              'Two readers can disagree about a character’s motives—and both can earn top marks if they ground their view in specific moments from the text.',
            workedExample: {
              title: 'Structuring a close-study paragraph (PEEL / PETAL)',
              problem: 'How do you write an analytical paragraph without drifting into plot summary?',
              steps: [
                'Point (Idea): state ONE clear claim about how the composer represents an idea.',
                'Evidence + Technique: embed a short quote and name the specific feature (e.g. motif, dramatic irony, caesura).',
                'Analysis: unpack how that technique shapes the reader’s understanding.',
                'Link: tie back to the essay question and the text’s wider message.',
              ],
              answer: 'Focus on "why the writer did this" rather than "what happened next".',
            },
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-human-experiences',
    code: 'EST-12-01–06',
    title: 'Texts and human experiences',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Investigates how stories represent individual and shared human experiences—emotions, resilience, conformity, and the surprising contradictions in why people act the way they do—across both unseen texts and your prescribed text.',
    startHere:
      'Think about why humans tell stories in the first place: to make sense of grief, belonging, fear, rebellion, and hope. This Year 12 module asks how writers capture both what we feel alone and what communities go through together.',
    examFocus: [
      'Explore individual vs collective human experiences and human qualities/emotions (empathy, grief, resilience, ambition).',
      'Look for anomalies (people who don’t fit the group), paradoxes (contradictions that are somehow true), and inconsistencies in human behaviour.',
      'Be ready for BOTH unseen short texts (Paper 1 Section I) and an essay on your prescribed text (Paper 1 Section II).',
    ],
    sections: [
      {
        id: 'es-he-concepts',
        title: 'Individual vs collective experiences, anomalies & paradoxes',
        syllabusTag: 'EST-12 · Core ideas of human experience',
        summary:
          'Human behaviour is rarely simple. Texts come alive when characters wrestle with conflicting desires, social pressure, and unexpected change.',
        points: [
          {
            heading: 'Four key lenses for any text in this module',
            explanation:
              'Whenever you read an unseen extract or revisit your prescribed text, check these four questions:',
            bullets: [
              'Individual vs Collective: how does a private inner struggle connect to a whole community’s history (war, migration, bushfire, family)?',
              'Emotions & Qualities: how does the text show courage, isolation, compassion, or regret without lecturing?',
              'Anomalies: who stands outside the crowd or breaks expectations—and what does the crowd do in response?',
              'Paradoxes & Inconsistencies: where do people say one thing and do another, or find strength inside weakness?',
            ],
            analogy:
              'A paradox isn’t a mistake—like missing someone you argued with every day, or feeling loneliest in a crowded city, real life is full of contradictory feelings.',
          },
          {
            heading: 'Responding to unseen texts & writing essays',
            explanation:
              'In unseen short-answer questions, match your depth to the marks (a 2-mark question needs 1 clear point + 1 analysed quote; a 5-mark question needs 2–3 well-explained examples). For your prescribed text essay, anchor every paragraph to the specific question rather than reciting a memorised plot.',
          },
        ],
        widget: 'essay-architect',
        authorities: {
          caption: '2027–2030 Prescribed Texts — Texts and human experiences',
          items: [
            { name: 'Cold Enough for Snow — Jessica Au', kind: 'Case Study', summary: 'Prose fiction: quiet mother–daughter travel in Japan exploring memory, distance, and unspoken affection.' },
            { name: 'An Imaginary Life — David Malouf', kind: 'Case Study', summary: 'Prose fiction: exiled poet Ovid learns humility and belonging through language and the wild.' },
            { name: 'Short Stories — Henry Lawson', kind: 'Case Study', summary: 'Prose fiction: Australian bush stoicism, mateship, hardship, and irony across 5 classic stories.' },
            { name: 'Selected Poems — Rosemary Dobson / Gwen Harwood / Samuel Wagan Watson', kind: 'Case Study', summary: 'Poetry options examining art, memory, mortality, family, and First Nations perspectives.' },
            { name: 'Question 7 / Away / One Night the Moon', kind: 'Case Study', summary: 'Nonfiction (Flanagan), drama (Gow), and film (Perkins) on memory, reconciliation, grief, and empathy.' },
          ],
        },
        recall: [
          {
            question: 'What is the difference between an anomaly and a paradox in human experience?',
            answer:
              'An anomaly is something or someone that breaks the expected pattern (e.g. a compassionate enemy). A paradox is an apparent contradiction that reveals a deeper truth (e.g. silence communicating louder than speech).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-language-identity',
    code: 'EST-12-01–06',
    title: 'Language, identity and culture',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Examines how the language we speak (or silence) shapes who we are, where we belong, and how texts either reinforce cultural stereotypes or challenge and disrupt them.',
    startHere:
      'Think about how your voice changes when texting a best friend, talking to grandparents, or speaking in a formal interview. Language isn’t just a neutral tool—it carries your family history, cultural identity, and sense of belonging.',
    examFocus: [
      'Show how language both reflects identity (heritage, slang, accent, silence) and actively shapes how others see us.',
      'Explain how texts affirm (support), ignore, challenge, or disrupt cultural assumptions.',
      'Link personal, social, cultural, and historical context directly to the author’s language choices.',
    ],
    sections: [
      {
        id: 'es-lic-core',
        title: 'How language shapes belonging, culture & assumptions',
        syllabusTag: 'EST-12 · Module A: Language, identity and culture',
        summary:
          'When people move between countries, generations, or communities, language becomes the bridge—or the barrier—to feeling understood.',
        points: [
          {
            heading: 'Identity, code-switching & cultural assumptions',
            explanation:
              'Authors use dialogue, dialect, untranslated words, sensory memories, and contrast between generations to show what happens when two cultures meet.',
            bullets: [
              'Affirming vs disrupting: does the text comfort readers with familiar cultural stereotypes, or force them to rethink narrow labels?',
              'Bicultural tension: characters caught between their parents’ heritage language/values and the dominant public culture.',
              'Silence & voice: who gets to speak, whose accent or dialect is respected, and what gets lost in translation?',
            ],
          },
        ],
        authorities: {
          caption: '2027–2030 Prescribed Texts — Language, identity and culture',
          items: [
            { name: 'The Namesake — Jhumpa Lahiri', kind: 'Case Study', summary: 'Prose fiction: Gogol Ganguli’s lifelong tension with his name, Bengali heritage, and American identity.' },
            { name: 'Swallow the Air — Tara June Winch', kind: 'Case Study', summary: 'Prose fiction: May’s journey across Australia exploring Aboriginal identity, grief, and cultural connection.' },
            { name: 'The Perseverance — Raymond Antrobus', kind: 'Case Study', summary: 'Poetry: d/Deaf identity, Jamaican-British heritage, communication barriers, and tenderness.' },
            { name: 'Contemporary Asian Australian Poets', kind: 'Case Study', summary: 'Anthology of 7 poets exploring migration, food, accents, memory, and hybrid cultural identity.' },
            { name: 'The Quiet Girl / Shafana and Aunt Sarrinah', kind: 'Case Study', summary: 'Film (Irish-language quiet intimacy) & drama (two Afghan-Australian women debating identity and faith).' },
          ],
        },
        keyTerms: [
          { term: 'Cultural assumption', definition: 'An unspoken belief a society treats as "obvious" or "normal" until a text questions it.' },
          { term: 'Dialect / Idiom', definition: 'Regional or cultural speech patterns that signal where a speaker comes from and who their community is.' },
        ],
      },
    ],
  },
  {
    moduleId: 'es-close-study-y12',
    code: 'EST-12-01–06',
    title: 'Close study of literature',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Deepens your analysis of ONE substantial prescribed text—examining how form, structure, stylistic choices, and context work together as an artistic whole to position readers and invite varied interpretations.',
    startHere:
      'Think of this module like taking apart a mechanical watch. You don’t just admire the time on the face—you study how every spring and gear (structure, motif, voice, ending) fits together to create the overall impact.',
    examFocus: [
      'Move beyond isolated quotes to discuss the text’s macro-structure (opening, turning points, ending, recurring motifs).',
      'Explain how the text positions the reader—whose perspective are we invited to trust or question?',
      'Consider alternative interpretations shaped by different reader contexts.',
    ],
    sections: [
      {
        id: 'es-cs12-integrity',
        title: 'Textual integrity, reader positioning & deeper analysis',
        syllabusTag: 'EST-12 · Module B: Close study of literature',
        summary:
          'In Module B, your job is to argue a personal, well-supported judgement about why this specific text’s form and style matter.',
        points: [
          {
            heading: 'What makes a text cohesive (textual integrity)',
            explanation:
              'Strong literary texts feel unified: their setting, character arcs, recurring symbols (motifs), and final scenes echo and deepen the opening ideas.',
            bullets: [
              'Positioning the reader: how does tone, irony, or camera/stage framing steer our sympathy?',
              'Macro vs micro analysis: pair big structural observations (e.g. non-linear flashbacks or dramatic foils) with close word-level analysis.',
              'Multiple perspectives: acknowledge how a modern reader might react differently from the original audience.',
            ],
          },
        ],
        authorities: {
          caption: '2027–2030 Prescribed Texts — Close study of literature (Year 12)',
          items: [
            { name: 'Feed — MT Anderson', kind: 'Case Study', summary: 'Prose fiction: satirical sci-fi warning about brain-implanted consumerism, decaying language, and corporate power.' },
            { name: 'Limberlost — Robbie Arnott', kind: 'Case Study', summary: 'Prose fiction: Tasmanian coming-of-age exploring masculinity, family silence, war’s shadow, and the natural world.' },
            { name: 'Collected Poems — Carol Ann Duffy', kind: 'Case Study', summary: 'Poetry: dramatic monologues and lyric poems probing memory, childhood, media detachment, and myth.' },
            { name: 'My People — Oodgeroo Noonuccal', kind: 'Case Study', summary: 'Poetry: landmark First Nations poetry blending cultural pride, protest, and connection to Country.' },
            { name: 'Much Ado About Nothing / Arrival', kind: 'Case Study', summary: 'Shakespearean comedy of wit/deception and Villeneuve’s sci-fi film on language, time, and grief.' },
          ],
        },
      },
    ],
  },
  {
    moduleId: 'es-craft-of-writing',
    code: 'EST-12-01–06',
    title: 'The craft of writing',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Turns you into a deliberate writer across four modes—imaginative, discursive, persuasive, and reflective—teaching how to manipulate voice, structure, and genre, and explain your choices in a sharp reflection.',
    startHere:
      'Think of this module as a driving test after studying maps all year. Instead of writing an essay about someone else’s book, YOU are in the driver’s seat—using deliberate style, imagery, and structure to move a reader, then explaining how you built it.',
    examFocus: [
      'Master all four forms: Imaginative (story/scene), Discursive (thoughtful exploration), Persuasive (argument), and Reflective (analysing your own craft).',
      'Experiment with changing point of view, context, or genre—and test whether the change works.',
      'In a reflection statement, cite specific lines from your own piece and explain the effect using metalanguage.',
    ],
    sections: [
      {
        id: 'es-cow-workshop',
        title: 'Mastering the 4 writing forms & reflective commentary',
        syllabusTag: 'EST-12 · Module C: The craft of writing',
        summary:
          'Every form has its own strengths. Knowing what each form is built to do prevents you from accidentally turning a discursive piece into an essay or a story into a lecture.',
        points: [
          {
            heading: 'Choosing your form and shaping voice',
            explanation:
              'Before writing a word, decide your purpose (entertain, explore, or persuade) and your audience.',
            bullets: [
              'Imaginative: zoom in on one tense or revealing scene rather than rushing through 10 years of plot.',
              'Discursive: blend personal anecdote, curiosity, and balanced viewpoints—no rigid "thesis" required.',
              'Persuasive: build logical momentum with credible examples, ethos/pathos/logos, and memorable closing rhythm.',
              'Reflective: evaluate what worked in your own draft, quoting 2–3 short phrases you wrote and naming the technique + intended effect.',
            ],
            commonMistake: {
              misconception: 'Writing a reflection that merely summarises your plot ("My story is about a boy who misses his train...").',
              correction:
                'Focus on CRAFT: explain WHY you opened with a fragmented sentence, shifted tense, or used a recurring motif—and what effect you wanted on the reader.',
            },
          },
        ],
        table: {
          caption: 'Quick comparison of the four Module C writing modes',
          headers: ['Mode', 'Main Goal', 'Tone & Voice', 'Signature Techniques'],
          rows: [
            ['Imaginative', 'Immerse the reader in an experience', 'Evocative, sensory, character-driven', 'Imagery, motif, subtext, pacing, symbolism'],
            ['Discursive', 'Explore an idea from multiple angles', 'Curious, conversational, open-minded', 'Anecdote, rhetorical questions, shifts in tone'],
            ['Persuasive', 'Convince an audience to adopt a stance', 'Assertive, urgent, credible', 'Modality, inclusive pronouns, antithesis, evidence'],
            ['Reflective', 'Evaluate your own writing decisions', 'Analytical, honest, self-aware', 'Metalanguage, self-quotation, cause-and-effect'],
          ],
        },
        widget: 'craft-modes',
      },
    ],
  },
];

export const ENGLISH_STANDARD_LEARN: SubjectLearn = {
  subjectId: 'english-standard',
  subjectName: 'English Standard',
  code: 'EST-11/12',
  overview:
    'A from-scratch guide to the NESA English Standard 11–12 Syllabus (2024)—explaining how texts make meaning, how to analyse without fluff, and how to write across imaginative, discursive, persuasive, and reflective forms.',
  modules: ENGLISH_STANDARD_LEARN_MODULES,
};
