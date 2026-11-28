/**
 * All campaign text lives in this file.
 * Edit the values below to update the website — no other code changes needed.
 *
 * NOTE: The vision pillars, plans and promises are PLACEHOLDER copy.
 */

export const profile = {
  name: "Minim Khanal",
  nameNepali: "मिनिम खनाल",
  role: "District Chairman",
  party: "Rastriya Swotantra Party",
  district: "Chitwan",
  city: "Bharatpur",
  tagline: "Engineer · Entrepreneur · Lecturer · Social Activist · Alternative Politician",
  motto: "For Change & Integrity",
  email: "minim.khanal@gmail.com",
  facebook: "https://www.facebook.com/mkhanal2",
  photo: "/images/minim.jpg",
  heroHeadline: "Engineering a cleaner, smarter Bharatpur.",
  heroIntro:
    "I spent over a decade building 4G and 5G networks for some of the world's largest telecom operators. I came home to apply the same discipline — measurable goals, transparent systems, zero tolerance for corruption — to the place that raised me.",
};

export const stats = [
  { value: "12+", label: "Years in engineering" },
  { value: "4", label: "Global telecom leaders" },
  { value: "1", label: "Automation company founded" },
  { value: "100%", label: "Public, audited promises" },
];

export const identities = [
  {
    title: "Engineer",
    icon: "Cpu",
    text: "Senior 5G/NR Development Engineer at T-Mobile. Previously Verizon, Samsung and Huawei.",
  },
  {
    title: "Entrepreneur",
    icon: "Rocket",
    text: "Founder & CEO of Smart Home and Industrial Automation Solutions Pvt. Ltd., creating local tech jobs.",
  },
  {
    title: "Lecturer",
    icon: "GraduationCap",
    text: "Teaching engineering students and mentoring young professionals to build careers at home.",
  },
  {
    title: "Social Activist",
    icon: "HeartHandshake",
    text: "Vice President of JCI Geetanagar, leading youth leadership and community service programmes.",
  },
  {
    title: "Alternative Politician",
    icon: "Landmark",
    text: "District Chairman, Rastriya Swotantra Party — politics as public service, not a profession.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  VISION — placeholder copy, replace before launch                   */
/* ------------------------------------------------------------------ */
export const visionIntro = {
  eyebrow: "The Vision",
  title: "Six commitments for a Chitwan that works for everyone.",
  text: "Each commitment has a measurable target and a public progress tracker. If we can't measure it, we won't promise it.",
};

export const visions = [
  {
    icon: "ShieldCheck",
    title: "Zero-Corruption Governance",
    text: "Every municipal budget, tender and contract published online in real time. Citizens can track where each rupee goes.",
    target: "100% of public spending online",
  },
  {
    icon: "GraduationCap",
    title: "Quality Public Education",
    text: "Modern labs, trained teachers and free digital-skills courses in every community school across the district.",
    target: "Computer lab in every ward school",
  },
  {
    icon: "Stethoscope",
    title: "Accessible Healthcare",
    text: "24/7 health posts, telemedicine links with city hospitals and free basic check-ups for senior citizens.",
    target: "Doctor within 30 minutes for every family",
  },
  {
    icon: "Briefcase",
    title: "Jobs at Home",
    text: "A technology and agro-processing hub in Bharatpur so young people don't have to leave the country to earn a living.",
    target: "5,000 local jobs in five years",
  },
  {
    icon: "Wifi",
    title: "Digital Chitwan",
    text: "Free public Wi-Fi in public spaces and every government service available online — no queues, no middlemen.",
    target: "All ward services online",
  },
  {
    icon: "Sprout",
    title: "Farmers & Environment",
    text: "Fair crop prices through cold storage and direct-to-market platforms, while protecting Chitwan's forests and rivers.",
    target: "Cold storage in every rural municipality",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  PLANS / ROADMAP — placeholder copy                                  */
/* ------------------------------------------------------------------ */
export const plans = [
  {
    phase: "First 100 days",
    title: "Open the books",
    items: [
      "Launch a public dashboard for district budgets and projects",
      "Open a 24-hour citizen grievance hotline and online portal",
      "Audit all stalled infrastructure projects and publish findings",
      "Hold monthly open town halls in every municipality",
    ],
  },
  {
    phase: "Year 1",
    title: "Fix the fundamentals",
    items: [
      "Repair priority roads, drainage and drinking-water lines",
      "Start the digital-skills programme in community schools",
      "Set up telemedicine links in rural health posts",
      "Create a one-stop online service desk for ward services",
    ],
  },
  {
    phase: "Years 2–3",
    title: "Build the engine",
    items: [
      "Open the Bharatpur technology & innovation hub",
      "Build cold-storage and agro-processing centres",
      "Start a startup seed fund for young entrepreneurs",
      "Expand public Wi-Fi to every market and bus park",
    ],
  },
  {
    phase: "Years 4–5",
    title: "Make it last",
    items: [
      "Reach 5,000 new local jobs",
      "Make Chitwan a model district for transparent governance",
      "Hand over every system with open data and citizen oversight",
      "Publish a final, independently audited report card",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  JOURNEY                                                             */
/* ------------------------------------------------------------------ */
export const experience = [
  {
    org: "T-Mobile",
    role: "Senior 5G/NR Development Engineer",
    period: "Jul 2019 – Present",
  },
  {
    org: "Smart Home and Industrial Automation Solutions Pvt. Ltd.",
    role: "Chief Executive Officer (CEO) & Founder",
    period: "Sep 2022 – Present",
  },
  {
    org: "JCI Geetanagar",
    role: "Vice President",
    period: "Dec 2022 – Present",
  },
  {
    org: "Verizon",
    role: "5G NR Development Engineer",
    period: "Jan 2019 – Jul 2019",
  },
  {
    org: "Samsung",
    role: "LTE 4G Device Engineer",
    period: "Sep 2017 – Jan 2019",
  },
  {
    org: "Huawei",
    role: "Telecom Engineer",
    period: "Jun 2014 – Dec 2014",
  },
];

export const education = [
  { school: "South Dakota School of Mines and Technology", detail: "Graduate studies · 2015 – 2017" },
  { school: "Kathmandu Engineering College", detail: "Bachelor of Engineering · Class of 2012" },
  { school: "Oxford Higher Secondary School", detail: "Higher Secondary · Class of 2007" },
];

export const issueCategories = [
  "Roads & Transport",
  "Drinking Water",
  "Electricity",
  "Health",
  "Education",
  "Corruption / Bribery",
  "Agriculture",
  "Environment & Waste",
  "Other",
];

export const navLinks = [
  { href: "#vision", label: "Vision" },
  { href: "#plans", label: "Plans" },
  { href: "#about", label: "About" },
  { href: "#activities", label: "Activities" },
  { href: "#report", label: "Report an Issue" },
  { href: "#contact", label: "Contact" },
];
