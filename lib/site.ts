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

export const focusAreas = [
  {
    number: "01",
    title: "Digital Education & Skills",
    text: "Digital literacy and technology-based learning for youth.",
  },
  {
    number: "02",
    title: "Entrepreneurship & Innovation",
    text: "Practical skills for online and local economic opportunities.",
  },
  {
    number: "03",
    title: "Leadership & Capacity Building",
    text: "Programs that grow responsible, impactful future leaders.",
  },
  {
    number: "04",
    title: "Community Development & Social Impact",
    text: "Supporting underserved communities through hands-on projects.",
  },
  {
    number: "05",
    title: "Environmental Awareness & Sustainability",
    text: "Youth action for conservation and a healthier planet.",
  },
];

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

// Footer columns. "Explore" reuses the same links as the top menu.
export const takePartLinks = [
  { label: "Donate", href: "/donate" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Partner with us", href: "/partner" },
  { label: "Join a program", href: "/register" },
];
