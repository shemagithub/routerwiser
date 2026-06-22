export interface DestinationDetail {
  id: string;
  name: string;
  location: string;
  region: string;
  category: string;
  rating: number;
  reviews: number;
  distance: string;
  duration: string;
  entryFee: string;
  hours: string;
  bestTime: string;
  description: string;
  highlights: string[];
  tips: string[];
  facts: { label: string; value: string }[];
  nearbyAttractions: string[];
  image: string;
  tags: string[];
  coordinates: { latitude: number; longitude: number };
}

export const DESTINATIONS: DestinationDetail[] = [
  {
    id: "1",
    name: "Richard Kandt Museum",
    location: "Nyarugenge, Kigali",
    region: "Kigali City",
    category: "Museum",
    rating: 4.8,
    reviews: 1240,
    distance: "2.9 km",
    duration: "1-2 hours",
    entryFee: "2,000 RWF (~$1.5 USD)",
    hours: "Mon–Sat: 9:00–17:00, Sun: Closed",
    bestTime: "Morning",
    description:
      "The Richard Kandt Museum is housed in the original residence of Dr. Richard Kandt, the first German Resident of Rwanda who founded Kigali in 1907. The museum blends colonial history with Rwanda's rich natural heritage, featuring exhibits on the country's geology, fauna, and early colonial administration. Walking through its rooms feels like stepping back in time — a must-visit for anyone interested in how modern Rwanda began.",
    highlights: [
      "Original colonial-era architecture preserved beautifully",
      "Exhibits on Rwanda's geology and natural history",
      "Personal belongings of Richard Kandt on display",
      "Beautifully maintained garden with indigenous plants",
      "Rare photographs of early Kigali from the 1900s",
    ],
    tips: [
      "Hire a local guide at the entrance for deeper context (tip: 2,000–5,000 RWF)",
      "Photography is allowed throughout the museum",
      "Best visited in the morning before tour groups arrive",
      "Combine with Kigali City Tour for a full day experience",
    ],
    facts: [
      { label: "Founded", value: "1907 (museum opened 1988)" },
      { label: "Language", value: "Guided tours in English & French" },
      { label: "Accessibility", value: "Wheelchair accessible" },
      { label: "Category", value: "History & Natural Science" },
    ],
    nearbyAttractions: ["Kigali City Market", "Inema Arts Center", "Kimironko Market"],
    image: "kigali",
    tags: ["History", "Culture", "Museum"],
    coordinates: { latitude: -1.9509, longitude: 30.0584 },
  },
  {
    id: "2",
    name: "Kigali Genocide Memorial",
    location: "Gisozi, Kigali",
    region: "Kigali City",
    category: "Memorial",
    rating: 4.9,
    reviews: 3820,
    distance: "5.1 km",
    duration: "2-3 hours",
    entryFee: "Free (donations welcome)",
    hours: "Daily: 8:00–17:00",
    bestTime: "Any time (respectful attire required)",
    description:
      "The Kigali Genocide Memorial is the final resting place of over 250,000 victims of the 1994 Rwandan Genocide. Beyond a burial site, it stands as a powerful educational center with three permanent exhibitions — the history of the genocide, children who were killed, and genocide around the world. This deeply moving memorial is central to Rwanda's commitment to 'Never Again.' Visiting is considered essential to understanding the country's modern identity and remarkable resilience.",
    highlights: [
      "Three permanent exhibitions on the 1994 genocide",
      "Garden of Unity — peaceful memorial garden",
      "Preserved mass graves of 250,000+ victims",
      "Children's Room — tributes to young victims",
      "Documentary screenings on request",
      "World genocide comparative exhibits",
    ],
    tips: [
      "Dress modestly — no shorts or revealing clothing",
      "Photography is NOT permitted inside the exhibition halls",
      "Allow at least 2.5 hours for the full experience",
      "Counselors are available on-site (many visitors find it emotional)",
      "Visit on a weekday morning for fewer crowds",
    ],
    facts: [
      { label: "Victims buried", value: "250,000+" },
      { label: "Year of genocide", value: "April–July 1994" },
      { label: "Duration", value: "100 days" },
      { label: "Language", value: "English & Kinyarwanda" },
    ],
    nearbyAttractions: ["Kacyiru Government Offices", "Union Trade Center"],
    image: "kigali",
    tags: ["History", "Memorial", "Education"],
    coordinates: { latitude: -1.9204, longitude: 30.0615 },
  },
  {
    id: "3",
    name: "Amahoro National Stadium",
    location: "Remera, Kigali",
    region: "Kigali City",
    category: "Landmark",
    rating: 4.3,
    reviews: 890,
    distance: "7.2 km",
    duration: "1-2 hours",
    entryFee: "Varies by event (5,000–50,000 RWF)",
    hours: "Event-based; stadium tours Mon–Fri 9:00–16:00",
    bestTime: "During national events or football matches",
    description:
      "Amahoro — meaning 'Peace' in Kinyarwanda — is Rwanda's largest and most iconic stadium, with a capacity of 45,000. It served as a UN protection site during the 1994 genocide, sheltering thousands of civilians. Today it hosts major football matches, national celebrations, and international events. Attending a match here gives you an electric taste of Rwandan culture, with passionate local fans and affordable local food around the stadium.",
    highlights: [
      "Largest stadium in Rwanda (45,000 capacity)",
      "Historical refuge site during the 1994 genocide",
      "Home of the Rwanda National Football Team (Amavubi)",
      "Hosts the Africa Cup of Nations qualifiers",
      "Surrounded by local food stalls and market culture",
    ],
    tips: [
      "Check the Rwanda Football Federation website for match schedules",
      "Arrive 30 min early on match days for good seats",
      "Local street food around the stadium is delicious and affordable",
      "Stadium tours available on weekdays — book through the ticket office",
    ],
    facts: [
      { label: "Capacity", value: "45,000 seats" },
      { label: "Opened", value: "1987" },
      { label: "Name meaning", value: "Amahoro = Peace" },
      { label: "Teams hosted", value: "APR FC, Rayon Sports, National Team" },
    ],
    nearbyAttractions: ["Remera Bus Terminal", "Kigali Heights Mall", "Kigali Convention Centre"],
    image: "kigali",
    tags: ["Sports", "Landmark", "Culture"],
    coordinates: { latitude: -1.9573, longitude: 30.1028 },
  },
  {
    id: "4",
    name: "Volcanoes National Park",
    location: "Musanze, Northern Province",
    region: "Northern Province",
    category: "Nature",
    rating: 4.9,
    reviews: 5670,
    distance: "115 km from Kigali",
    duration: "Full day (gorilla trek: 3-8 hours)",
    entryFee: "Gorilla permit: $1,500 USD/person",
    hours: "Daily: 5:00–18:00",
    bestTime: "June–September (dry season, less muddy trails)",
    description:
      "Volcanoes National Park is Rwanda's most celebrated wilderness — home to the endangered mountain gorillas immortalized by Dian Fossey in 'Gorillas in the Mist.' The park spans five dormant volcanoes: Karisimbi, Bisoke, Muhabura, Gahinga, and Sabyinyo. A gorilla trekking permit grants you one hour with a gorilla family, an experience visitors describe as life-changing. Beyond gorillas, the park offers golden monkey tracking, Dian Fossey's grave hike, and volcano summit climbs with breathtaking views.",
    highlights: [
      "Mountain gorilla trekking (endangered — fewer than 1,100 remain)",
      "Golden monkey tracking through bamboo forest",
      "Climb Bisoke volcano — stunning crater lake at the summit",
      "Hike to Dian Fossey's grave and Karisoke Research Center",
      "Twin Lakes (Bulera & Ruhondo) scenic viewpoint",
      "Cultural village visits in Musanze",
    ],
    tips: [
      "Book gorilla permits months in advance via RDB (Rwanda Development Board)",
      "Wear long trousers, waterproof boots, and bring a rain jacket",
      "Altitude ranges from 2,400–4,507m — acclimatize first",
      "Porters available to hire at the trailhead (recommended, support local income)",
      "Keep 7m distance from gorillas; no flash photography",
      "Stay 2 nights in Musanze to reduce rush — explore the area",
    ],
    facts: [
      { label: "Area", value: "160 km²" },
      { label: "Altitude", value: "2,400–4,507 m" },
      { label: "Gorilla families", value: "10 habituated groups" },
      { label: "UNESCO site", value: "Part of Virunga Massif" },
    ],
    nearbyAttractions: ["Musanze Caves", "Twin Lakes Bulera & Ruhondo", "Iby'Iwacu Cultural Village"],
    image: "volcanoes",
    tags: ["Wildlife", "Nature", "Adventure"],
    coordinates: { latitude: -1.4938, longitude: 29.6331 },
  },
  {
    id: "5",
    name: "Akagera National Park",
    location: "Eastern Province",
    region: "Eastern Province",
    category: "Nature",
    rating: 4.7,
    reviews: 3210,
    distance: "112 km from Kigali",
    duration: "Full day or overnight",
    entryFee: "15 USD/day (game drive extra)",
    hours: "Daily: 6:00–18:00",
    bestTime: "May–September (dry season)",
    description:
      "Akagera National Park is Rwanda's savanna gem — the only Big Five safari park in the country. After years of rehabilitation, the park now proudly hosts lions (reintroduced 2015), elephants, hippos, Cape buffalo, leopards, and a remarkable 525+ bird species. The Akagera River forms the eastern border with Tanzania, and boat trips reveal massive hippo pods and African fish eagles. A game drive here feels like classic East African safari, but in a smaller, more personal setting.",
    highlights: [
      "Big Five safari — lion, elephant, buffalo, leopard, rhino",
      "Akagera River boat safari — hippos and crocodiles up close",
      "525+ bird species including shoebill stork",
      "Night game drives (book in advance)",
      "Lake Ihema — one of Rwanda's largest lakes",
      "African Adventure Lodges inside the park",
    ],
    tips: [
      "Book game drives with the park lodge for a guide (self-drives also allowed)",
      "Early morning (6:30–9:30am) and late afternoon drives see the most wildlife",
      "Bring binoculars — birdwatching is exceptional",
      "Carry sunscreen, hat, and sufficient water",
      "Staying overnight inside the park is worth it for the experience",
    ],
    facts: [
      { label: "Area", value: "1,122 km²" },
      { label: "Wildlife", value: "Big Five + 525 bird species" },
      { label: "Established", value: "1934 (rehabilitated 2010)" },
      { label: "Border", value: "Tanzania (Akagera River)" },
    ],
    nearbyAttractions: ["Akagera River Lodge", "Rusumo Falls", "Nyagatare Town"],
    image: "akagera",
    tags: ["Wildlife", "Safari", "Nature"],
    coordinates: { latitude: -1.9025, longitude: 30.7517 },
  },
  {
    id: "6",
    name: "Lake Kivu",
    location: "Rubavu / Karongi",
    region: "Western Province",
    category: "Nature",
    rating: 4.8,
    reviews: 4100,
    distance: "160 km from Kigali",
    duration: "Half day to full weekend",
    entryFee: "Free (boat rides: 5,000–30,000 RWF)",
    hours: "Always accessible",
    bestTime: "June–September",
    description:
      "Lake Kivu is one of Africa's Great Lakes, stretching 90 km along Rwanda's western border with the DRC. It's one of the few lakes in the world that sits atop volcanic activity, storing vast reserves of methane and CO₂ deep below the surface (now being harvested for energy!). The beaches at Rubavu (Gisenyi) and Karongi (Kibuye) are some of the most beautiful in East Africa — calm blue waters, lush green hills, and an almost Mediterranean feel. Kayaking, boat trips to islands, and beachside sundowners make this a must.",
    highlights: [
      "Stunning sunset views from Rubavu beach",
      "Kayaking and paddleboarding on calm waters",
      "Boat trips to Napoleon Island (world's largest bat colony)",
      "Visit Kivu Belt — methane energy extraction from the lake",
      "Stroll Rubavu town — vibrant border town with DRC culture",
      "Fresh lake tilapia fish at beachside restaurants",
    ],
    tips: [
      "Rubavu (Gisenyi) side is more tourist-developed; Karongi is more peaceful",
      "Swimming is generally safe — no bilharzia risk unlike many African lakes",
      "Take a boat to Napoleon Island for an unforgettable bat spectacle at dusk",
      "Hire a local fisherman for an early morning lake experience",
      "Best sunset spot: One Love Beach bar in Rubavu",
    ],
    facts: [
      { label: "Area", value: "2,700 km²" },
      { label: "Depth", value: "480 m (max)" },
      { label: "Altitude", value: "1,462 m above sea level" },
      { label: "Unique feature", value: "Methane-rich — used for electricity" },
    ],
    nearbyAttractions: ["Napoleon Island", "Congo Nile Trail", "Karongi (Kibuye)"],
    image: "volcanoes",
    tags: ["Nature", "Beach", "Water Sports"],
    coordinates: { latitude: -1.6829, longitude: 29.3612 },
  },
];

export function getDestination(id: string): DestinationDetail | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}
