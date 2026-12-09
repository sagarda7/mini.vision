/**
 * Fallback activities, shown when Facebook credentials are not configured
 * (or the Facebook API is unreachable).
 * PLACEHOLDER entries — replace with real posts, or set FACEBOOK_PAGE_ID and
 * FACEBOOK_ACCESS_TOKEN in .env to pull posts automatically.
 */
import type { Lang } from "./index";

export type Activity = {
  id: string;
  message: string;
  date: string; // ISO date
  image?: string;
  url: string;
};

const fb = "https://www.facebook.com/mkhanal2";

const posts: { id: string; date: string; message: Record<Lang, string> }[] = [
  {
    id: "a1",
    date: "2026-11-20",
    message: {
      en: "Thank you to everyone who joined today's open town hall in Bharatpur. We listened to more than 60 concerns on roads, drinking water and youth employment. Every issue has been logged and we will publish updates.",
      ne: "आज भरतपुरमा भएको खुला जनसुनुवाइमा सहभागी हुनुहुने सबैलाई धन्यवाद। सडक, खानेपानी र युवा रोजगारीसम्बन्धी ६० भन्दा बढी गुनासा सुनियो। हरेक समस्या दर्ता गरिएको छ र प्रगति सार्वजनिक गरिनेछ।",
    },
  },
  {
    id: "a2",
    date: "2026-11-12",
    message: {
      en: "JCI Geetanagar's youth leadership workshop brought together 80 young people from across Chitwan. The next generation is ready to lead — our job is to open the doors.",
      ne: "जेसीआई गीतानगरको युवा नेतृत्व कार्यशालामा चितवनभरिका ८० युवा सहभागी भए। नयाँ पुस्ता नेतृत्व गर्न तयार छ — हाम्रो काम ढोका खोलिदिनु हो।",
    },
  },
  {
    id: "a3",
    date: "2026-11-05",
    message: {
      en: "District committee meeting of the Rastriya Swotantra Party, Chitwan. We agreed on a transparent, door-to-door campaign plan focused on issues, not slogans.",
      ne: "राष्ट्रिय स्वतन्त्र पार्टी, चितवनको जिल्ला समिति बैठक। नारा होइन, मुद्दामा केन्द्रित पारदर्शी घरदैलो अभियान चलाउने निर्णय गरियो।",
    },
  },
  {
    id: "a4",
    date: "2026-10-28",
    message: {
      en: "Visited farmers in rural Chitwan to understand problems with fertiliser supply and crop prices. Cold storage and direct market access must be a priority.",
      ne: "मल आपूर्ति र बालीको मूल्यसम्बन्धी समस्या बुझ्न ग्रामीण चितवनका किसानहरूसँग भेटघाट। शीत भण्डार र प्रत्यक्ष बजार पहुँच प्राथमिकतामा हुनुपर्छ।",
    },
  },
  {
    id: "a5",
    date: "2026-10-19",
    message: {
      en: "Guest lecture for engineering students on 5G, automation and building technology careers in Nepal. Talent is here — we need the opportunities here too.",
      ne: "इन्जिनियरिङ विद्यार्थीहरूसँग 5G, अटोमेसन र नेपालमै प्रविधि करियर निर्माणबारे अतिथि व्याख्यान। प्रतिभा यहीँ छ — अवसर पनि यहीँ हुनुपर्छ।",
    },
  },
  {
    id: "a6",
    date: "2026-10-10",
    message: {
      en: "Community clean-up along the Narayani riverbank with local volunteers. Clean rivers are a shared responsibility.",
      ne: "स्थानीय स्वयंसेवकसँग नारायणी नदी किनारमा सामुदायिक सरसफाइ। सफा नदी हामी सबैको साझा जिम्मेवारी हो।",
    },
  },
];

export const fallbackActivities = (lang: Lang): Activity[] =>
  posts.map((p) => ({ id: p.id, date: p.date, url: fb, message: p.message[lang] }));
