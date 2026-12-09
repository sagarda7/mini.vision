import "server-only";
import type { Lang } from "@/content";

const messages = {
  en: {
    tooMany: "Too many attempts. Please try again later.",
    contactInvalid: "Please enter your name, a valid email and a message of at least 10 characters.",
    contactFailed: "We couldn't send your message right now. Please email minim.khanal@gmail.com directly.",
    emailInvalid: "Please enter a valid email address.",
    subscribeFailed: "Subscription failed. Please try again shortly.",
    reportInvalid: "Please choose a category, enter the location and describe the problem (15+ characters).",
    reportEmailBad: "That email address doesn't look right.",
    reportNoContact: "Please leave an email or phone number so we can follow up.",
    reportFailed: "We couldn't submit your report. Please email minim.khanal@gmail.com directly.",
  },
  ne: {
    tooMany: "धेरै पटक प्रयास भयो। कृपया केही समयपछि फेरि प्रयास गर्नुहोस्।",
    contactInvalid: "कृपया आफ्नो नाम, सही इमेल र कम्तीमा १० अक्षरको सन्देश लेख्नुहोस्।",
    contactFailed: "अहिले सन्देश पठाउन सकिएन। कृपया सिधै minim.khanal@gmail.com मा इमेल गर्नुहोस्।",
    emailInvalid: "कृपया सही इमेल ठेगाना लेख्नुहोस्।",
    subscribeFailed: "जोडिन सकिएन। कृपया केही बेरपछि फेरि प्रयास गर्नुहोस्।",
    reportInvalid: "कृपया विषय छान्नुहोस्, स्थान लेख्नुहोस् र समस्याको विवरण (कम्तीमा १५ अक्षर) लेख्नुहोस्।",
    reportEmailBad: "इमेल ठेगाना मिलेन।",
    reportNoContact: "फलोअपका लागि कृपया इमेल वा फोन नम्बर छोड्नुहोस्।",
    reportFailed: "उजुरी पठाउन सकिएन। कृपया सिधै minim.khanal@gmail.com मा इमेल गर्नुहोस्।",
  },
} satisfies Record<Lang, Record<string, string>>;

export const msg = (lang: unknown) => (lang === "ne" ? messages.ne : messages.en);
