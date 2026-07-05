/**
 * COURSES — single source of truth for all 18 course landing pages.
 * Real, owner-editable copy (no lorem). Each entry powers /courses/[slug],
 * the courses index, footer links, the lead-form course picker, and SEO/schema.
 *
 * Pricing is referenced by plan id from /config/pricing.ts so course pages stay
 * in sync when the owner edits prices in one place.
 */

export type CourseFAQ = { q: string; a: string };

export type Course = {
  slug: string;
  name: string;
  shortName: string;
  category:
    | "Quran"
    | "Arabic"
    | "Islamic Studies"
    | "Programs";
  level: "Beginner" | "All levels" | "Beginner–Intermediate" | "Intermediate–Advanced" | "Advanced";
  duration: string;
  /** Plan id from /config/pricing.ts used as the "from" price reference. */
  pricePlanId: "starter" | "standard" | "plus" | "intensive" | "hifz";
  tagline: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Royalty-free placeholder. TODO(owner): replace with licensed imagery. */
  image: string;
  imageAlt: string;
  overview: string[];
  whoFor: string[];
  benefits: string[];
  outcomes: string[];
  faqs: CourseFAQ[];
  related: string[];
  featured?: boolean;
};

export const courses: Course[] = [
  {
    slug: "noorani-qaida",
    name: "Noorani Qaida",
    shortName: "Noorani Qaida",
    category: "Quran",
    level: "Beginner",
    duration: "2–4 months (typical)",
    pricePlanId: "starter",
    tagline: "The proven first step to reading the Quran correctly.",
    seoTitle: "Noorani Qaida Online — Learn Quran Reading From Scratch | Alnahda Academy",
    metaDescription:
      "Learn Noorani Qaida online with certified teachers. The complete beginner foundation for Arabic letters, sounds and Tajweed rules. 3 free trial classes for kids & adults.",
    keywords: [
      "Noorani Qaida online",
      "learn Noorani Qaida",
      "Quran for beginners online",
      "Quran reading for kids",
      "online Quran classes for beginners",
    ],
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An open Quran with a wooden stand in soft natural light",
    overview: [
      "Noorani Qaida is the time-tested foundation for anyone who wants to read the Quran accurately. Through short, structured one-on-one sessions, your teacher takes you from recognising individual Arabic letters to confidently joining them into words — building the muscle memory of correct pronunciation from day one.",
      "Because every class is private, the pace is yours. Children stay engaged with patient, encouraging teachers, while adult beginners and reverts progress quickly without feeling self-conscious. By the end, you are ready to begin reading the Quran itself (Nazra).",
    ],
    whoFor: [
      "Complete beginners of any age",
      "Children starting their Quran journey",
      "Adults and reverts who never learned to read Arabic",
      "Parents who want a structured curriculum for their child",
    ],
    benefits: [
      "Correct letter recognition and articulation points (makharij)",
      "Foundational Tajweed introduced naturally, not memorised in isolation",
      "Confidence to read short words and connected letters",
      "A patient, one-on-one pace with no pressure",
    ],
    outcomes: [
      "Recognise and pronounce all Arabic letters correctly",
      "Apply short and long vowels (harakat & madd)",
      "Read joined letters and simple words fluently",
      "Be ready to start Quran reading (Nazra)",
    ],
    faqs: [
      {
        q: "Is Noorani Qaida suitable for adults, not just kids?",
        a: "Absolutely. Many of our students are adults and reverts. One-on-one classes mean the lesson is built entirely around your level and goals, with no group to keep pace with.",
      },
      {
        q: "How long does it take to complete?",
        a: "Most students finish in 2–4 months with 2–4 classes per week, though this varies with age, prior exposure and class frequency. Your teacher will give you a realistic estimate after the trial.",
      },
      {
        q: "Do you teach Tajweed during Qaida?",
        a: "Yes. Core Tajweed principles such as correct articulation and elongation are introduced gradually as part of Qaida, so good habits form from the very beginning.",
      },
      {
        q: "What does my child need for the class?",
        a: "Just a device with a camera, a stable internet connection and a quiet space. We share digital materials, so no special books are required to begin.",
      },
    ],
    related: ["quran-reading-nazra", "quran-tajweed", "islamic-studies-kids"],
    featured: true,
  },
  {
    slug: "quran-reading-nazra",
    name: "Quran Reading (Nazra)",
    shortName: "Quran Reading (Nazra)",
    category: "Quran",
    level: "Beginner–Intermediate",
    duration: "6–12 months (typical)",
    pricePlanId: "standard",
    tagline: "Read the Quran fluently, word by word, with proper pronunciation.",
    seoTitle: "Quran Reading (Nazra) Online — Read Fluently With Tajweed | Alnahda Academy",
    metaDescription:
      "Online Quran reading (Nazra) classes with certified teachers. Move from letters to fluent, correct recitation of the Quran. One-on-one for kids and adults. 3 free trials.",
    keywords: [
      "Quran reading online",
      "Nazra Quran online",
      "learn Quran online",
      "online Quran classes",
      "Quran lessons online",
    ],
    image:
      "https://images.unsplash.com/photo-1584286595398-a59511e0a953?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Close-up of Quranic Arabic script on a printed page",
    overview: [
      "Nazra is the stage of reading directly from the Quran (mushaf). After Qaida, this course builds genuine fluency: your teacher listens to every line, corrects gently in real time, and helps you develop smooth, rhythmic recitation with correct Tajweed.",
      "Lessons progress at your pace through the Juz and Surahs, with consistent revision so reading becomes effortless. It is the heart of most students' weekly routine and the gateway to memorisation, translation and deeper study.",
    ],
    whoFor: [
      "Students who have completed Noorani Qaida or basic reading",
      "Children and adults wanting fluent, accurate recitation",
      "Anyone preparing to begin Hifz or Tajweed mastery",
    ],
    benefits: [
      "Live correction of pronunciation and rhythm every lesson",
      "Systematic progress through the Quran with revision built in",
      "Stronger confidence reciting in Salah",
      "A foundation for memorisation and translation",
    ],
    outcomes: [
      "Read any page of the Quran with correct Tajweed",
      "Recite common Surahs fluently and confidently",
      "Develop a sustainable daily reading habit",
      "Be ready for Hifz or Tajweed certification",
    ],
    faqs: [
      {
        q: "Do I need to finish Qaida before Nazra?",
        a: "Ideally yes — Qaida builds the letter and Tajweed foundation Nazra relies on. In your free trial, the teacher assesses your level and recommends the right starting point.",
      },
      {
        q: "Will my recitation be corrected in real time?",
        a: "Yes. The one-on-one format means your teacher hears every word and corrects immediately, which is the fastest way to build accurate, beautiful recitation.",
      },
      {
        q: "Can children and adults both take this course?",
        a: "Yes. We match each student with a teacher experienced for their age group, and the curriculum adapts to the learner.",
      },
      {
        q: "How is progress tracked?",
        a: "Teachers keep notes on pace, accuracy and revision, and share regular progress updates so you always know how you're advancing.",
      },
    ],
    related: ["noorani-qaida", "quran-tajweed", "quran-memorization-hifz"],
    featured: true,
  },
  {
    slug: "quran-tajweed",
    name: "Quran Tajweed",
    shortName: "Quran Tajweed",
    category: "Quran",
    level: "All levels",
    duration: "4–10 months (typical)",
    pricePlanId: "standard",
    tagline: "Recite the Quran as it was meant to be recited.",
    seoTitle: "Online Tajweed Classes — Master Quran Recitation Rules | Alnahda Academy",
    metaDescription:
      "Master Tajweed online with certified teachers. Learn the rules of correct Quran recitation — makharij, ghunnah, madd and more — one-on-one. 3 free trial classes.",
    keywords: [
      "Tajweed classes online",
      "learn Quran with Tajweed online",
      "Quran classes with Tajweed",
      "online Tajweed course",
      "Quran recitation rules",
    ],
    image:
      "https://images.unsplash.com/photo-1591456983933-0f9b1b2a47fa?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A hand following lines of Arabic Quranic text",
    overview: [
      "Tajweed is the science of reciting the Quran precisely as it was revealed — honouring the articulation points of each letter and the rules that govern how sounds are joined, nasalised and elongated. This course turns correct reading into beautiful, rule-perfect recitation.",
      "Working one-on-one, your teacher diagnoses exactly which sounds and rules need attention and drills them with you until they become natural. Theory is always paired with applied recitation, so you don't just learn the rules — you live them.",
    ],
    whoFor: [
      "Readers who want to refine their recitation",
      "Students preparing for Hifz or Ijazah",
      "Adults and reverts who want correct pronunciation",
      "Anyone who feels unsure about Tajweed rules",
    ],
    benefits: [
      "Personalised correction of your specific weak points",
      "Clear understanding of makharij, ghunnah, qalqalah, madd and more",
      "More beautiful, confident recitation in and out of Salah",
      "Solid preparation for advanced certification or Ijazah",
    ],
    outcomes: [
      "Apply the major rules of Tajweed accurately while reciting",
      "Correct articulation points for every letter",
      "Self-correct common recitation mistakes",
      "Recite with proper rhythm, pauses and elongation",
    ],
    faqs: [
      {
        q: "Can I learn Tajweed if I already read the Quran?",
        a: "Yes — many students read fluently but want to perfect their rules. The teacher assesses your recitation and focuses precisely on what will improve it most.",
      },
      {
        q: "Is Tajweed taught theoretically or practically?",
        a: "Both. You learn each rule and immediately apply it to live recitation, which is why one-on-one classes are so effective for Tajweed.",
      },
      {
        q: "Do you offer a certification in Tajweed?",
        a: "Yes. See our Advanced Tajweed Certification and Ijazah programs for formally assessed pathways.",
      },
      {
        q: "Are female teachers available for sisters?",
        a: "Yes. We have qualified male and female teachers, and you can request a female teacher for yourself or your daughter.",
      },
    ],
    related: ["quran-reading-nazra", "advanced-tajweed-certification", "ijazah-program"],
    featured: true,
  },
  {
    slug: "quran-memorization-hifz",
    name: "Quran Memorization (Hifz)",
    shortName: "Hifz (Memorization)",
    category: "Quran",
    level: "Intermediate–Advanced",
    duration: "2–4 years (full Hifz)",
    pricePlanId: "hifz",
    tagline: "A structured, supervised path to memorising the Quran.",
    seoTitle: "Online Hifz Course — Memorize the Quran With a Personal Teacher | Alnahda Academy",
    metaDescription:
      "Memorize the Quran online with a dedicated Hifz teacher. Structured daily memorisation, revision (sabqi & manzil) and accountability. For kids and adults. 3 free trials.",
    keywords: [
      "Hifz course online",
      "Quran memorization online",
      "online Hifz classes",
      "memorize Quran online",
      "how to memorize one juz a month",
    ],
    image:
      "https://images.unsplash.com/photo-1606166187734-a4cb74079037?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A young student reciting from memory beside an open Quran",
    overview: [
      "Hifz — memorising the entire Quran — is among the most honoured pursuits in Islam, and it thrives on consistency, technique and accountability. Our program pairs you with a dedicated Hifz teacher who manages your daily new memorisation (sabaq), recent revision (sabqi) and long-term revision (manzil).",
      "Sessions are longer (45–60 minutes) and run five days a week to build and hold momentum. Whether your goal is a few Surahs, one Juz, or the complete Quran, the plan is tailored to your memory, age and schedule — with realistic milestones and steady encouragement.",
    ],
    whoFor: [
      "Children and adults committed to memorisation",
      "Students who can recite fluently with Tajweed",
      "Working professionals wanting a structured part-time Hifz",
      "Families wanting a serious, supervised program",
    ],
    benefits: [
      "A dedicated teacher and a revision system that prevents forgetting",
      "Proven memorisation techniques tailored to you",
      "Daily accountability that keeps momentum",
      "Flexible scheduling across time zones",
    ],
    outcomes: [
      "Memorise new portions with strong retention",
      "Maintain previous memorisation through structured revision",
      "Build the discipline of a lifelong Hafiz",
      "Recite memorised portions with correct Tajweed",
    ],
    faqs: [
      {
        q: "How long does it take to memorise the whole Quran?",
        a: "It varies widely — a focused student may complete Hifz in 2–4 years, while a few Surahs or a single Juz take far less. Your teacher sets realistic milestones after assessing you.",
      },
      {
        q: "What is the best age to start Hifz?",
        a: "Many start between ages 7 and 12 when memory is especially strong, but adults memorise successfully too. The key is consistency and good technique, both of which we build with you.",
      },
      {
        q: "How do you stop students forgetting what they memorise?",
        a: "Revision is the core of our method. Every session balances new memorisation with structured sabqi and manzil revision so earlier portions stay firm.",
      },
      {
        q: "Should my child have Tajweed before starting Hifz?",
        a: "Fluent reading with sound Tajweed makes Hifz far smoother. If needed, we strengthen recitation first so memorisation is accurate from the start.",
      },
    ],
    related: ["quran-reading-nazra", "quran-tajweed", "ijazah-program"],
    featured: true,
  },
  {
    slug: "quran-translation",
    name: "Quran Translation",
    shortName: "Quran Translation",
    category: "Quran",
    level: "Beginner–Intermediate",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Understand the meaning of what you recite.",
    seoTitle: "Quran Translation Course Online — Understand the Quran | Alnahda Academy",
    metaDescription:
      "Online Quran translation course with certified teachers. Understand the word-by-word and verse meaning of the Quran in clear English. One-on-one. 3 free trial classes.",
    keywords: [
      "Quran translation course online",
      "understand the Quran online",
      "word by word Quran translation",
      "Quran meaning course",
    ],
    image:
      "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An open Quran with translation notes nearby",
    overview: [
      "Reciting the Quran is a great act of worship — and understanding it transforms that connection. This course teaches you the meaning of the verses you read, moving from key vocabulary to word-by-word and then verse-level understanding, all in clear, accessible English.",
      "Your teacher selects a pathway that fits your goals, whether you want to understand the Surahs you recite in Salah, build Quranic vocabulary, or work systematically through the text. Understanding deepens both your prayer and your daily life.",
    ],
    whoFor: [
      "Students who read the Quran but want to understand it",
      "Adults seeking a deeper connection in Salah",
      "Reverts wanting meaning alongside recitation",
      "Anyone building Quranic vocabulary",
    ],
    benefits: [
      "Understand the meaning of frequently recited Surahs",
      "Build a working Quranic Arabic vocabulary",
      "A more focused, meaningful Salah",
      "A bridge toward Tafseer and deeper study",
    ],
    outcomes: [
      "Translate common Quranic words and phrases",
      "Understand the meaning of selected Surahs",
      "Recognise recurring vocabulary across the Quran",
      "Be ready to begin Tafseer study",
    ],
    faqs: [
      {
        q: "Do I need to know Arabic grammar first?",
        a: "No. We start with high-frequency vocabulary and meaning, introducing grammar gently only as it helps understanding. A Quranic Arabic track is available if you want depth.",
      },
      {
        q: "Which translation approach do you use?",
        a: "Teachers explain meaning clearly in English and draw on respected classical interpretations, keeping explanations faithful and accessible.",
      },
      {
        q: "Can this help my Salah?",
        a: "Very much so. Understanding the Surahs and supplications you recite makes prayer more focused and meaningful — a goal many of our students share.",
      },
      {
        q: "Is this different from Tafseer?",
        a: "Yes. Translation focuses on meaning and vocabulary; Tafseer goes deeper into context, reasons for revelation and scholarly explanation. Many students do translation first.",
      },
    ],
    related: ["tafseer", "arabic-language", "quran-reading-nazra"],
  },
  {
    slug: "tafseer",
    name: "Tafseer",
    shortName: "Tafseer",
    category: "Quran",
    level: "Intermediate–Advanced",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Explore the deeper meanings and context of the Quran.",
    seoTitle: "Tafseer Course Online — Deep Quran Explanation | Alnahda Academy",
    metaDescription:
      "Study Tafseer online with qualified teachers. Understand the context, lessons and scholarly explanation of the Quran, Surah by Surah. One-on-one classes. 3 free trials.",
    keywords: [
      "Tafseer course online",
      "online Tafseer classes",
      "understand the Quran through Tafseer",
      "Quran explanation course",
    ],
    image:
      "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Islamic books and an open Quran on a desk",
    overview: [
      "Tafseer is the scholarly explanation of the Quran — the contexts of revelation, the linguistic subtleties, and the lessons each passage holds for our lives. This course opens that world to you in a structured, guided way, drawing on respected classical and contemporary scholarship.",
      "Your teacher guides you through Surahs and themes, connecting verses to their meanings and to practical application. It is ideal for students who already understand basic translation and want to truly live with the Book of Allah.",
    ],
    whoFor: [
      "Students who understand basic Quran translation",
      "Adults seeking deeper, applied understanding",
      "Anyone wanting context and lessons behind the verses",
    ],
    benefits: [
      "Understand the context and reasons behind revelations",
      "Connect Quranic guidance to daily life",
      "Learn from respected scholarly interpretations",
      "Deepen both knowledge and faith",
    ],
    outcomes: [
      "Explain the themes and lessons of studied Surahs",
      "Understand context (asbab al-nuzul) where relevant",
      "Apply Quranic guidance practically",
      "Read the Quran with greater depth and reflection",
    ],
    faqs: [
      {
        q: "Do I need Arabic to study Tafseer with you?",
        a: "Not necessarily. Teachers can explain in English while incorporating the Arabic text. Knowing some Quranic Arabic enriches the experience, and we can combine the two.",
      },
      {
        q: "Which Tafseer sources do you use?",
        a: "Teachers draw on well-known, reliable classical works and respected contemporary scholarship, presenting mainstream understanding faithfully.",
      },
      {
        q: "Can we focus on specific Surahs?",
        a: "Yes. Because classes are one-on-one, you can study the Surahs most relevant to you, or work through the Quran systematically.",
      },
      {
        q: "Is this suitable for women's study circles at home?",
        a: "Yes. Sisters can request a female teacher and a schedule that fits family life, studying privately at their own pace.",
      },
    ],
    related: ["quran-translation", "arabic-language", "hadith-studies"],
  },
  {
    slug: "arabic-language",
    name: "Arabic Language",
    shortName: "Arabic Language",
    category: "Arabic",
    level: "All levels",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Learn the language of the Quran, from alphabet to fluency.",
    seoTitle: "Learn Arabic Online — Classical & Quranic Arabic Classes | Alnahda Academy",
    metaDescription:
      "Learn Arabic online with certified teachers. Classical, Quranic and Modern Standard Arabic — reading, grammar and vocabulary, one-on-one for all levels. 3 free trials.",
    keywords: [
      "learn Arabic online",
      "online Arabic classes",
      "Quranic Arabic course",
      "Modern Standard Arabic online",
      "Arabic grammar online",
    ],
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Arabic calligraphy practice on paper",
    overview: [
      "Arabic unlocks the Quran, the Sunnah and a vast tradition of Islamic scholarship in their original language. This course meets you at your level and builds reading, grammar (nahw & sarf) and vocabulary in a structured, achievable way.",
      "Whether your aim is to understand the Quran directly, read classical texts, or communicate in Modern Standard Arabic, your teacher designs a personalised pathway and keeps every lesson practical and engaging.",
    ],
    whoFor: [
      "Beginners starting from the Arabic alphabet",
      "Students wanting to understand the Quran in Arabic",
      "Learners aiming for Modern Standard Arabic fluency",
      "Anyone preparing for advanced Islamic studies",
    ],
    benefits: [
      "Structured progress through grammar and vocabulary",
      "Read and understand Arabic texts with growing confidence",
      "A direct path to understanding the Quran and Sunnah",
      "Personalised pace and focus",
    ],
    outcomes: [
      "Read and write Arabic confidently",
      "Understand core grammar (nahw and sarf)",
      "Build a strong, useful vocabulary",
      "Comprehend classical or modern texts at your level",
    ],
    faqs: [
      {
        q: "Do you teach Quranic Arabic or conversational Arabic?",
        a: "Both pathways are available. We offer classical/Quranic Arabic for understanding sacred texts and Modern Standard Arabic for reading and communication — tell us your goal in the trial.",
      },
      {
        q: "I'm a complete beginner — is that okay?",
        a: "Yes. Many students begin from the alphabet. The one-on-one format means we start exactly where you are and move at your pace.",
      },
      {
        q: "How long until I can understand the Quran?",
        a: "Foundational understanding of common Quranic vocabulary can come within months; deeper grammatical mastery takes longer. Your teacher will set realistic milestones.",
      },
      {
        q: "Can children learn Arabic with you?",
        a: "Yes. We have teachers experienced with young learners who keep lessons engaging and age-appropriate.",
      },
    ],
    related: ["spoken-arabic", "quran-translation", "tafseer"],
    featured: true,
  },
  {
    slug: "spoken-arabic",
    name: "Spoken Arabic",
    shortName: "Spoken Arabic",
    category: "Arabic",
    level: "Beginner–Intermediate",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Speak Arabic with confidence in everyday conversations.",
    seoTitle: "Spoken Arabic Online — Conversational Arabic Classes | Alnahda Academy",
    metaDescription:
      "Learn spoken Arabic online with native-level teachers. Practical conversation, everyday vocabulary and confidence, one-on-one. Great for travel, work and family. 3 free trials.",
    keywords: [
      "spoken Arabic online",
      "conversational Arabic classes",
      "learn to speak Arabic",
      "Arabic conversation course online",
    ],
    image:
      "https://images.unsplash.com/photo-1543109740-4bdb38fda756?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Two people in conversation over coffee",
    overview: [
      "If your goal is to actually speak and understand Arabic in real life, this conversation-focused course is for you. Lessons prioritise listening, speaking and practical vocabulary so you gain confidence quickly — whether for travel, work, family or living in the Arab world.",
      "Your teacher creates a relaxed, immersive environment with plenty of speaking practice, gentle correction and useful everyday phrases. The one-on-one setting removes the fear of speaking and accelerates real progress.",
    ],
    whoFor: [
      "Learners who want practical conversation skills",
      "Professionals relocating to or working with the Arab world",
      "Families wanting to use Arabic at home",
      "Travellers and students of culture",
    ],
    benefits: [
      "Confidence to hold everyday conversations",
      "Practical, high-frequency vocabulary and phrases",
      "Lots of speaking time with instant correction",
      "Improved listening comprehension",
    ],
    outcomes: [
      "Handle common daily conversations in Arabic",
      "Understand and use practical vocabulary",
      "Improve pronunciation and listening",
      "Build the confidence to keep speaking",
    ],
    faqs: [
      {
        q: "Which dialect do you teach?",
        a: "Tell us your target — many learners choose Modern Standard Arabic for broad understanding, while others prefer a regional dialect. We match you with a suitable teacher.",
      },
      {
        q: "Will I actually get to speak in class?",
        a: "Yes — speaking is the focus. The one-on-one format gives you maximum talking time and immediate, supportive correction.",
      },
      {
        q: "Is this good for absolute beginners?",
        a: "Yes. We start with essential phrases and build up. If you also want reading and grammar, our Arabic Language course complements this well.",
      },
      {
        q: "Can my whole family learn together?",
        a: "We teach one-on-one, but families often enrol several members and benefit from our family discount. Ask us about a plan that fits everyone.",
      },
    ],
    related: ["arabic-language", "quran-translation", "family-quran-program"],
  },
  {
    slug: "islamic-studies-kids",
    name: "Islamic Studies for Kids",
    shortName: "Islamic Studies (Kids)",
    category: "Islamic Studies",
    level: "Beginner",
    duration: "Ongoing (age based)",
    pricePlanId: "starter",
    tagline: "Help your child love and live their faith.",
    seoTitle: "Islamic Studies for Kids Online — Fun, Caring Classes | Alnahda Academy",
    metaDescription:
      "Online Islamic studies for kids with caring, certified teachers. Aqeedah, Seerah, manners, duas and more — engaging, age-appropriate and one-on-one. 3 free trial classes.",
    keywords: [
      "Islamic studies online for kids",
      "Islamic studies for children",
      "online Islamic classes for kids",
      "teach kids Islam online",
    ],
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A child reading a book at a tidy desk",
    overview: [
      "Children learn faith best through warmth, stories and good example. This course introduces the essentials of Islam — belief (aqeedah), the life of the Prophet ﷺ (Seerah), beautiful manners (akhlaq), key duas and the basics of worship — in a way that is engaging and age-appropriate.",
      "Caring teachers build a trusting relationship with your child, nurturing love for Allah and His Messenger ﷺ alongside practical knowledge. Lessons are interactive, encouraging and tailored to your child's age and personality.",
    ],
    whoFor: [
      "Children aged 4–14",
      "Parents wanting a structured Islamic foundation",
      "Families in non-Muslim-majority countries",
      "Kids who learn best one-on-one",
    ],
    benefits: [
      "Age-appropriate, engaging lessons",
      "Strong foundation in belief, worship and manners",
      "Love for the Prophet ﷺ through Seerah stories",
      "Caring teachers and regular progress updates",
    ],
    outcomes: [
      "Understand the basics of Islamic belief",
      "Know key duas and the essentials of Salah",
      "Learn manners and character from the Sunnah",
      "Grow in love and confidence in their faith",
    ],
    faqs: [
      {
        q: "What ages is this for?",
        a: "We teach children from around age 4 up to early teens, matching content and teaching style to your child's age and stage.",
      },
      {
        q: "How do you keep young children engaged online?",
        a: "Our teachers use stories, interaction and encouragement, and the one-on-one format keeps attention far better than a group setting.",
      },
      {
        q: "Can my child also learn Quran in the same plan?",
        a: "Yes. Many families combine Islamic studies with Quran reading or Qaida. We'll help you build a weekly schedule that fits.",
      },
      {
        q: "Are female teachers available for my daughter?",
        a: "Yes. You can request a female teacher, and we'll match your daughter with someone experienced and caring.",
      },
    ],
    related: ["salah-and-dua", "seerah", "noorani-qaida"],
    featured: true,
  },
  {
    slug: "islamic-studies-adults",
    name: "Islamic Studies for Adults",
    shortName: "Islamic Studies (Adults)",
    category: "Islamic Studies",
    level: "All levels",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Build a confident, practical understanding of your deen.",
    seoTitle: "Islamic Studies for Adults Online — Learn Your Deen | Alnahda Academy",
    metaDescription:
      "Online Islamic studies for adults with qualified teachers. Aqeedah, fiqh of worship, Seerah and practical guidance for daily life, one-on-one. 3 free trial classes.",
    keywords: [
      "Islamic studies online",
      "Islamic studies for adults",
      "learn Islam online",
      "online Islamic classes for adults",
    ],
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An adult studying with books and a notebook",
    overview: [
      "Whether you grew up Muslim or are deepening your practice, this course gives you a clear, practical understanding of Islam. Study the essentials of belief, the fiqh of worship, the Prophetic biography and how to apply Islamic guidance in modern life — all guided by a knowledgeable teacher.",
      "Lessons are tailored to your background and questions, in a respectful, judgment-free space. The one-on-one format lets you ask freely and learn at a pace and depth that suits your life.",
    ],
    whoFor: [
      "Adults wanting a structured understanding of Islam",
      "Busy professionals seeking flexible learning",
      "Those returning to practice after a gap",
      "Anyone with questions they want answered properly",
    ],
    benefits: [
      "Clear grounding in belief and worship",
      "Practical fiqh for everyday situations",
      "A safe space to ask any question",
      "Flexible scheduling around work and family",
    ],
    outcomes: [
      "Understand core beliefs of Islam confidently",
      "Know the fiqh of purification, Salah, fasting and more",
      "Apply Islamic ethics in daily decisions",
      "Build a personalised plan for continued learning",
    ],
    faqs: [
      {
        q: "I have very basic knowledge — is that okay?",
        a: "Completely. We meet you where you are and build a foundation step by step, with no assumptions and no judgment.",
      },
      {
        q: "Can I ask about real-life situations?",
        a: "Yes. The one-on-one format is ideal for practical questions about worship, family and daily life, answered with reliable scholarship.",
      },
      {
        q: "How much time should I commit?",
        a: "Even two sessions a week create steady progress. We'll design a schedule realistic for your work and family commitments.",
      },
      {
        q: "Do you follow a particular school of thought?",
        a: "Teachers present mainstream, well-evidenced understanding and can accommodate your background respectfully. Tell us your preference.",
      },
    ],
    related: ["salah-and-dua", "hadith-studies", "tafseer"],
  },
  {
    slug: "salah-and-dua",
    name: "Salah & Dua",
    shortName: "Salah & Dua",
    category: "Islamic Studies",
    level: "Beginner",
    duration: "1–3 months (typical)",
    pricePlanId: "starter",
    tagline: "Pray with confidence and connect through supplication.",
    seoTitle: "Learn Salah & Dua Online — Step-by-Step Prayer Classes | Alnahda Academy",
    metaDescription:
      "Learn how to pray Salah online, step by step, with certified teachers. Wudu, prayer positions, recitations and essential duas — for kids, adults and reverts. 3 free trials.",
    keywords: [
      "Salah and Dua course",
      "learn how to pray online",
      "learn Salah online",
      "teach kids Salah",
      "essential duas course",
    ],
    image:
      "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A prayer mat laid out in a calm, sunlit room",
    overview: [
      "Salah is the pillar that anchors a Muslim's day. This focused course teaches you to pray correctly and confidently — from wudu (ablution) and the prayer positions to the recitations and their meanings — along with the essential daily duas every Muslim should know.",
      "It is ideal for children learning to pray, reverts establishing prayer for the first time, and anyone wanting to correct and strengthen their Salah. Your teacher guides you patiently, step by step, until prayer feels natural and meaningful.",
    ],
    whoFor: [
      "Children learning to pray",
      "Reverts establishing Salah for the first time",
      "Adults wanting to correct their prayer",
      "Anyone learning essential daily duas",
    ],
    benefits: [
      "Step-by-step, judgment-free instruction",
      "Correct wudu, positions and recitations",
      "Understand the meaning of what you say in prayer",
      "Memorise the essential daily duas",
    ],
    outcomes: [
      "Perform wudu and Salah correctly and confidently",
      "Recite the required portions accurately",
      "Understand the meaning of key prayer recitations",
      "Know and use essential daily supplications",
    ],
    faqs: [
      {
        q: "I'm a revert and have never prayed — where do we start?",
        a: "We start from the very beginning: purification, the prayer step by step, and what to recite, all at a comfortable, supportive pace.",
      },
      {
        q: "Can you teach my young child to pray?",
        a: "Yes. We make it simple and encouraging, helping children learn the movements, recitations and duas in an age-appropriate way.",
      },
      {
        q: "Will I understand what I'm reciting?",
        a: "Yes. We pair correct recitation with clear meaning so your prayer is both accurate and heartfelt.",
      },
      {
        q: "How long does it take to learn to pray?",
        a: "Many students learn the essentials within a few weeks of regular classes, then refine recitation and add duas over time.",
      },
    ],
    related: ["noorani-qaida", "revert-muslim-course", "islamic-studies-kids"],
  },
  {
    slug: "hadith-studies",
    name: "Hadith Studies",
    shortName: "Hadith Studies",
    category: "Islamic Studies",
    level: "Intermediate–Advanced",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Learn the words and guidance of the Prophet ﷺ.",
    seoTitle: "Hadith Course Online — Study the Sunnah of the Prophet ﷺ | Alnahda Academy",
    metaDescription:
      "Study Hadith online with qualified teachers. Learn authentic narrations, their meanings and how to live the Sunnah — from collections like the 40 Hadith of An-Nawawi. 3 free trials.",
    keywords: [
      "Hadith course online",
      "online Hadith classes",
      "study Sunnah online",
      "40 Hadith Nawawi course",
    ],
    image:
      "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Classical Islamic books on a shelf",
    overview: [
      "The Hadith preserve the words, actions and guidance of the Prophet Muhammad ﷺ — the living example of how to apply the Quran. This course introduces authentic narrations and their meanings, often beginning with accessible collections such as the Forty Hadith of Imam An-Nawawi.",
      "Your teacher explains each narration's meaning, context and practical lessons, and can introduce the basics of Hadith sciences (how authenticity is established) for keen students. The result is guidance you can live by, rooted in reliable scholarship.",
    ],
    whoFor: [
      "Students with a basic Islamic foundation",
      "Adults wanting to learn the Sunnah systematically",
      "Those interested in Hadith sciences",
      "Anyone seeking practical Prophetic guidance",
    ],
    benefits: [
      "Learn authentic, well-known narrations and their meanings",
      "Understand context and practical application",
      "An introduction to how Hadith authenticity is assessed",
      "Guidance you can apply in daily life",
    ],
    outcomes: [
      "Understand and explain key narrations",
      "Apply Prophetic guidance practically",
      "Grasp the basics of Hadith terminology",
      "Build a foundation for further study",
    ],
    faqs: [
      {
        q: "Do I need Arabic for this course?",
        a: "No. Teachers explain in English while referencing the Arabic text. Knowing some Arabic enriches the study but isn't required to begin.",
      },
      {
        q: "Which collections do you study?",
        a: "Many students start with the Forty Hadith of An-Nawawi or Riyad as-Salihin, then progress. Because classes are one-on-one, we tailor the selection to you.",
      },
      {
        q: "Will you teach how Hadith are authenticated?",
        a: "Yes, at an introductory level for interested students — covering the basics of chains, classifications and reliability.",
      },
      {
        q: "Is this suitable alongside Quran study?",
        a: "Very much. Hadith study complements Quran and Tafseer beautifully, and we can combine them in your weekly plan.",
      },
    ],
    related: ["seerah", "islamic-studies-adults", "tafseer"],
  },
  {
    slug: "seerah",
    name: "Seerah",
    shortName: "Seerah",
    category: "Islamic Studies",
    level: "All levels",
    duration: "Ongoing (level based)",
    pricePlanId: "standard",
    tagline: "Walk through the life of the Prophet Muhammad ﷺ.",
    seoTitle: "Seerah Course Online — The Life of the Prophet ﷺ | Alnahda Academy",
    metaDescription:
      "Study the Seerah online with qualified teachers. Journey through the life of the Prophet Muhammad ﷺ — his character, struggles and lessons for today. For all ages. 3 free trials.",
    keywords: [
      "Seerah course online",
      "online Seerah classes",
      "life of Prophet Muhammad course",
      "Seerah for kids online",
    ],
    image:
      "https://images.unsplash.com/photo-1564769610726-59cee3c9d2c3?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A desert landscape at golden hour",
    overview: [
      "The Seerah — the biography of the Prophet Muhammad ﷺ — is the most beautiful human story and a practical guide for life. This course journeys from his blessed birth through revelation, the years in Makkah and Madinah, and his timeless example of mercy, patience and leadership.",
      "Your teacher brings the events to life and draws out their lessons for our times, adapting depth and style for children or adults. Studying the Seerah deepens love for the Prophet ﷺ and shows us how to follow him.",
    ],
    whoFor: [
      "Children and adults of all levels",
      "Families wanting to learn together",
      "New Muslims building a foundation",
      "Anyone seeking to love and follow the Prophet ﷺ",
    ],
    benefits: [
      "A clear, engaging journey through the Prophet's life",
      "Lessons in character, patience and leadership",
      "Deeper love and connection to the Prophet ﷺ",
      "Content adapted for the learner's age",
    ],
    outcomes: [
      "Know the major events of the Seerah in order",
      "Draw practical lessons from the Prophet's example",
      "Understand the context of early Islam",
      "Grow in love for the Prophet ﷺ",
    ],
    faqs: [
      {
        q: "Is the Seerah suitable for children?",
        a: "Yes — it's one of the best ways to teach children Islam. Teachers tell the story engagingly and highlight age-appropriate lessons.",
      },
      {
        q: "How long is the course?",
        a: "It's flexible. A focused overview can take a few months; a detailed study runs longer. You set the depth and pace.",
      },
      {
        q: "Can the whole family study Seerah together?",
        a: "Many families do. While each class is one-on-one, we can coordinate schedules and you benefit from our family discount.",
      },
      {
        q: "What sources do you use?",
        a: "Teachers rely on well-known, authentic Seerah works and reliable scholarship, presented clearly and faithfully.",
      },
    ],
    related: ["hadith-studies", "islamic-studies-kids", "islamic-studies-adults"],
  },
  {
    slug: "revert-muslim-course",
    name: "Revert Muslim Course",
    shortName: "Revert Muslim Course",
    category: "Programs",
    level: "Beginner",
    duration: "Tailored program",
    pricePlanId: "standard",
    tagline: "A warm, step-by-step start to your journey in Islam.",
    seoTitle: "Revert Muslim Course Online — New Muslim Classes | Alnahda Academy",
    metaDescription:
      "A supportive online course for new Muslims (reverts). Learn the basics of belief, how to pray, read the Quran and live as a Muslim — one-on-one, judgment-free. 3 free trials.",
    keywords: [
      "revert Muslim Quran classes",
      "new Muslim course online",
      "Islam for beginners online",
      "convert to Islam classes",
      "a new Muslim's first 30 days",
    ],
    image:
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A peaceful sunrise over open landscape, symbolising a new beginning",
    overview: [
      "Welcome to Islam — and welcome to a course built entirely around you. Designed for reverts and new Muslims, this program gently guides you through the essentials: the meaning of the testimony of faith, how to perform wudu and pray, beginning to read the Quran, and living Islam with confidence.",
      "There are no silly questions and no judgment — just a patient, caring teacher who answers honestly and moves at your pace. Many reverts feel overwhelmed at first; this course turns that into clarity, one supportive step at a time.",
    ],
    whoFor: [
      "New Muslims and reverts",
      "Those exploring Islam seriously",
      "Anyone wanting a judgment-free, private start",
      "People who feel overwhelmed and want a clear path",
    ],
    benefits: [
      "A complete, gentle foundation in one place",
      "Learn to pray and read the Quran from scratch",
      "A safe space to ask anything",
      "A caring teacher who supports your journey",
    ],
    outcomes: [
      "Understand the core beliefs and pillars of Islam",
      "Perform wudu and Salah confidently",
      "Begin reading the Quran",
      "Feel grounded and confident as a practising Muslim",
    ],
    faqs: [
      {
        q: "I just became Muslim — where do I even start?",
        a: "Right here. We begin with the absolute essentials — belief, prayer and reading — and build gradually, so nothing feels overwhelming.",
      },
      {
        q: "Can I ask questions that might seem basic?",
        a: "Always. This is a private, judgment-free space designed precisely so you can ask anything and get clear, kind answers.",
      },
      {
        q: "Can I request a male or female teacher?",
        a: "Yes. Tell us your preference and we'll match you with a teacher you feel comfortable learning from.",
      },
      {
        q: "Will I learn to pray and read Quran in this course?",
        a: "Yes — both are core parts of the program, taught step by step alongside the basics of belief and practice.",
      },
    ],
    related: ["salah-and-dua", "noorani-qaida", "islamic-studies-adults"],
    featured: true,
  },
  {
    slug: "ramadan-special",
    name: "Ramadan Special",
    shortName: "Ramadan Special",
    category: "Programs",
    level: "All levels",
    duration: "Seasonal (Ramadan)",
    pricePlanId: "plus",
    tagline: "Make the most of the most blessed month.",
    seoTitle: "Ramadan Quran Course Online — Intensive Ramadan Classes | Alnahda Academy",
    metaDescription:
      "Special online Ramadan Quran course. Intensive recitation, Tajweed, memorisation and reflection to maximise the blessed month — for the whole family. Limited seasonal places.",
    keywords: [
      "Ramadan Quran course",
      "Ramadan special classes online",
      "intensive Quran Ramadan",
      "Ramadan Islamic course online",
    ],
    image:
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A lantern glowing softly at dusk, evoking Ramadan",
    overview: [
      "Ramadan is the month of the Quran — and this seasonal program helps you and your family make the most of every blessed day. Choose an intensive focus on recitation and Tajweed, a memorisation push, or a reflective study of selected Surahs and the etiquette of the month.",
      "With flexible timing around Suhoor, Iftar and Taraweeh, and a teacher dedicated to your goals, you finish Ramadan having grown closer to the Quran. Places are limited each season, so early booking is recommended.",
    ],
    whoFor: [
      "Anyone wanting a focused Ramadan with the Quran",
      "Families learning together in the blessed month",
      "Students aiming to improve recitation before Taraweeh",
      "Those seeking reflection and extra worship",
    ],
    benefits: [
      "Flexible scheduling around fasting and Taraweeh",
      "Intensive progress in a short, blessed window",
      "Options for recitation, memorisation or reflection",
      "A meaningful, structured Ramadan routine",
    ],
    outcomes: [
      "Noticeably improve recitation or memorisation",
      "Understand selected Surahs more deeply",
      "Build consistent worship habits for the month",
      "Carry momentum beyond Ramadan",
    ],
    faqs: [
      {
        q: "When can I book the Ramadan program?",
        a: "Enrolment opens before Ramadan each year and places are limited. Register your interest early and we'll reserve a suitable slot for you.",
      },
      {
        q: "Can the classes fit around fasting and Taraweeh?",
        a: "Yes. We schedule flexibly around Suhoor, work, Iftar and Taraweeh across time zones, so your classes fit your day.",
      },
      {
        q: "Is it suitable for the whole family?",
        a: "Yes. Families often enrol together and benefit from our family discount, with each member taught one-on-one at their level.",
      },
      {
        q: "What can I realistically achieve in one Ramadan?",
        a: "With focused daily classes, students commonly see real gains in fluency, Tajweed or memorisation. Your teacher sets goals suited to the time available.",
      },
    ],
    related: ["quran-reading-nazra", "quran-tajweed", "family-quran-program"],
  },
  {
    slug: "ijazah-program",
    name: "Ijazah Program",
    shortName: "Ijazah Program",
    category: "Programs",
    level: "Advanced",
    duration: "12–36 months (varies)",
    pricePlanId: "intensive",
    tagline: "Earn a certified, connected chain of Quranic transmission.",
    seoTitle: "Online Ijazah Program — Certified Quran Recitation Chain | Alnahda Academy",
    metaDescription:
      "Earn your Ijazah online in recitation or memorisation with qualified, certified teachers holding connected chains (sanad). Rigorous, authentic and personalised. 3 free trials.",
    keywords: [
      "Ijazah online",
      "online Ijazah program",
      "Quran Ijazah certificate",
      "Ijazah in recitation",
      "sanad Quran online",
    ],
    image:
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An elegant certificate with calligraphy on a desk",
    overview: [
      "An Ijazah is a formal certification authorising you to transmit the Quran, granted by a qualified teacher whose own chain of transmission (sanad) connects back, teacher to teacher, to the Prophet Muhammad ﷺ. It is the gold standard of Quranic study.",
      "This rigorous program is for advanced students with excellent Tajweed who wish to be certified in recitation (and optionally memorisation). Your certified teacher refines your recitation to the required standard and guides you through formal assessment, in shaa Allah.",
    ],
    whoFor: [
      "Advanced reciters with strong Tajweed",
      "Huffaz seeking certification",
      "Aspiring Quran teachers",
      "Serious students wanting a connected sanad",
    ],
    benefits: [
      "Learn from teachers with authentic, connected chains",
      "Rigorous refinement of your recitation",
      "A recognised certification to teach and transmit",
      "Personalised, one-on-one mentoring",
    ],
    outcomes: [
      "Recite to the precise standard required for Ijazah",
      "Master the rules of your chosen recitation (e.g. Hafs)",
      "Complete formal assessment with your teacher",
      "Receive a certified Ijazah with sanad, in shaa Allah",
    ],
    faqs: [
      {
        q: "What level do I need to start an Ijazah?",
        a: "You should already recite fluently with strong Tajweed (and be a Hafiz for an Ijazah in memorisation). Your teacher assesses your readiness in the trial.",
      },
      {
        q: "How long does an Ijazah take?",
        a: "It depends on your starting level and consistency — commonly one to three years. The focus is reaching the required standard, not rushing.",
      },
      {
        q: "Are your teachers actually certified with a sanad?",
        a: "Yes. Ijazah is granted only by teachers who themselves hold a connected, authentic chain of transmission. TODO(owner): publish teacher credentials/sanad details.",
      },
      {
        q: "Which recitations (qira'at) do you offer?",
        a: "Hafs 'an 'Asim is most common and widely available; other qira'at may be offered subject to teacher availability. Ask us about your goal.",
      },
    ],
    related: ["advanced-tajweed-certification", "quran-memorization-hifz", "quran-tajweed"],
  },
  {
    slug: "advanced-tajweed-certification",
    name: "Advanced Tajweed Certification",
    shortName: "Advanced Tajweed",
    category: "Programs",
    level: "Advanced",
    duration: "6–12 months (varies)",
    pricePlanId: "plus",
    tagline: "Perfect your recitation and earn formal recognition.",
    seoTitle: "Advanced Tajweed Certification Online — Master Recitation | Alnahda Academy",
    metaDescription:
      "Advanced Tajweed certification online. Perfect the finer rules of recitation and earn formal recognition with certified teachers. Ideal for aspiring Quran teachers. 3 free trials.",
    keywords: [
      "advanced Tajweed certification",
      "Tajweed certificate online",
      "master Tajweed online",
      "Quran teacher training Tajweed",
    ],
    image:
      "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An open Quran with detailed Tajweed colour-coding",
    overview: [
      "This certification takes your recitation beyond competent to truly polished. You'll master the finer points of Tajweed — subtle rules of elongation, nasalisation, articulation and pauses — and demonstrate them to a formally assessed standard.",
      "Designed for strong readers and aspiring teachers, the program combines detailed theory with intensive applied recitation and feedback. On completion you receive certification recognising your mastery, and a strong foundation toward an Ijazah.",
    ],
    whoFor: [
      "Strong reciters wanting to perfect Tajweed",
      "Aspiring and current Quran teachers",
      "Students preparing for an Ijazah",
      "Anyone seeking formal recognition of their level",
    ],
    benefits: [
      "Mastery of advanced Tajweed rules",
      "Intensive, personalised feedback",
      "A recognised certificate of competence",
      "Excellent preparation for Ijazah",
    ],
    outcomes: [
      "Apply advanced Tajweed rules flawlessly",
      "Self-diagnose and correct subtle errors",
      "Recite with refined precision and beauty",
      "Earn formal Tajweed certification",
    ],
    faqs: [
      {
        q: "How is this different from the standard Tajweed course?",
        a: "The standard course builds correct recitation; this certification perfects the advanced rules to an assessed standard and recognises mastery formally.",
      },
      {
        q: "Do I need to be a Hafiz?",
        a: "No. You need strong, fluent recitation. Memorisation isn't required for Tajweed certification, though it complements it.",
      },
      {
        q: "Will this help me become a Quran teacher?",
        a: "Yes. Mastery of Tajweed and formal certification are valuable foundations for teaching and for pursuing an Ijazah.",
      },
      {
        q: "What does the certificate represent?",
        a: "It recognises that you have demonstrated advanced Tajweed to your teacher's assessed standard. TODO(owner): finalise certificate wording and issuance.",
      },
    ],
    related: ["quran-tajweed", "ijazah-program", "quran-reading-nazra"],
  },
  {
    slug: "family-quran-program",
    name: "Family Quran Program",
    shortName: "Family Quran Program",
    category: "Programs",
    level: "All levels",
    duration: "Ongoing (flexible)",
    pricePlanId: "standard",
    tagline: "Learn together as a family — with a discount for every member.",
    seoTitle: "Family Quran Classes Online — Learn Together & Save | Alnahda Academy",
    metaDescription:
      "Online family Quran classes for parents and children. Each member learns one-on-one at their level, with a 10% discount per additional family member. 3 free trial classes.",
    keywords: [
      "family Quran classes",
      "family Quran program online",
      "Quran classes for the whole family",
      "online Quran classes for families",
    ],
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A family learning together around a table at home",
    overview: [
      "Learning the Quran as a family builds a home centered on the Book of Allah. In this program, every family member — parents and children alike — gets their own one-on-one classes matched to their level, while you enjoy a 10% discount for each additional member.",
      "We coordinate scheduling so the household's classes fit smoothly into your week, and you can mix courses across the family: Qaida for a young child, Nazra for an older one, Tajweed or translation for parents. One academy, the whole family, growing together.",
    ],
    whoFor: [
      "Families wanting to learn the Quran together",
      "Parents and children at different levels",
      "Households seeking a coordinated weekly schedule",
      "Anyone wanting to maximise value with the family discount",
    ],
    benefits: [
      "10% discount per additional family member",
      "Each member taught one-on-one at their own level",
      "Mix different courses across the family",
      "Coordinated scheduling for the whole household",
    ],
    outcomes: [
      "Every member progresses at their right level",
      "A home culture centered on the Quran",
      "Flexible, coordinated weekly routine",
      "Shared motivation and accountability",
    ],
    faqs: [
      {
        q: "How does the family discount work?",
        a: "After the first enrolled member, each additional family member receives a 10% discount on their plan. The discount is applied to the additional members' fees.",
      },
      {
        q: "Can different family members study different courses?",
        a: "Yes. One child can do Qaida, another Nazra, and parents can study Tajweed or translation — all under one coordinated family plan.",
      },
      {
        q: "Do all classes happen at the same time?",
        a: "Not necessarily. Each member has their own one-on-one slot. We coordinate timings to fit your household's routine.",
      },
      {
        q: "Can we request male and female teachers as needed?",
        a: "Yes. You can request female teachers for sisters and suitable teachers for each child, all within the same family plan.",
      },
    ],
    related: ["noorani-qaida", "quran-reading-nazra", "ramadan-special"],
    featured: true,
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────

export const courseSlugs = courses.map((c) => c.slug);

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getFeaturedCourses(limit = 6): Course[] {
  const featured = courses.filter((c) => c.featured);
  return (featured.length >= limit ? featured : courses).slice(0, limit);
}

/** Display names for the lead-form "Course interested in" picker. */
export const courseOptions: string[] = [
  ...courses.map((c) => c.name),
  "Not sure yet — help me choose",
];

export const courseCategories = [
  "Quran",
  "Arabic",
  "Islamic Studies",
  "Programs",
] as const;
