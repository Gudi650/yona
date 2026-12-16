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
};

// Links in the top menu. The pages they point to come later, one by one.
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Impact", href: "/impact" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

// The five programs. href is the page for that one program (built later).
export const focusAreas = [
  {
    number: "01",
    title: "Digital Education & Skills",
    text: "Digital literacy and technology-based learning for youth.",
    href: "/programs/digital-education",
  },
  {
    number: "02",
    title: "Entrepreneurship & Innovation",
    text: "Practical skills for online and local economic opportunities.",
    href: "/programs/entrepreneurship",
  },
  {
    number: "03",
    title: "Leadership & Capacity Building",
    text: "Programs that grow responsible, impactful future leaders.",
    href: "/programs/leadership",
  },
  {
    number: "04",
    title: "Community Development & Social Impact",
    text: "Supporting underserved communities through hands-on projects.",
    href: "/programs/community",
  },
  {
    number: "05",
    title: "Environmental Awareness & Sustainability",
    text: "Youth action for conservation and a healthier planet.",
    href: "/programs/environment",
  },
];

// Copy for the Digital Education program page. The other four pages come later.
export const digitalProgram = {
  label: "Focus area 01",
  title: "Digital Education & Skills",
  text: "Digital literacy and technology-based learning for youth.",
  supports: [
    "Promote digital literacy.",
    "Bridge the digital divide with learning resources, mentorship, and tools.",
    "Practical learning, applied with mentorship and community work.",
  ],
  who: "Young people in Tanzania, especially in rural and underserved areas.",
  how: "Training, mentorship, and practical learning, together with community partners.",
};

export const stats = [
  { number: "1,240", label: "youth trained" },
  { number: "18", label: "communities reached" },
  { number: "32", label: "projects completed" },
  { number: "14", label: "partners" },
];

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
export const team = [
  {
    name: "Amina Juma",
    role: "Executive Director",
    photo:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Joseph Mwita",
    role: "Programs Lead",
    photo:
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Neema Charles",
    role: "Community Coordinator",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Daniel Kato",
    role: "Training Lead",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
  },
];

// Footer columns. "Explore" reuses the same links as the top menu.
export const takePartLinks = [
  { label: "Donate", href: "/donate" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Partner with us", href: "/partner" },
  { label: "Join a program", href: "/register" },
];
