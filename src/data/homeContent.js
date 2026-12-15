export const socialChannels = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/damasaacademy",
    icon: "facebook",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@damasaacademy",
    icon: "youtube",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/damasaacademy/",
    icon: "instagram",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@damasaacademy",
    icon: "tiktok",
  },
  {
    name: "X",
    href: "https://x.com/damasaacademy",
    icon: "x",
  },
];

export const courses = [
  {
    number: "01",
    title: "Quran reading",
    detail: "Start at the beginning or build on what you know.",
    icon: "book",
  },
  {
    number: "02",
    title: "Tajweed rules",
    detail: "Learn to recite with clarity, care and confidence.",
    icon: "sound",
  },
  {
    number: "03",
    title: "Hifz",
    detail: "Memorise at a steady pace with supportive guidance.",
    icon: "spark",
  },
  {
    number: "04",
    title: "Arabic letters & basics",
    detail: "Build a strong foundation, one lesson at a time.",
    icon: "letters",
  },
];

export const reasons = [
  ["Certified teachers", "Learn with Huffaz and Tajweed experts."],
  ["Personal attention", "One-to-one lessons and small groups."],
  ["A schedule that fits", "Morning, evening and weekend classes."],
  ["A safe, supportive space", "Encouragement for every learner at every stage."],
];

export const studentPhotos = Array.from({ length: 9 }, (_, index) => ({
  src: `/images/learner-${String(index + 1).padStart(2, "0")}.jpeg`,
  alt: `Learner ${index + 1} studying Quran online from home`,
}));

export const teamMembers = [
  {
    name: "Abdulmudallib Salihu",
    role: "Chief Executive Officer",
    initials: "AS",
    photo: null,
    bio: "Leads Damasa Academy’s vision and its commitment to a welcoming Quran learning experience.",
  },
  {
    name: "Umar Farouk Yunusa",
    role: "IT Manager",
    initials: "UY",
    photo: null,
    bio: "Supports the technology that helps learners and teachers connect through online classes.",
  },
];

