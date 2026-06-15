/**
 * TEACHERS — placeholder profiles.
 * TODO(owner): replace names, photos, bios and credentials with your real,
 * verified teachers before launch. Trust is the core of this brand — only
 * publish genuine qualifications. Photos use royalty-free placeholders.
 */

export type Teacher = {
  slug: string;
  name: string;
  gender: "male" | "female";
  title: string;
  country: string;
  languages: string[];
  specialties: string[];
  credentials: string[];
  experienceYears: number;
  bio: string;
  image: string;
  featured?: boolean;
};

export const teachers: Teacher[] = [
  {
    slug: "shaykh-ahmad-placeholder",
    name: "Shaykh Ahmad (Placeholder)",
    gender: "male",
    title: "Quran & Tajweed Specialist · Ijazah Holder",
    country: "Egypt",
    languages: ["Arabic", "English"],
    specialties: ["Tajweed", "Hifz", "Ijazah", "Qira'at (Hafs)"],
    credentials: [
      "Ijazah in recitation with connected sanad (TODO: verify)",
      "Al-Azhar graduate (TODO: verify)",
    ],
    experienceYears: 14,
    bio: "A warm, patient teacher specialising in Tajweed and memorisation, with a connected chain of Quranic transmission. Known for building confident, beautiful recitation in students of all ages.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=70",
    featured: true,
  },
  {
    slug: "ustadha-mariam-placeholder",
    name: "Ustadha Mariam (Placeholder)",
    gender: "female",
    title: "Female Quran Teacher · Kids & Sisters",
    country: "United Kingdom",
    languages: ["English", "Arabic", "Urdu"],
    specialties: ["Noorani Qaida", "Nazra", "Islamic Studies for Kids"],
    credentials: [
      "BA Islamic Studies (TODO: verify)",
      "10+ years teaching children online (TODO: verify)",
    ],
    experienceYears: 11,
    bio: "A gentle, encouraging teacher beloved by young learners and sisters. Specialises in foundational Quran reading and nurturing a genuine love for the deen in children.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=70",
    featured: true,
  },
  {
    slug: "qari-yusuf-placeholder",
    name: "Qari Yusuf (Placeholder)",
    gender: "male",
    title: "Hifz Coach · Memorization Specialist",
    country: "Pakistan",
    languages: ["Urdu", "English", "Arabic"],
    specialties: ["Hifz", "Revision Systems", "Nazra"],
    credentials: [
      "Hafiz of the Quran (TODO: verify)",
      "Certified Hifz instructor (TODO: verify)",
    ],
    experienceYears: 9,
    bio: "A structured, motivating Hifz coach who helps students memorise with strong retention through proven sabaq, sabqi and manzil revision systems.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=70",
    featured: true,
  },
  {
    slug: "ustadha-khadijah-placeholder",
    name: "Ustadha Khadijah (Placeholder)",
    gender: "female",
    title: "Arabic & Revert Support Teacher",
    country: "Canada",
    languages: ["English", "Arabic"],
    specialties: ["Arabic Language", "Revert Course", "Salah & Dua"],
    credentials: [
      "MA Arabic Linguistics (TODO: verify)",
      "Specialist in new-Muslim mentoring (TODO: verify)",
    ],
    experienceYears: 8,
    bio: "A supportive, approachable teacher who guides new Muslims and Arabic learners step by step, creating a judgment-free space where every question is welcome.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=70",
    featured: true,
  },
];

export const featuredTeachers = teachers.filter((t) => t.featured).slice(0, 4);
