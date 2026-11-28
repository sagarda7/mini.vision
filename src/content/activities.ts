/**
 * Fallback activities, shown when Facebook credentials are not configured
 * (or the Facebook API is unreachable).
 * PLACEHOLDER entries — replace with real posts, or set FACEBOOK_PAGE_ID and
 * FACEBOOK_ACCESS_TOKEN in .env to pull posts automatically.
 */
export type Activity = {
  id: string;
  message: string;
  date: string; // ISO date
  image?: string;
  url: string;
};

export const fallbackActivities: Activity[] = [
  {
    id: "a1",
    message:
      "Thank you to everyone who joined today's open town hall in Bharatpur. We listened to more than 60 concerns on roads, drinking water and youth employment. Every issue has been logged and we will publish updates.",
    date: "2026-11-20",
    url: "https://www.facebook.com/mkhanal2",
  },
  {
    id: "a2",
    message:
      "JCI Geetanagar's youth leadership workshop brought together 80 young people from across Chitwan. The next generation is ready to lead — our job is to open the doors.",
    date: "2026-11-12",
    url: "https://www.facebook.com/mkhanal2",
  },
  {
    id: "a3",
    message:
      "District committee meeting of the Rastriya Swotantra Party, Chitwan. We agreed on a transparent, door-to-door campaign plan focused on issues, not slogans.",
    date: "2026-11-05",
    url: "https://www.facebook.com/mkhanal2",
  },
  {
    id: "a4",
    message:
      "Visited farmers in rural Chitwan to understand problems with fertiliser supply and crop prices. Cold storage and direct market access must be a priority.",
    date: "2026-10-28",
    url: "https://www.facebook.com/mkhanal2",
  },
  {
    id: "a5",
    message:
      "Guest lecture for engineering students on 5G, automation and building technology careers in Nepal. Talent is here — we need the opportunities here too.",
    date: "2026-10-19",
    url: "https://www.facebook.com/mkhanal2",
  },
  {
    id: "a6",
    message:
      "Community clean-up along the Narayani riverbank with local volunteers. Clean rivers are a shared responsibility.",
    date: "2026-10-10",
    url: "https://www.facebook.com/mkhanal2",
  },
];
