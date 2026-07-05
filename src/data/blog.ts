/**
 * BLOG — categories + seeded articles with real, owner-editable content.
 * Content is structured as blocks so the article template can render headings,
 * paragraphs and lists with consistent styling (and we avoid an MDX dependency).
 *
 * TODO(owner): extend toward 100 posts using the same {topic}×{audience}×{intent}
 * patterns, and replace placeholder author names + images with your own.
 */

export type ContentBlock =
  | { h2: string }
  | { p: string }
  | { ul: string[] };

export type BlogCategory = {
  slug: string;
  name: string;
  description: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string; // category slug
  excerpt: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  author: string;
  datePublished: string; // ISO date
  readingMinutes: number;
  relatedCourses: string[]; // course slugs — topic-cluster internal links
  content: ContentBlock[];
};

export const blogCategories: BlogCategory[] = [
  { slug: "quran-learning", name: "Quran Learning", description: "Practical guidance for reading and connecting with the Quran online." },
  { slug: "tajweed-recitation", name: "Tajweed & Recitation", description: "Master the rules and beauty of correct Quran recitation." },
  { slug: "hifz-memorization", name: "Hifz & Memorization", description: "Techniques and routines for memorising and retaining the Quran." },
  { slug: "arabic-language", name: "Arabic Language", description: "Tips for learning classical, Quranic and spoken Arabic." },
  { slug: "islamic-studies", name: "Islamic Studies", description: "Understanding the deen — Tafseer, Hadith, Seerah and more." },
  { slug: "parenting-kids", name: "Parenting & Kids", description: "Helping children learn and love the Quran and their faith." },
  { slug: "new-muslims", name: "New Muslims (Reverts)", description: "A supportive starting point for those new to Islam." },
  { slug: "ramadan-worship", name: "Ramadan & Worship", description: "Making the most of Ramadan, Salah and everyday worship." },
];

const author = "The Alnahda Academy Team"; // TODO(owner): use real author names.

export const blogPosts: BlogPost[] = [
  {
    slug: "benefits-of-learning-quran-online",
    title: "The Benefits of Learning Quran Online",
    category: "quran-learning",
    excerpt:
      "Online Quran learning has matured into a powerful, flexible way to study with qualified teachers — here's why so many families now prefer it.",
    seoTitle: "Benefits of Learning Quran Online — Why Families Choose It",
    metaDescription:
      "Discover the real benefits of learning Quran online: certified teachers, one-on-one attention, flexible scheduling and learning from home. A practical guide.",
    keywords: ["benefits of learning Quran online", "online Quran classes", "learn Quran online"],
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An open Quran on a wooden stand",
    author,
    datePublished: "2026-01-12",
    readingMinutes: 6,
    relatedCourses: ["quran-reading-nazra", "noorani-qaida", "quran-tajweed"],
    content: [
      { p: "For generations, learning the Quran meant travelling to a local teacher or madrassa. Today, families across the world are discovering that high-quality Quran education can happen right at home — often with better results. Here's why online Quran learning has become the preferred choice for so many." },
      { h2: "Access to qualified teachers, wherever you are" },
      { p: "Perhaps the biggest advantage is access. Whether you live in a small town in the US, a busy city in the UK, or anywhere without a nearby qualified teacher, online learning connects you with certified instructors — including those with Ijazah and connected chains of transmission — who you'd never otherwise reach." },
      { h2: "True one-on-one attention" },
      { p: "In a crowded class, a child might recite once and wait the rest of the lesson. One-on-one online classes flip that: every minute is spent on your recitation, your mistakes and your progress. This personal feedback loop is the single fastest way to improve." },
      { h2: "Flexibility that fits real life" },
      { ul: ["Schedule classes around school, work and family;", "Choose times that suit your time zone;", "No commuting — saving hours every week;", "Easy to maintain consistency, the key to progress."] },
      { h2: "A comfortable, safe environment" },
      { p: "Many learners — especially adults, reverts and sisters — feel more at ease learning from home. You can request a male or female teacher, learn without self-consciousness, and keep your family's routine intact." },
      { h2: "Getting started" },
      { p: "The best way to judge online learning is to try it. Most reputable academies, including Alnahda Academy, offer free trial classes so you can experience a real lesson before committing. Start with a clear goal — reading fluency, Tajweed, or memorisation — and let your teacher build a plan around it." },
    ],
  },
  {
    slug: "best-age-to-start-hifz",
    title: "What Is the Best Age to Start Hifz?",
    category: "hifz-memorization",
    excerpt:
      "Is there an ideal age to begin memorising the Quran? The honest answer is nuanced — here's what actually matters more than age.",
    seoTitle: "Best Age to Start Hifz — A Practical Guide for Parents",
    metaDescription:
      "Wondering the best age to start Hifz? Learn why ages 7–12 are popular, why adults succeed too, and the factors that matter more than age for memorising the Quran.",
    keywords: ["best age to start Hifz", "when to start Hifz", "Quran memorization age"],
    image: "https://images.unsplash.com/photo-1606166187734-a4cb74079037?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A young student memorising from the Quran",
    author,
    datePublished: "2026-01-18",
    readingMinutes: 5,
    relatedCourses: ["quran-memorization-hifz", "quran-reading-nazra"],
    content: [
      { p: "It's one of the most common questions parents ask: when should my child start memorising the Quran? While there are popular age ranges, the truth is that readiness matters more than a number on a birthday card." },
      { h2: "Why ages 7–12 are popular" },
      { p: "Many teachers favour starting Hifz between ages seven and twelve. At this stage, memory is remarkably absorbent, children have fewer competing responsibilities, and habits formed early tend to last a lifetime. A child who memorises young often retains with less effort." },
      { h2: "But adults memorise successfully too" },
      { p: "Don't let age discourage you. Adults bring discipline, understanding and motivation that children often lack. Many people complete Hifz in their twenties, thirties and beyond. The method simply adapts to the learner." },
      { h2: "What matters more than age" },
      { ul: ["Fluent reading with sound Tajweed before starting;", "Consistency — daily contact beats occasional marathons;", "A structured revision system to prevent forgetting;", "A supportive teacher who keeps motivation high."] },
      { h2: "The real prerequisite: reading fluency" },
      { p: "Before memorisation, a student should read fluently and correctly. Trying to memorise while still struggling to read makes the process slow and error-prone. If reading needs strengthening, invest there first — it pays off enormously during Hifz." },
      { h2: "Start with a conversation" },
      { p: "Rather than fixating on the 'perfect' age, speak with a qualified Hifz teacher who can assess readiness and set realistic milestones. A short trial period reveals far more than any general rule." },
    ],
  },
  {
    slug: "why-tajweed-matters",
    title: "Why Tajweed Matters (And How to Start)",
    category: "tajweed-recitation",
    excerpt:
      "Tajweed isn't decoration — it protects the meaning and beauty of the Quran. Here's why it matters and how to begin improving today.",
    seoTitle: "Why Tajweed Matters — The Importance of Correct Recitation",
    metaDescription:
      "Understand why Tajweed matters: it preserves the Quran's meaning and beauty. Learn the basics and how to start improving your recitation with a teacher.",
    keywords: ["why Tajweed matters", "importance of Tajweed", "learn Tajweed online"],
    image: "https://images.unsplash.com/photo-1591456983933-0f9b1b2a47fa?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A finger tracing lines of Quranic text",
    author,
    datePublished: "2026-01-22",
    readingMinutes: 5,
    relatedCourses: ["quran-tajweed", "advanced-tajweed-certification", "noorani-qaida"],
    content: [
      { p: "Tajweed is the set of rules governing how the Quran is recited — how each letter is pronounced and how sounds are joined, elongated and paused. Far from being optional polish, Tajweed safeguards the very meaning of the words." },
      { h2: "It protects meaning" },
      { p: "In Arabic, a small change in pronunciation can change a word entirely. Reciting a letter from the wrong articulation point, or shortening a vowel that should be long, can alter meaning. Tajweed keeps the recitation faithful to how the Quran was revealed." },
      { h2: "It preserves beauty" },
      { p: "The Quran was meant to be recited beautifully. Tajweed gives recitation its rhythm and flow — the quality that moves hearts and aids memorisation." },
      { h2: "How to start improving" },
      { ul: ["Have a teacher assess your current recitation;", "Focus first on articulation points (makharij);", "Learn one rule at a time and apply it live;", "Recite daily — little and often beats rare long sessions."] },
      { h2: "Why a live teacher is essential" },
      { p: "You cannot fully learn Tajweed from an app or video alone, because so much depends on hearing and correcting subtle sounds in real time. A teacher hears what you can't and corrects it immediately — which is why one-on-one classes are so effective for Tajweed." },
    ],
  },
  {
    slug: "how-to-learn-arabic-fast",
    title: "How to Learn Arabic Fast (Without Burning Out)",
    category: "arabic-language",
    excerpt:
      "Speed in language learning comes from smart habits, not cramming. Here's a realistic approach to learning Arabic efficiently.",
    seoTitle: "How to Learn Arabic Fast — A Realistic, Effective Approach",
    metaDescription:
      "Learn Arabic faster with proven habits: daily practice, high-frequency vocabulary, active speaking and a good teacher. A realistic guide that avoids burnout.",
    keywords: ["how to learn Arabic fast", "learn Arabic online", "Arabic learning tips"],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Arabic letters written in a notebook",
    author,
    datePublished: "2026-01-28",
    readingMinutes: 6,
    relatedCourses: ["arabic-language", "spoken-arabic", "quran-translation"],
    content: [
      { p: "Everyone wants to learn Arabic quickly, but 'fast' rarely means cramming. The learners who progress quickest are those with smart, sustainable habits. Here's how to accelerate without burning out." },
      { h2: "Practise daily, even briefly" },
      { p: "Twenty focused minutes every day beats three hours once a week. Language lives in repetition; consistency builds the neural pathways that make recall automatic." },
      { h2: "Start with high-frequency vocabulary" },
      { p: "A small set of words appears constantly. Learning the most common vocabulary first means you understand more, sooner — especially in Quranic Arabic, where a few hundred words cover a large share of the text." },
      { h2: "Speak from day one" },
      { ul: ["Say new words out loud, don't just read them;", "Practise short phrases with your teacher;", "Don't fear mistakes — they're how you improve;", "Use what you learn immediately."] },
      { h2: "Choose the right track" },
      { p: "Decide your goal early: understanding the Quran, reading classical texts, or everyday conversation. Each points to a slightly different path — Quranic/classical Arabic versus Modern Standard or a dialect. A teacher can tailor the route to your goal and save you months." },
      { h2: "Get feedback" },
      { p: "Self-study has limits. A teacher corrects pronunciation and grammar, keeps you accountable and adapts the pace — the closest thing there is to a shortcut." },
    ],
  },
  {
    slug: "choosing-online-quran-classes-for-kids",
    title: "Choosing Online Quran Classes for Kids",
    category: "parenting-kids",
    excerpt:
      "Not all online classes are equal. Here's what to look for so your child stays engaged, safe and steadily progressing.",
    seoTitle: "Choosing Online Quran Classes for Kids — A Parent's Checklist",
    metaDescription:
      "A practical checklist for choosing online Quran classes for kids: teacher qualifications, one-on-one format, safety, engagement and progress tracking.",
    keywords: ["online Quran classes for kids", "Quran classes for children", "best Quran classes for kids"],
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A child learning at a desk",
    author,
    datePublished: "2026-02-02",
    readingMinutes: 6,
    relatedCourses: ["noorani-qaida", "islamic-studies-kids", "quran-reading-nazra"],
    content: [
      { p: "Choosing the right online Quran class for your child can feel overwhelming. Use this checklist to find a program that keeps your child engaged, safe and genuinely progressing." },
      { h2: "1. Qualified, vetted teachers" },
      { p: "Ask about teachers' qualifications and experience with children specifically. Teaching kids well is a skill of its own — patience and encouragement matter as much as knowledge." },
      { h2: "2. One-on-one format" },
      { p: "Children learn fastest with individual attention. In a private class, the teacher adapts to your child's pace, personality and attention span." },
      { h2: "3. Safety and comfort" },
      { ul: ["Ability to request a male or female teacher;", "Lessons in a shared family space;", "Clear safeguarding expectations;", "A trusted, professional platform."] },
      { h2: "4. Engagement" },
      { p: "Young learners need warmth and variety. Good teachers use stories, encouragement and small wins to keep children motivated rather than drilling joylessly." },
      { h2: "5. Progress tracking" },
      { p: "Look for regular progress updates so you know exactly how your child is doing. Visibility keeps both child and parent motivated." },
      { h2: "Use the free trial" },
      { p: "Finally, take advantage of free trial classes. Watching one lesson tells you more about the teacher–child fit than any brochure ever could." },
    ],
  },
  {
    slug: "online-vs-in-person-quran-learning",
    title: "Online vs In-Person Quran Learning: An Honest Comparison",
    category: "quran-learning",
    excerpt:
      "Both have strengths. Here's a balanced look to help you decide what's right for your family.",
    seoTitle: "Online vs In-Person Quran Learning — Which Is Better?",
    metaDescription:
      "An honest comparison of online vs in-person Quran learning: access, attention, flexibility, cost and discipline. Find the right fit for your family.",
    keywords: ["online vs in person Quran learning", "online Quran classes", "Quran learning comparison"],
    image: "https://images.unsplash.com/photo-1584286595398-a59511e0a953?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Quranic script on a page",
    author,
    datePublished: "2026-02-08",
    readingMinutes: 5,
    relatedCourses: ["quran-reading-nazra", "quran-tajweed"],
    content: [
      { p: "Is online learning as good as sitting with a teacher in person? The honest answer is that each has strengths — and for most families today, online wins on the factors that matter most." },
      { h2: "Access" },
      { p: "In-person learning depends on who is nearby. Online removes geography entirely, connecting you with highly qualified teachers anywhere in the world." },
      { h2: "Attention" },
      { p: "A local class is often a group; online classes are typically one-on-one, meaning more correction and faster progress per hour." },
      { h2: "Flexibility and cost" },
      { ul: ["No commuting time or cost;", "Scheduling around your time zone;", "Often more affordable than private in-person tutoring;", "Easy to maintain consistency."] },
      { h2: "Where in-person can shine" },
      { p: "In-person settings can offer community and group energy. The good news: online academies increasingly build community too, and the one-on-one focus more than compensates for most learners." },
      { h2: "The verdict" },
      { p: "If you have an excellent qualified teacher nearby, that's wonderful. If not — or if you value flexibility and individual attention — online learning is an outstanding, often superior choice." },
    ],
  },
  {
    slug: "how-long-does-hifz-take",
    title: "How Long Does Hifz Take?",
    category: "hifz-memorization",
    excerpt:
      "From a few months to a few years — the honest factors that determine how long memorising the Quran really takes.",
    seoTitle: "How Long Does Hifz Take? Realistic Timelines Explained",
    metaDescription:
      "How long does Hifz take? Learn the realistic timelines for memorising the Quran and the key factors — consistency, age, method and revision — that shape them.",
    keywords: ["how long does Hifz take", "Hifz timeline", "memorize Quran how long"],
    image: "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An open Quran ready for memorisation",
    author,
    datePublished: "2026-02-12",
    readingMinutes: 5,
    relatedCourses: ["quran-memorization-hifz", "quran-tajweed"],
    content: [
      { p: "There's no single answer to how long Hifz takes — but understanding the factors helps you set realistic, motivating goals." },
      { h2: "The honest range" },
      { p: "A highly focused student memorising daily might complete the Quran in two to four years. Part-time learners take longer, and goals like a single Juz or a set of Surahs can be reached in months. The pace is yours to set." },
      { h2: "What speeds it up" },
      { ul: ["Daily consistency above all;", "Strong reading fluency before starting;", "A proven technique and a dedicated teacher;", "Disciplined revision so you don't lose ground."] },
      { h2: "Why revision is the real work" },
      { p: "New memorisation is exciting; revision is what makes it permanent. Programs that balance new lines (sabaq) with recent and long-term revision (sabqi and manzil) produce Huffaz who retain — which is the whole point." },
      { h2: "Set milestones, not just a finish line" },
      { p: "Breaking the journey into Juz-by-Juz milestones keeps motivation high. Celebrate progress, stay consistent, and trust the process — quality and retention matter far more than speed." },
    ],
  },
  {
    slug: "beginners-guide-to-noorani-qaida",
    title: "A Beginner's Guide to Noorani Qaida",
    category: "quran-learning",
    excerpt:
      "Noorani Qaida is the proven first step to reading the Quran. Here's what it covers and how to progress through it.",
    seoTitle: "A Beginner's Guide to Noorani Qaida — Start Reading Quran",
    metaDescription:
      "New to the Quran? This beginner's guide to Noorani Qaida explains what it is, what it covers, and how to progress from letters to fluent reading.",
    keywords: ["Noorani Qaida", "Noorani Qaida online", "Quran for beginners"],
    image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Islamic learning books on a desk",
    author,
    datePublished: "2026-02-16",
    readingMinutes: 5,
    relatedCourses: ["noorani-qaida", "quran-reading-nazra", "salah-and-dua"],
    content: [
      { p: "If you're starting your Quran journey, Noorani Qaida is almost certainly where you'll begin. It's the time-tested foundation that takes you from individual letters to reading words correctly." },
      { h2: "What is Noorani Qaida?" },
      { p: "It's a structured primer that introduces the Arabic letters, their sounds, vowels and the basic rules needed to read the Quran. Think of it as the alphabet, pronunciation and reading rules rolled into a careful sequence." },
      { h2: "What it covers" },
      { ul: ["Recognising and pronouncing each Arabic letter;", "Letter forms when joined into words;", "Short and long vowels (harakat and madd);", "Foundational Tajweed introduced naturally."] },
      { h2: "How long it takes" },
      { p: "Most students complete Qaida in two to four months with a few classes a week, depending on age and prior exposure. Children and adults alike succeed — the one-on-one pace adapts to you." },
      { h2: "After Qaida" },
      { p: "Once you can read joined letters and simple words confidently, you move on to Nazra: reading directly from the Quran. Qaida done well makes everything that follows far smoother." },
    ],
  },
  {
    slug: "how-to-revise-quran-and-not-forget",
    title: "How to Revise the Quran and Not Forget",
    category: "hifz-memorization",
    excerpt:
      "Memorising is only half the battle. Here's how to revise effectively so your Hifz stays firm.",
    seoTitle: "How to Revise the Quran and Not Forget — Proven Methods",
    metaDescription:
      "Struggling to retain your Hifz? Learn proven revision methods — sabqi, manzil, scheduling and accountability — to revise the Quran and not forget.",
    keywords: ["how to revise Quran", "Quran revision tips", "not forget Hifz"],
    image: "https://images.unsplash.com/photo-1606166187734-a4cb74079037?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A student revising the Quran",
    author,
    datePublished: "2026-02-20",
    readingMinutes: 5,
    relatedCourses: ["quran-memorization-hifz"],
    content: [
      { p: "Every Hafiz knows the real challenge isn't memorising — it's not forgetting. Retention is a skill, and these principles make it manageable." },
      { h2: "Build revision into every day" },
      { p: "Revision can't be an afterthought. The most successful students revise daily, treating it as non-negotiable as the new memorisation itself." },
      { h2: "Use a layered system" },
      { ul: ["Sabaq — today's new lines;", "Sabqi — recent lessons from the past days/weeks;", "Manzil — long-term revision of older portions;", "A weekly cycle so the whole Quran is regularly touched."] },
      { h2: "Recite in your prayers" },
      { p: "Reciting memorised portions in Salah is powerful revision woven into worship. Rotate through different Surahs to keep more of the Quran active." },
      { h2: "Stay accountable" },
      { p: "Reciting to a teacher regularly catches slips before they harden into errors. Accountability is one of the biggest predictors of long-term retention — which is why a dedicated teacher matters so much." },
    ],
  },
  {
    slug: "quran-learning-tips-for-busy-adults",
    title: "Quran Learning Tips for Busy Adults",
    category: "quran-learning",
    excerpt:
      "No time? You have more than you think. Practical strategies to learn the Quran around a packed schedule.",
    seoTitle: "Quran Learning Tips for Busy Adults — Make Real Progress",
    metaDescription:
      "Busy adult? Learn the Quran without overwhelm with these practical tips: short consistent sessions, flexible scheduling, clear goals and one-on-one classes.",
    keywords: ["Quran for busy adults", "Quran classes for adults", "learn Quran as an adult"],
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "An adult studying with a notebook",
    author,
    datePublished: "2026-02-24",
    readingMinutes: 5,
    relatedCourses: ["quran-reading-nazra", "quran-tajweed", "islamic-studies-adults"],
    content: [
      { p: "Between work, family and everything else, learning the Quran as an adult can feel impossible. It isn't. With the right approach, even a busy schedule leaves room for steady progress." },
      { h2: "Short and consistent wins" },
      { p: "You don't need hours. Two or three focused 30-minute classes a week, plus a few minutes of daily practice, compound into real results over months." },
      { h2: "Schedule it like an appointment" },
      { ul: ["Pick fixed weekly class times;", "Use early mornings or after the kids sleep;", "Attach practice to an existing habit;", "Protect the time as you would any commitment."] },
      { h2: "Set one clear goal" },
      { p: "Trying to do everything stalls progress. Choose a single focus — reading fluency, Tajweed, or understanding selected Surahs — and pursue it. Add the next goal once the first is solid." },
      { h2: "Let a teacher carry the structure" },
      { p: "A good teacher plans the path, tracks your progress and keeps you accountable, so you spend your limited time learning rather than figuring out what to do next. Flexible online scheduling makes it realistic to keep going." },
    ],
  },
  {
    slug: "a-new-muslims-first-30-days",
    title: "A New Muslim's First 30 Days",
    category: "new-muslims",
    excerpt:
      "Just took your shahada? Here's a gentle, practical roadmap for your first month as a Muslim.",
    seoTitle: "A New Muslim's First 30 Days — A Gentle Roadmap",
    metaDescription:
      "New to Islam? This gentle 30-day roadmap for reverts covers belief, prayer, reading the Quran and finding support — one manageable step at a time.",
    keywords: ["new Muslim first 30 days", "revert Muslim guide", "Islam for beginners"],
    image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Sunrise symbolising a new beginning",
    author,
    datePublished: "2026-02-28",
    readingMinutes: 6,
    relatedCourses: ["revert-muslim-course", "salah-and-dua", "noorani-qaida"],
    content: [
      { p: "Welcome to Islam. The first weeks can feel both joyful and overwhelming. The key is to go gently — one step at a time. Here's a roadmap to make your first month manageable." },
      { h2: "Week 1: Foundations" },
      { p: "Focus on the basics of belief — the meaning of the shahada and the six articles of faith. Don't rush to do everything; understanding comes gradually." },
      { h2: "Week 2: Learning to pray" },
      { p: "Begin learning wudu and the five daily prayers, step by step. It's normal to use notes at first. Praying — even imperfectly — is far better than waiting until it's perfect." },
      { h2: "Week 3: Beginning the Quran" },
      { ul: ["Start learning to read with Noorani Qaida;", "Learn the meaning of short Surahs you'll use in prayer;", "Keep a simple daily routine;", "Be patient with yourself."] },
      { h2: "Week 4: Building support" },
      { p: "Connect with a teacher and community. Having someone to answer questions without judgment makes everything easier — this is exactly what a dedicated revert course provides." },
      { h2: "Above all, be kind to yourself" },
      { p: "Islam is a journey, not a sprint. Celebrate small steps, ask questions freely, and trust that consistency will carry you far." },
    ],
  },
  {
    slug: "how-to-help-your-child-love-the-quran",
    title: "How to Help Your Child Love the Quran",
    category: "parenting-kids",
    excerpt:
      "Connection comes before correction. Practical, loving ways to nurture a child's bond with the Quran.",
    seoTitle: "How to Help Your Child Love the Quran — Practical Tips",
    metaDescription:
      "Help your child love the Quran with these practical, loving tips: make it joyful, lead by example, celebrate progress and choose the right teacher.",
    keywords: ["help child love Quran", "kids and Quran", "teaching kids Quran"],
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A family reading together",
    author,
    datePublished: "2026-03-04",
    readingMinutes: 5,
    relatedCourses: ["islamic-studies-kids", "noorani-qaida", "family-quran-program"],
    content: [
      { p: "We all want our children to love the Quran, not just learn it. The good news is that love grows from positive experiences — and there's a lot parents can do to nurture it." },
      { h2: "Make it a joyful experience" },
      { p: "Associate the Quran with warmth, not pressure. Praise effort, keep sessions positive, and avoid turning every interaction into correction." },
      { h2: "Lead by example" },
      { p: "Children copy what they see. When they watch you read and value the Quran, they absorb that it matters — far more powerfully than any instruction." },
      { h2: "Celebrate progress" },
      { ul: ["Acknowledge small milestones;", "Let them 'teach' you what they learned;", "Keep a visible progress chart;", "Make du'a with and for them."] },
      { h2: "Choose the right teacher" },
      { p: "A patient, encouraging teacher who connects with your child changes everything. A child who likes their teacher looks forward to class — and that enthusiasm is the foundation of lifelong love for the Quran." },
    ],
  },
  {
    slug: "what-is-an-ijazah-and-why-it-matters",
    title: "What Is an Ijazah and Why It Matters",
    category: "islamic-studies",
    excerpt:
      "An Ijazah is the gold standard of Quranic study. Here's what it is, how it works, and who it's for.",
    seoTitle: "What Is an Ijazah and Why It Matters — Explained",
    metaDescription:
      "What is an Ijazah? Learn what this certification of Quranic transmission means, how the sanad works, and who should pursue it.",
    keywords: ["what is an Ijazah", "Ijazah meaning", "Ijazah online"],
    image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A certificate with calligraphy",
    author,
    datePublished: "2026-03-08",
    readingMinutes: 5,
    relatedCourses: ["ijazah-program", "advanced-tajweed-certification", "quran-memorization-hifz"],
    content: [
      { p: "You may have heard teachers described as 'Ijazah holders.' But what does that actually mean, and why is it considered the gold standard of Quranic study?" },
      { h2: "A certified, connected chain" },
      { p: "An Ijazah is a formal authorisation to transmit the Quran, granted by a qualified teacher. Crucially, it comes with a sanad — an unbroken chain of teachers connecting back, generation by generation, to the Prophet Muhammad ﷺ." },
      { h2: "Why it matters" },
      { ul: ["It verifies precise, authentic recitation;", "It preserves the Quran exactly as transmitted;", "It authorises the holder to teach and certify others;", "It connects the student to a living tradition."] },
      { h2: "Who is it for?" },
      { p: "An Ijazah suits advanced students with excellent Tajweed — and often Huffaz — who wish to be formally certified, including aspiring teachers. It is rigorous and rewarding." },
      { h2: "How to begin" },
      { p: "Start by perfecting your Tajweed and recitation with a certified teacher. When your recitation reaches the required standard, the formal assessment follows. It's a journey of refinement, not a quick certificate." },
    ],
  },
  {
    slug: "common-tajweed-mistakes-and-fixes",
    title: "Common Tajweed Mistakes (And How to Fix Them)",
    category: "tajweed-recitation",
    excerpt:
      "Most reciters share a handful of common Tajweed slips. Here's how to spot and correct them.",
    seoTitle: "Common Tajweed Mistakes and How to Fix Them",
    metaDescription:
      "Identify and fix the most common Tajweed mistakes — articulation, elongation, ghunnah and rushing — with practical tips and the help of a teacher.",
    keywords: ["common Tajweed mistakes", "Tajweed errors", "fix Tajweed"],
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Quran with Tajweed colour coding",
    author,
    datePublished: "2026-03-12",
    readingMinutes: 5,
    relatedCourses: ["quran-tajweed", "advanced-tajweed-certification"],
    content: [
      { p: "Even fluent reciters tend to share a few recurring Tajweed mistakes. Awareness is the first step to fixing them." },
      { h2: "1. Incorrect articulation points" },
      { p: "Similar-sounding letters (like the various forms of 's' and 'd' sounds) are often merged. Each has a distinct articulation point that must be honoured." },
      { h2: "2. Inconsistent elongation" },
      { p: "Madd (elongation) is frequently shortened or over-stretched. Each type has a defined length that should be applied consistently." },
      { h2: "3. Neglecting ghunnah" },
      { ul: ["Skipping the nasal sound where required;", "Rushing through rules of noon and meem;", "Ignoring qalqalah (the slight 'echo') letters;", "Inconsistent rules at stopping points."] },
      { h2: "How to fix them" },
      { p: "The reliable fix is targeted feedback: a teacher identifies your specific slips and drills them with you until the correct sound becomes automatic. Self-recording and listening back also helps — but nothing replaces a trained ear correcting you live." },
    ],
  },
  {
    slug: "setting-a-realistic-quran-study-routine",
    title: "Setting a Realistic Quran Study Routine",
    category: "quran-learning",
    excerpt:
      "The best routine is the one you'll actually keep. Here's how to design a sustainable Quran study habit.",
    seoTitle: "Setting a Realistic Quran Study Routine That Sticks",
    metaDescription:
      "Build a Quran study routine you'll actually keep: set clear goals, schedule consistent sessions, track progress and stay flexible. A practical guide.",
    keywords: ["Quran study routine", "Quran schedule", "consistent Quran study"],
    image: "https://images.unsplash.com/photo-1564769610726-59cee3c9d2c3?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A calm study environment",
    author,
    datePublished: "2026-03-16",
    readingMinutes: 4,
    relatedCourses: ["quran-reading-nazra", "quran-memorization-hifz"],
    content: [
      { p: "Ambitious routines collapse; realistic ones endure. Here's how to build a Quran study habit that survives real life." },
      { h2: "Start smaller than feels necessary" },
      { p: "It's tempting to plan an hour a day. Begin with what you can sustain on your busiest week — even 15–20 minutes — and grow from there." },
      { h2: "Anchor it to a fixed time" },
      { ul: ["Tie study to an existing daily habit;", "Use the same time slot each day;", "Keep your materials ready and visible;", "Protect class times like appointments."] },
      { h2: "Track and adjust" },
      { p: "A simple log builds momentum and shows progress. If a routine isn't working, adjust it rather than abandoning it." },
      { h2: "Let a teacher hold the rhythm" },
      { p: "Regular scheduled classes create natural accountability and structure, making consistency far easier than going it alone." },
    ],
  },
  {
    slug: "best-quran-apps-vs-a-live-teacher",
    title: "Best Quran Apps vs a Live Teacher",
    category: "quran-learning",
    excerpt:
      "Apps are useful tools — but they can't replace a teacher. Here's how to use both wisely.",
    seoTitle: "Quran Apps vs a Live Teacher — What Actually Works",
    metaDescription:
      "Can a Quran app replace a teacher? Learn the strengths and limits of apps, why live feedback matters, and how to combine both for the best results.",
    keywords: ["Quran apps vs teacher", "best Quran apps", "live Quran teacher"],
    image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A phone and an open Quran",
    author,
    datePublished: "2026-03-20",
    readingMinutes: 4,
    relatedCourses: ["quran-tajweed", "quran-reading-nazra"],
    content: [
      { p: "Quran apps have made the text wonderfully accessible. But can they replace a teacher? The short answer: they're a great supplement, not a substitute." },
      { h2: "What apps do well" },
      { ul: ["Provide the text, audio and translations anywhere;", "Help with revision and listening;", "Track reading streaks and goals;", "Offer convenience between classes."] },
      { h2: "What apps can't do" },
      { p: "An app can't hear your recitation and correct subtle Tajweed errors in real time, adapt to your specific weaknesses, or answer your questions. Pronunciation, in particular, needs a trained human ear." },
      { h2: "Use both, wisely" },
      { p: "The ideal setup pairs a live teacher — for correction, structure and accountability — with apps for daily practice and revision between lessons. Together they're powerful; alone, an app leaves your mistakes uncorrected." },
    ],
  },
  {
    slug: "how-to-memorize-one-juz-a-month",
    title: "How to Memorize One Juz a Month",
    category: "hifz-memorization",
    excerpt:
      "A Juz a month is an achievable, motivating target. Here's a practical method to reach it.",
    seoTitle: "How to Memorize One Juz a Month — A Practical Method",
    metaDescription:
      "Want to memorise one Juz a month? Follow this practical method: daily portions, layered revision, the right time of day and consistent accountability.",
    keywords: ["memorize one juz a month", "Hifz method", "Quran memorization plan"],
    image: "https://images.unsplash.com/photo-1591456983933-0f9b1b2a47fa?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Quran open for memorisation",
    author,
    datePublished: "2026-03-24",
    readingMinutes: 5,
    relatedCourses: ["quran-memorization-hifz", "quran-tajweed"],
    content: [
      { p: "Memorising one Juz a month is a realistic, motivating goal for a committed student. Here's a method that makes it achievable." },
      { h2: "Break it into daily portions" },
      { p: "A Juz has 20 pages. Memorising under a page a day — say half a page of new material — comfortably completes a Juz within a month, with time for revision." },
      { h2: "Memorise at your sharpest time" },
      { p: "For most people, that's after Fajr, when the mind is fresh and the surroundings are quiet. Protect that window for new memorisation." },
      { h2: "Layer your revision" },
      { ul: ["New lines each morning (sabaq);", "Yesterday's and this week's lines (sabqi);", "Older Juz on rotation (manzil);", "Recite to a teacher regularly."] },
      { h2: "Stay consistent and accountable" },
      { p: "Missing days is the main reason plans fail. A daily class and a teacher to recite to keep you on track — turning a daunting goal into a steady, achievable rhythm." },
    ],
  },
  {
    slug: "teaching-kids-salah-step-by-step",
    title: "Teaching Kids Salah Step by Step",
    category: "parenting-kids",
    excerpt:
      "A gentle, practical approach to teaching children to pray — and to love prayer.",
    seoTitle: "Teaching Kids Salah Step by Step — A Parent's Guide",
    metaDescription:
      "A step-by-step guide to teaching kids Salah: start with wudu, build gradually, make it positive and use a caring teacher to reinforce good habits.",
    keywords: ["teaching kids Salah", "teach children to pray", "kids prayer Islam"],
    image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A prayer mat in a sunlit room",
    author,
    datePublished: "2026-03-28",
    readingMinutes: 5,
    relatedCourses: ["salah-and-dua", "islamic-studies-kids"],
    content: [
      { p: "Teaching a child to pray is one of the greatest gifts a parent can give. Done gently, it builds not just the habit of Salah but a love for it." },
      { h2: "Start with wudu" },
      { p: "Begin with the ablution, step by step, making it a calm and even enjoyable routine. Children love mastering the sequence." },
      { h2: "Build gradually" },
      { ul: ["Teach the positions one at a time;", "Add the short recitations slowly;", "Let them pray alongside you;", "Keep early expectations gentle."] },
      { h2: "Make it positive" },
      { p: "Praise effort generously and avoid scolding. A child who feels successful and encouraged will associate prayer with warmth rather than pressure." },
      { h2: "Reinforce with a teacher" },
      { p: "A patient teacher can teach the recitations correctly and reinforce the habit, complementing what you do at home. Consistency between home and class helps it stick." },
    ],
  },
  {
    slug: "understanding-the-quran-through-tafseer",
    title: "Understanding the Quran Through Tafseer",
    category: "islamic-studies",
    excerpt:
      "Tafseer transforms recitation into understanding. Here's what it offers and how to begin.",
    seoTitle: "Understanding the Quran Through Tafseer — A Starter Guide",
    metaDescription:
      "Discover how Tafseer deepens your understanding of the Quran — context, lessons and application — and how to begin studying it with a teacher.",
    keywords: ["understand Quran through Tafseer", "Tafseer course", "Quran meaning"],
    image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Islamic books and an open Quran",
    author,
    datePublished: "2026-04-02",
    readingMinutes: 5,
    relatedCourses: ["tafseer", "quran-translation", "arabic-language"],
    content: [
      { p: "Reciting the Quran is a blessing; understanding it is transformative. Tafseer — the scholarly explanation of the Quran — opens that door." },
      { h2: "What Tafseer offers" },
      { p: "Tafseer explains the context of revelation, the linguistic subtleties, and the lessons each passage holds. It turns familiar verses into living guidance." },
      { h2: "Translation vs Tafseer" },
      { p: "Translation gives you the meaning of the words; Tafseer goes deeper into why and how, drawing on scholarship. Many students do translation first, then Tafseer." },
      { h2: "How to begin" },
      { ul: ["Start with Surahs you recite often;", "Learn the context behind them;", "Connect the lessons to daily life;", "Study with a knowledgeable teacher."] },
      { h2: "The reward" },
      { p: "Understanding what you recite transforms your Salah and your relationship with the Quran. Even a little Tafseer brings the text alive." },
    ],
  },
  {
    slug: "how-to-choose-a-qualified-online-quran-teacher",
    title: "How to Choose a Qualified Online Quran Teacher",
    category: "quran-learning",
    excerpt:
      "Your teacher makes all the difference. Here's how to evaluate and choose the right one.",
    seoTitle: "How to Choose a Qualified Online Quran Teacher",
    metaDescription:
      "Choosing an online Quran teacher? Learn what to check — qualifications, experience, teaching style, references and a trial class — to find the right fit.",
    keywords: ["choose online Quran teacher", "qualified Quran teacher", "best Quran tutor online"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "A teacher ready to teach online",
    author,
    datePublished: "2026-04-06",
    readingMinutes: 5,
    relatedCourses: ["quran-reading-nazra", "quran-tajweed", "quran-memorization-hifz"],
    content: [
      { p: "The right teacher can transform your learning; the wrong one can stall it for months. Here's how to choose wisely." },
      { h2: "Check qualifications" },
      { p: "Ask about formal training, Ijazah where relevant, and experience teaching your specific goal — whether that's Qaida for a child or Hifz for an adult." },
      { h2: "Consider teaching style" },
      { ul: ["Patience and encouragement;", "Clear, structured lessons;", "Experience with your age group;", "Ability to give real-time correction."] },
      { h2: "Ask about progress tracking" },
      { p: "A good teacher monitors progress and communicates it. Regular updates keep you informed and motivated." },
      { h2: "Always use a trial class" },
      { p: "Nothing reveals fit like an actual lesson. Reputable academies offer free trials precisely so you can experience the teacher before committing. Pay attention to how comfortable and motivated you feel afterwards." },
    ],
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────

export const blogSlugs = blogPosts.map((p) => p.slug);

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return blogCategories.find((c) => c.slug === slug);
}

export function postsByCategory(categorySlug: string) {
  return blogPosts.filter((p) => p.category === categorySlug);
}

export function getRecentPosts(limit = 3, excludeSlug?: string) {
  return blogPosts
    .filter((p) => p.slug !== excludeSlug)
    .sort((a, b) => +new Date(b.datePublished) - +new Date(a.datePublished))
    .slice(0, limit);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
