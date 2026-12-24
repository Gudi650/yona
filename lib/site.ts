// All of the words for the site live in this file.
// To change a heading, a button, or a phone number, edit it here.

export const site = {
  name: "YONA Foundation",
  fullName: "Youth Organization for Nurturing Abilities",
  // Short lines under the name in the footer.
  aboutLines: [
    "Youth Organization for Nurturing Abilities",
    "A youth-centered non-profit in Tanzania.",
    "Training, enterprise, leadership, and community projects for young people.",
  ],
  phone: "+255 717 651 609",
  phoneHref: "tel:+255717651609",
  whatsappHref: "https://wa.me/255717651609",
  email: "hello@yonafoundation.or.tz",
  emailHref: "mailto:hello@yonafoundation.or.tz",
  instagram: "@yonafoundation_tz",
  instagramHref: "https://instagram.com/yonafoundation_tz",
  place: "Tanzania",
  // Office address for the map. Swap this when the real office is known.
  office: "Tanzania",
};

// Google map for the office place. No API key needed.
export function mapSrc(place: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=6&output=embed`;
}

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function whatsappHref(phone: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

export function emailHref(email: string) {
  return `mailto:${email}`;
}

export function instagramHref(handle: string) {
  return `https://instagram.com/${handle.replace(/^@/, "")}`;
}

// Links in the top menu. The pages they point to come later, one by one.
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Impact", href: "/impact" },
  { label: "Gallery", href: "/gallery" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

// Every program page reads from this list.
// To add a program, add one block here. slug becomes the URL: /programs/slug
export const programs = [
  {
    slug: "digital-education",
    number: "01",
    title: "Digital Education & Skills",
    lines: ["Digital Education", "& Skills"],
    text: "Digital literacy and technology-based learning for youth.",
    supports: [
      "Promote digital literacy.",
      "Bridge the digital divide with learning resources, mentorship, and tools.",
      "Practical learning, applied with mentorship and community work.",
    ],
    who: "Young people in Tanzania, especially in rural and underserved areas.",
    how: "Training, mentorship, and practical learning, together with community partners.",
  },
  {
    slug: "entrepreneurship",
    number: "02",
    title: "Entrepreneurship & Innovation",
    lines: ["Entrepreneurship", "& Innovation"],
    text: "Practical skills for online and local economic opportunities.",
    supports: ["Practical skills for online and local economic opportunities."],
    who: "Young people in Tanzania, especially in rural and underserved areas.",
    how: "Training, mentorship, and practical learning, together with community partners.",
  },
  {
    slug: "leadership",
    number: "03",
    title: "Leadership & Capacity Building",
    lines: ["Leadership &", "Capacity Building"],
    text: "Programs that grow responsible, impactful future leaders.",
    supports: ["Programs that grow responsible, impactful future leaders."],
    who: "Young people in Tanzania, especially in rural and underserved areas.",
    how: "Training, mentorship, and practical learning, together with community partners.",
  },
  {
    slug: "community",
    number: "04",
    title: "Community Development & Social Impact",
    lines: ["Community Development", "& Social Impact"],
    text: "Supporting underserved communities through hands-on projects.",
    supports: ["Supporting underserved communities through hands-on projects."],
    who: "Young people in Tanzania, especially in rural and underserved areas.",
    how: "Training, mentorship, and practical learning, together with community partners.",
  },
  {
    slug: "environment",
    number: "05",
    title: "Environmental Awareness & Sustainability",
    lines: ["Environmental Awareness", "& Sustainability"],
    text: "Youth action for conservation and a healthier planet.",
    supports: ["Youth action for conservation and a healthier planet."],
    who: "Young people in Tanzania, especially in rural and underserved areas.",
    how: "Training, mentorship, and practical learning, together with community partners.",
  },
];

// The short list used on the homepage and the programs page.
export const focusAreas = programs.map((program) => ({
  number: program.number,
  title: program.title,
  text: program.text,
  href: `/programs/${program.slug}`,
}));

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}

// slug is the admin URL: /admin/numbers/slug
export const stats = [
  { slug: "youth-trained", number: "1,240", label: "youth trained" },
  { slug: "communities-reached", number: "18", label: "communities reached" },
  { slug: "projects-completed", number: "32", label: "projects completed" },
  { slug: "partners", number: "14", label: "partners" },
];

export function getStat(slug: string) {
  return stats.find((stat) => stat.slug === slug);
}

// Stories. `text` is the short line on Impact. `body` is the story page.
export const stories = [
  {
    slug: "saturday-at-the-laptop",
    date: "12 Mar 2026",
    place: "Mwanza",
    title: "Saturday at the laptop",
    text: "Students wrote a CV and sent a first email.",
    body: "On a Saturday morning in Mwanza, Form Four students opened a shared laptop and practised the week's skills: a one-page CV, an email address, and a short message to a mentor. Two stayed back to help the next group log in.",
    photo:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "market-day-for-founders",
    date: "02 Feb 2026",
    title: "Market day for founders",
    text: "Twelve young makers sold what they had made.",
    body: "Twelve young makers laid out what they had made and sold it on market day. They set a price, spoke with buyers, and counted the money at the end.",
    photo:
      "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "a-school-garden-day",
    date: "18 Jan 2026",
    title: "A school garden day",
    text: "Youth planted shade trees and set a watering rota.",
    body: "Youth planted shade trees in the school yard and wrote a watering rota, so the trees would still be looked after after the day ended.",
    photo:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1400&q=80",
  },
];

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug);
}

// Photos. The first six also show on Impact. Swap a link when you have your own picture.
// slug is the admin URL: /admin/gallery/slug
export const gallery = [
  {
    slug: "digital-lab",
    label: "Digital lab",
    photo:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "training-room",
    label: "Training room",
    photo:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "youth-circle",
    label: "Youth circle",
    photo:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "group-work",
    label: "Group work",
    photo:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "market-day",
    label: "Market day",
    photo:
      "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "new-trees",
    label: "New trees",
    photo:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "mentors",
    label: "Mentors",
    photo:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "workshop",
    label: "Workshop",
    photo:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "community-day",
    label: "Community day",
    photo:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=80",
  },
];

export function getGalleryPhoto(slug: string) {
  return gallery.find((item) => item.slug === slug);
}

// Report rows. Download does nothing until the files are ready.
// slug is the admin URL: /admin/reports/slug
export const reports = [
  { slug: "annual-report", name: "Annual report", year: "2025" },
  { slug: "digital-skills-brief", name: "Digital skills brief", year: "2025" },
  {
    slug: "community-projects-update",
    name: "Community projects update",
    year: "2026",
  },
];

export function getReport(slug: string) {
  return reports.find((report) => report.slug === slug);
}

export const waysToHelp = [
  {
    title: "Donate",
    text: "Fund training, tools and community projects for young people.",
    button: "Give now",
    href: "/donate",
  },
  {
    title: "Volunteer",
    text: "Share your time and skills as a mentor, trainer or organizer.",
    button: "Apply",
    href: "/volunteer",
  },
  {
    title: "Partner with us",
    text: "Work with us at local, national and global levels.",
    button: "Get in touch",
    href: "/partner",
  },
];

// The Get involved page adds a fourth way. The homepage keeps the three above.
export const getInvolved = [
  ...waysToHelp,
  {
    title: "Join a program",
    text: "Register for one of the five focus areas.",
    button: "Register",
    href: "/register",
  },
];

// Choices on the Donate page. The form does not take a real payment.
export const giftAmounts = ["10,000", "25,000", "50,000", "Other"];
export const giftMethods = ["M-Pesa", "Tigo Pesa", "Airtel Money", "Card"];

// Ways to partner. The form does not send a real inquiry yet.
export const partnerWays = [
  "Training space",
  "Funding",
  "Skills",
  "A local project",
];

// Ways to volunteer. The form does not send a real application yet.
export const volunteerWays = ["Mentor", "Trainer", "Organizer"];

// Eight things the About page lists under "What we work on".
export const workPoints = [
  "Promote digital literacy.",
  "Practical skills in entrepreneurship, innovation, and online opportunities.",
  "Leadership development.",
  "Support underserved communities in education, social needs, and the environment.",
  "Bridge the digital divide with learning resources, mentorship, and tools.",
  "Youth participation in community development and conservation.",
  "Strategic partnerships: local, national, and global.",
  "Creativity, self-reliance, and a contribution to national development.",
];

// Sample names from the design. Swap the photo link when you have a real picture.
// slug is the admin URL: /admin/team/slug
export const team = [
  {
    slug: "amina-juma",
    name: "Amina Juma",
    role: "Executive Director",
    photo:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "joseph-mwita",
    name: "Joseph Mwita",
    role: "Programs Lead",
    photo:
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "neema-charles",
    name: "Neema Charles",
    role: "Community Coordinator",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "daniel-kato",
    name: "Daniel Kato",
    role: "Training Lead",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
  },
];

export function getPerson(slug: string) {
  return team.find((person) => person.slug === slug);
}

// Footer columns. "Explore" reuses the same links as the top menu.
export const takePartLinks = [
  { label: "Donate", href: "/donate" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Partner with us", href: "/partner" },
  { label: "Join a program", href: "/register" },
];
