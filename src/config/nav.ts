/** Primary navigation + footer link structure. */

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Teachers", href: "/teachers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Academy",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Our Teachers", href: "/teachers" },
      { label: "Pricing", href: "/pricing" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Popular Courses",
    items: [
      { label: "Noorani Qaida", href: "/courses/noorani-qaida" },
      { label: "Quran Reading (Nazra)", href: "/courses/quran-reading-nazra" },
      { label: "Quran with Tajweed", href: "/courses/quran-tajweed" },
      { label: "Hifz (Memorization)", href: "/courses/quran-memorization-hifz" },
      { label: "Arabic Language", href: "/courses/arabic-language" },
      { label: "Revert Muslim Course", href: "/courses/revert-muslim-course" },
    ],
  },
  {
    title: "Get Started",
    items: [
      { label: "Book a Free Trial", href: "/free-trial" },
      { label: "Student Registration", href: "/register" },
      { label: "All Courses", href: "/courses" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];
