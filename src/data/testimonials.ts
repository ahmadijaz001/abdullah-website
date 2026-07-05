/**
 * TESTIMONIALS — placeholder social proof.
 * TODO(owner): replace with real, consented testimonials before launch. Keep
 * them authentic; honesty is the brand. Only use reviews you can substantiate.
 */

export type Testimonial = {
  name: string;
  role: string;
  location: string;
  rating: number;
  body: string;
  course?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sara A.",
    role: "Mother of two",
    location: "Texas, USA",
    rating: 5,
    body: "My children look forward to their classes every week. Their teacher is so patient and their reading has improved beyond what I imagined. The one-on-one attention makes all the difference.",
    course: "Noorani Qaida",
  },
  {
    name: "Imran K.",
    role: "Adult learner",
    location: "London, UK",
    rating: 5,
    body: "I always wanted to read the Quran properly but felt embarrassed to start as an adult. The trial classes put me at ease immediately. Six months in and I'm reading with Tajweed, alhamdulillah.",
    course: "Quran Tajweed",
  },
  {
    name: "Aisha M.",
    role: "New Muslim",
    location: "Toronto, Canada",
    rating: 5,
    body: "As a revert I had a thousand questions. My teacher answered every one with kindness and never made me feel silly. I can now pray confidently and I've started reading the Quran.",
    course: "Revert Muslim Course",
  },
  {
    name: "Bilal R.",
    role: "Father & student",
    location: "Sydney, Australia",
    rating: 5,
    body: "We enrolled the whole family. The scheduling across our time zone was seamless and the family discount made it affordable. Each of us learns at our own level. Highly recommend.",
    course: "Family Quran Program",
  },
  {
    name: "Fatima S.",
    role: "Hifz student",
    location: "Dubai, UAE",
    rating: 5,
    body: "The revision system is what sets this apart. I'm memorising steadily and actually retaining it. My teacher keeps me accountable and motivated every single day.",
    course: "Hifz Program",
  },
  {
    name: "Yusuf H.",
    role: "Parent",
    location: "Manchester, UK",
    rating: 5,
    body: "Finding a qualified female teacher for my daughter was important to us, and Alnahda Academy matched us perfectly. Professional, punctual and genuinely caring.",
    course: "Islamic Studies for Kids",
  },
];

/**
 * Video testimonial placeholder.
 * TODO(owner): replace with a real testimonial video (e.g. a YouTube embed ID or
 * Vercel-hosted MP4) and a representative poster image.
 */
export const videoTestimonial = {
  enabled: true,
  // Leave youtubeId empty to show the "coming soon" placeholder card.
  youtubeId: "", // e.g. "dQw4w9WgXcQ"
  poster:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=70",
  quote: "Hear from our families — real stories, real progress.",
};
