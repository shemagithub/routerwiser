export interface Phrase {
  english: string;
  kinyarwanda: string;
  pronunciation?: string;
}

export interface PhraseCategory {
  id: string;
  name: string;
  icon: "hand-right-outline" | "restaurant-outline" | "car-outline" | "bag-outline" | "medical-outline" | "calculator-outline" | "bed-outline" | "people-outline";
  phrases: Phrase[];
}

export const PHRASE_CATEGORIES: PhraseCategory[] = [
  {
    id: "greetings",
    name: "Greetings",
    icon: "hand-right-outline",
    phrases: [
      { english: "Hello", kinyarwanda: "Muraho", pronunciation: "moo-RA-ho" },
      { english: "Good morning", kinyarwanda: "Mwaramutse", pronunciation: "mwa-ra-MOO-tse" },
      { english: "Good afternoon / evening", kinyarwanda: "Mwiriwe", pronunciation: "mwi-REE-weh" },
      { english: "Goodbye", kinyarwanda: "Murabaho", pronunciation: "moo-ra-BA-ho" },
      { english: "Thank you", kinyarwanda: "Murakoze", pronunciation: "moo-ra-KO-zeh" },
      { english: "Thank you very much", kinyarwanda: "Murakoze cyane", pronunciation: "moo-ra-KO-zeh chya-neh" },
      { english: "Please", kinyarwanda: "Ndakwinginze", pronunciation: "nda-kwin-GIN-zeh" },
      { english: "Yes", kinyarwanda: "Yego", pronunciation: "YEH-go" },
      { english: "No", kinyarwanda: "Oya", pronunciation: "OH-yah" },
      { english: "How are you?", kinyarwanda: "Amakuru?", pronunciation: "ah-ma-KOO-roo" },
      { english: "I am fine", kinyarwanda: "Ni meza", pronunciation: "nee MEH-zah" },
      { english: "What is your name?", kinyarwanda: "Witwa nde?", pronunciation: "WIT-wa ndeh" },
      { english: "My name is", kinyarwanda: "Nitwa", pronunciation: "NEE-twa" },
      { english: "Where are you from?", kinyarwanda: "Uturuka he?", pronunciation: "oo-too-ROO-ka heh" },
      { english: "Nice to meet you", kinyarwanda: "Nishimiye kukumenya", pronunciation: "ni-shi-MEE-yeh ku-ku-MEH-nyah" },
      { english: "Welcome", kinyarwanda: "Murakaza neza", pronunciation: "moo-ra-KA-za NEH-za" },
      { english: "Sorry / Excuse me", kinyarwanda: "Mbabarira", pronunciation: "mba-ba-REE-ra" },
      { english: "You are welcome", kinyarwanda: "Nta kibazo", pronunciation: "nta ki-BA-zo" },
    ],
  },
  {
    id: "food",
    name: "Food",
    icon: "restaurant-outline",
    phrases: [
      { english: "I am hungry", kinyarwanda: "Nshaka kurya", pronunciation: "nsha-ka KOO-rya" },
      { english: "I am thirsty", kinyarwanda: "Nshaka amazi", pronunciation: "nsha-ka ah-MA-zi" },
      { english: "Water", kinyarwanda: "Amazi", pronunciation: "ah-MA-zi" },
      { english: "Food", kinyarwanda: "Ibiribwa", pronunciation: "i-bi-REE-bwa" },
      { english: "Rice", kinyarwanda: "Umuceri", pronunciation: "oo-mu-CHEH-ri" },
      { english: "Beans", kinyarwanda: "Ibishyimbo", pronunciation: "i-bi-SHYIM-bo" },
      { english: "Bread", kinyarwanda: "Umugati", pronunciation: "oo-mu-GA-ti" },
      { english: "Chicken", kinyarwanda: "Inkoko", pronunciation: "in-KO-ko" },
      { english: "Meat", kinyarwanda: "Inyama", pronunciation: "in-YA-ma" },
      { english: "Vegetables", kinyarwanda: "Imboga", pronunciation: "im-BO-ga" },
      { english: "Banana", kinyarwanda: "Igitoki", pronunciation: "i-gi-TO-ki" },
      { english: "Tea", kinyarwanda: "Icyayi", pronunciation: "i-CHA-yi" },
      { english: "Beer", kinyarwanda: "Inzoga", pronunciation: "in-ZO-ga" },
      { english: "Delicious!", kinyarwanda: "Biranyoye!", pronunciation: "bi-ra-NYO-ye" },
      { english: "The bill please", kinyarwanda: "Sangiza fagitire", pronunciation: "san-GI-za fa-gi-TEE-re" },
      { english: "Where is the restaurant?", kinyarwanda: "Resitora iri he?", pronunciation: "re-si-TO-ra ee-ri heh" },
      { english: "I do not eat meat", kinyarwanda: "Sinrya inyama", pronunciation: "sin-RYA in-YA-ma" },
    ],
  },
  {
    id: "transport",
    name: "Transport",
    icon: "car-outline",
    phrases: [
      { english: "Where is the bus station?", kinyarwanda: "Ahagarara imodoka iri he?", pronunciation: "a-ha-ga-RA-ra i-mo-DO-ka" },
      { english: "How much to go to Kigali?", kinyarwanda: "Ni angahe kujya Kigali?", pronunciation: "ni an-GA-heh KOO-jya Ki-GA-li" },
      { english: "Take me to the airport", kinyarwanda: "Ngendere ku kibuga", pronunciation: "ngen-DE-re ku ki-BU-ga" },
      { english: "Stop here", kinyarwanda: "Hagarara hano", pronunciation: "ha-ga-RA-ra HA-no" },
      { english: "Go straight", kinyarwanda: "Komeza imbere", pronunciation: "ko-MEH-za im-BE-re" },
      { english: "Turn left", kinyarwanda: "Hinduka ibumoso", pronunciation: "hin-DU-ka i-bu-MO-so" },
      { english: "Turn right", kinyarwanda: "Hinduka iburyo", pronunciation: "hin-DU-ka i-BU-ryo" },
      { english: "Airport", kinyarwanda: "Ikibuga cy'indege", pronunciation: "i-ki-BU-ga chin-DEH-geh" },
      { english: "Bus", kinyarwanda: "Bisi", pronunciation: "BEE-si" },
      { english: "Taxi", kinyarwanda: "Tagisi", pronunciation: "ta-GEE-si" },
      { english: "Motorcycle taxi (moto)", kinyarwanda: "Moto", pronunciation: "MO-to" },
      { english: "I am lost", kinyarwanda: "Nabuze inzira", pronunciation: "na-BOO-ze in-ZEE-ra" },
      { english: "Where is the hotel?", kinyarwanda: "Hoteli iri he?", pronunciation: "ho-TEH-li ee-ri heh" },
    ],
  },
  {
    id: "shopping",
    name: "Shopping",
    icon: "bag-outline",
    phrases: [
      { english: "How much is this?", kinyarwanda: "Ibi bigura angahe?", pronunciation: "ee-bi bi-GU-ra an-GA-heh" },
      { english: "That is too expensive", kinyarwanda: "Bireze cyane", pronunciation: "bi-REH-ze chya-neh" },
      { english: "Can you reduce the price?", kinyarwanda: "Ushobora kugabanya?", pronunciation: "u-sho-BO-ra ku-ga-BA-nya" },
      { english: "I want to buy this", kinyarwanda: "Nshaka kugura ibi", pronunciation: "nsha-ka ku-GU-ra ee-bi" },
      { english: "I am just looking", kinyarwanda: "Ngerageza gusa", pronunciation: "nge-ra-GEH-za GU-sa" },
      { english: "Money", kinyarwanda: "Amafaranga", pronunciation: "a-ma-fa-RAN-ga" },
      { english: "Cheap", kinyarwanda: "Birahendutse", pronunciation: "bi-ra-hen-DU-tse" },
      { english: "Market", kinyarwanda: "Isoko", pronunciation: "i-SO-ko" },
      { english: "Do you accept cards?", kinyarwanda: "Mukiraho ikarita?", pronunciation: "mu-ki-RA-ho i-ka-REE-ta" },
    ],
  },
  {
    id: "emergency",
    name: "Emergency",
    icon: "medical-outline",
    phrases: [
      { english: "Help!", kinyarwanda: "Fungura!", pronunciation: "fun-GU-ra" },
      { english: "I need a doctor", kinyarwanda: "Ndagomba muganga", pronunciation: "nda-GOM-ba mu-GAN-ga" },
      { english: "Call the police", kinyarwanda: "Hamagara polisi", pronunciation: "ha-ma-GA-ra po-LEE-si" },
      { english: "Call an ambulance", kinyarwanda: "Hamagara ambulance", pronunciation: "ha-ma-GA-ra am-bu-LAN-ce" },
      { english: "I am sick", kinyarwanda: "Ndwaye", pronunciation: "nDWA-yeh" },
      { english: "I have been robbed", kinyarwanda: "Nyanganwe", pronunciation: "nyaN-GAN-weh" },
      { english: "I am allergic to", kinyarwanda: "Nifitemo aleriji ya", pronunciation: "ni-fi-TEH-mo a-leh-REE-ji ya" },
      { english: "Hospital", kinyarwanda: "Ibitaro", pronunciation: "i-bi-TA-ro" },
      { english: "Pharmacy", kinyarwanda: "Farumasi", pronunciation: "fa-ru-MA-si" },
      { english: "Police station", kinyarwanda: "Polisi", pronunciation: "po-LEE-si" },
    ],
  },
  {
    id: "numbers",
    name: "Numbers",
    icon: "calculator-outline",
    phrases: [
      { english: "One (1)", kinyarwanda: "Imwe", pronunciation: "IM-weh" },
      { english: "Two (2)", kinyarwanda: "Ebyiri", pronunciation: "e-BYEE-ri" },
      { english: "Three (3)", kinyarwanda: "Eshatu", pronunciation: "e-SHA-tu" },
      { english: "Four (4)", kinyarwanda: "Ine", pronunciation: "EE-neh" },
      { english: "Five (5)", kinyarwanda: "Eshanu", pronunciation: "e-SHA-nu" },
      { english: "Six (6)", kinyarwanda: "Gatandatu", pronunciation: "ga-tan-DA-tu" },
      { english: "Seven (7)", kinyarwanda: "Indwi", pronunciation: "in-DWEE" },
      { english: "Eight (8)", kinyarwanda: "Umunani", pronunciation: "u-mu-NA-ni" },
      { english: "Nine (9)", kinyarwanda: "Icyenda", pronunciation: "i-CHEN-da" },
      { english: "Ten (10)", kinyarwanda: "Icumi", pronunciation: "i-CU-mi" },
      { english: "One hundred (100)", kinyarwanda: "Ijana", pronunciation: "i-JA-na" },
      { english: "One thousand (1,000)", kinyarwanda: "Igihumbi", pronunciation: "i-gi-HUM-bi" },
    ],
  },
  {
    id: "accommodation",
    name: "Hotel",
    icon: "bed-outline",
    phrases: [
      { english: "I have a reservation", kinyarwanda: "Nabyandikishije", pronunciation: "na-byan-di-ki-SHEE-je" },
      { english: "Do you have rooms available?", kinyarwanda: "Mufite ibibanza?", pronunciation: "mu-FI-te i-bi-BAN-za" },
      { english: "Room", kinyarwanda: "Icumbi", pronunciation: "i-CUM-bi" },
      { english: "Key", kinyarwanda: "Urufunguzo", pronunciation: "u-ru-fun-GU-zo" },
      { english: "Check out", kinyarwanda: "Gusohoka", pronunciation: "gu-so-HO-ka" },
      { english: "Breakfast included?", kinyarwanda: "Ifunguro ni ryo?", pronunciation: "i-fun-GU-ro ni ryo" },
      { english: "Hot water", kinyarwanda: "Amazi ashyushye", pronunciation: "a-MA-zi a-SHYU-shye" },
      { english: "Wifi password", kinyarwanda: "Ijambo ry'ibanga", pronunciation: "i-JAM-bo ryi-BAN-ga" },
      { english: "Towel", kinyarwanda: "Ubwitonzi", pronunciation: "ub-wi-TON-zi" },
    ],
  },
  {
    id: "social",
    name: "Social",
    icon: "people-outline",
    phrases: [
      { english: "Cheers!", kinyarwanda: "Nziza!", pronunciation: "nZEE-za" },
      { english: "Happy birthday!", kinyarwanda: "Isabukuru nziza!", pronunciation: "i-sa-bu-KU-ru nZEE-za" },
      { english: "Congratulations!", kinyarwanda: "Urabyishimiye!", pronunciation: "u-ra-byi-shi-MEE-ye" },
      { english: "I love Rwanda", kinyarwanda: "Ndagukunda Rwanda", pronunciation: "nda-gu-KUN-da" },
      { english: "This is beautiful", kinyarwanda: "Ni byiza cyane", pronunciation: "ni BYEE-za chya-neh" },
      { english: "Peace", kinyarwanda: "Amahoro", pronunciation: "a-ma-HO-ro" },
      { english: "Unity", kinyarwanda: "Ubumwe", pronunciation: "u-BUM-weh" },
      { english: "Strength", kinyarwanda: "Imbaraga", pronunciation: "im-ba-RA-ga" },
    ],
  },
];

export function buildDictionary() {
  const enToRw: Record<string, string> = {};
  const rwToEn: Record<string, string> = {};
  for (const cat of PHRASE_CATEGORIES) {
    for (const p of cat.phrases) {
      enToRw[p.english.toLowerCase()] = p.kinyarwanda;
      rwToEn[p.kinyarwanda.toLowerCase()] = p.english;
    }
  }
  return { enToRw, rwToEn };
}

export function translatePhrase(text: string, direction: "en-rw" | "rw-en"): string | null {
  const { enToRw, rwToEn } = buildDictionary();
  const key = text.trim().toLowerCase();
  if (direction === "en-rw") return enToRw[key] ?? null;
  return rwToEn[key] ?? null;
}
