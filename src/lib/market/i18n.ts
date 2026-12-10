import { useMarket } from "@/lib/market/store";

export type Lang = "en" | "hi";

const DICT = {
  en: {
    marketplace: "Marketplace",
    realEstate: "Real Estate",
    agency: "Agency",
    premium: "Premium",
    admin: "Admin",
    postAd: "Post ad",
    sell: "Sell",
    chats: "Chats",
    account: "Account",
    market: "Market",
    estate: "Estate",
    selectLocation: "Select location",
    majorCities: "Major cities",
    heroTag: "Trusted commerce · Real estate · Partner network",
    heroTitle: "Buy, sell, lease, and source across India with verified local trust.",
    heroBody:
      "Pre-owned goods, geo-located properties, authorized Falcon Agency inspections, and priority memberships in one unified platform.",
    searchPlaceholder: "Search mobiles, 2 BHK flats, SUVs, laptops in",
    advancedSearch: "Advanced search",
    browseCategories: "Browse categories",
    allIndiaCatalog: "All India catalog",
    featuredInspected: "Featured & agency-inspected",
    boostAd: "Boost an ad",
    freshAcrossIndia: "Fresh across India",
    freshIn: "Fresh in",
    availableOtherCities: "Available across other cities",
    noAdsCity: "No active ads in this city yet.",
    exploreMap: "Explore real estate map",
    verified: "Verified",
    featured: "Featured",
    sold: "Sold",
    saved: "Saved",
    myAds: "My Ads",
    messages: "Messages",
    cart: "Cart",
    signOut: "Sign out",
    signIn: "Sign in",
    languageTitle: "Preferred interface language",
    languageSaved: "Saved to your account preferences.",
  },
  hi: {
    marketplace: "बाज़ार",
    realEstate: "रियल एस्टेट",
    agency: "एजेंसी",
    premium: "प्रीमियम",
    admin: "एडमिन",
    postAd: "विज्ञापन दें",
    sell: "बेचें",
    chats: "चैट",
    account: "खाता",
    market: "बाज़ार",
    estate: "प्रॉपर्टी",
    selectLocation: "शहर चुनें",
    majorCities: "प्रमुख शहर",
    heroTag: "भरोसेमंद कॉमर्स · रियल एस्टेट · पार्टनर नेटवर्क",
    heroTitle: "भारत भर में स्थानीय भरोसे के साथ खरीदें, बेचें, किराए पर लें और सोर्स करें।",
    heroBody:
      "सेकंड-हैंड सामान, मानचित्र पर प्रॉपर्टी खोज, फाल्कन एजेंसी निरीक्षण और प्रीमियम सदस्यताएँ एक ही मंच पर।",
    searchPlaceholder: "मोबाइल, 2 BHK फ्लैट, कार या लैपटॉप खोजें —",
    advancedSearch: "उन्नत खोज",
    browseCategories: "श्रेणियाँ देखें",
    allIndiaCatalog: "पूरे भारत का कैटलॉग",
    featuredInspected: "फीचर्ड और एजेंसी-प्रमाणित",
    boostAd: "विज्ञापन बूस्ट करें",
    freshAcrossIndia: "पूरे भारत से नए विज्ञापन",
    freshIn: "ताज़ा विज्ञापन —",
    availableOtherCities: "अन्य शहरों में उपलब्ध",
    noAdsCity: "इस शहर में अभी कोई सक्रिय विज्ञापन नहीं है।",
    exploreMap: "मानचित्र पर प्रॉपर्टी देखें",
    verified: "सत्यापित",
    featured: "फीचर्ड",
    sold: "बिक गया",
    saved: "सहेजे गए",
    myAds: "मेरे विज्ञापन",
    messages: "संदेश",
    cart: "कार्ट",
    signOut: "साइन आउट",
    signIn: "साइन इन",
    languageTitle: "इंटरफ़ेस की पसंदीदा भाषा",
    languageSaved: "आपकी खाता प्राथमिकताओं में सहेजा गया।",
  },
} as const;

export type TranslationKey = keyof typeof DICT.en;

export function translate(lang: Lang, key: TranslationKey): string {
  return DICT[lang]?.[key] ?? DICT.en[key];
}

export function useT() {
  const lang = useMarket((s) => s.language);
  return {
    lang,
    t: (key: TranslationKey) => translate(lang, key),
  };
}
