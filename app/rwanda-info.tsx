import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: W } = Dimensions.get("window");

interface InfoSection {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  items: InfoItem[];
}
interface InfoItem {
  label?: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

const SECTIONS: InfoSection[] = [
  {
    id: "facts",
    title: "Quick Facts",
    icon: "flag-outline",
    color: "#7DB068",
    items: [
      { label: "Capital", value: "Kigali" },
      { label: "Official Languages", value: "Kinyarwanda, French, English, Swahili" },
      { label: "Currency", value: "Rwandan Franc (RWF)" },
      { label: "Population", value: "~14 million people" },
      { label: "Area", value: "26,338 km² (smallest in continental Africa)" },
      { label: "Time Zone", value: "Central Africa Time (UTC+2)" },
      { label: "Electricity", value: "230V / Type C & J plugs" },
      { label: "Calling Code", value: "+250" },
      { label: "Internet Domain", value: ".rw" },
      { label: "President", value: "Paul Kagame (since 2000)" },
    ],
  },
  {
    id: "currency",
    title: "Currency & Money",
    icon: "cash-outline",
    color: "#F5C518",
    items: [
      { label: "Currency", value: "Rwandan Franc (RWF)", accent: true },
      { label: "1 USD ≈", value: "1,300 RWF" },
      { label: "1 EUR ≈", value: "1,420 RWF" },
      { label: "1 GBP ≈", value: "1,650 RWF" },
      { label: "ATMs", value: "Widely available in Kigali & major towns (Equity, BK, I&M)" },
      { label: "Cards", value: "Visa & Mastercard accepted at hotels/restaurants in cities" },
      { label: "Budget tip", value: "Budget: $30–60/day | Mid: $80–150/day | Luxury: $200+/day" },
      { label: "Tipping", value: "Not obligatory but appreciated: 5–10% at restaurants" },
      { label: "Mobile Money", value: "MTN MoMo widely used — very convenient" },
    ],
  },
  {
    id: "visa",
    title: "Visa Information",
    icon: "document-text-outline",
    color: "#7DB068",
    items: [
      { label: "Visa on Arrival", value: "Available for ALL nationalities", accent: true },
      { label: "Cost", value: "Free for many African nations; $30–50 USD for others" },
      { label: "Duration", value: "30 days (extendable at Directorate General of Immigration)" },
      { label: "East Africa Visa", value: "Single visa covers Rwanda + Uganda + Kenya ($100 USD)" },
      { label: "Online e-Visa", value: "Available at irembo.gov.rw (recommended)" },
      { label: "Passport validity", value: "Must be valid for at least 6 months on arrival" },
      { label: "Yellow fever vaccine", value: "Required if arriving from endemic countries" },
    ],
  },
  {
    id: "climate",
    title: "Climate & Best Time",
    icon: "partly-sunny-outline",
    color: "#F5A623",
    items: [
      { label: "Climate type", value: "Tropical highland — mild year-round (15–27°C)" },
      { label: "Dry season 1", value: "June – September ⭐ Best for gorilla trekking & safari", accent: true },
      { label: "Short rainy season", value: "October – November (brief afternoon showers)" },
      { label: "Dry season 2", value: "December – January (warm & sunny)" },
      { label: "Long rainy season", value: "February – May (lush green, fewer tourists)" },
      { label: "Kigali avg temp", value: "18–22°C (cool at altitude, warm midday)" },
      { label: "Altitude note", value: "Rwanda sits at 1,600–2,500m — always pack a light jacket" },
    ],
  },
  {
    id: "culture",
    title: "Culture & Customs",
    icon: "people-outline",
    color: "#9B59B6",
    items: [
      { label: "Umuganda", value: "Community work day every last Saturday of the month. Businesses close 7–11am. Visitors are welcome to participate!", accent: true },
      { label: "Greeting", value: "Handshake is standard. Close friends hug or touch cheeks." },
      { label: "Plastic bags", value: "BANNED in Rwanda since 2008. Do not bring them — they'll be confiscated at the airport." },
      { label: "Dress", value: "Modest dress recommended, especially in rural areas and at memorials." },
      { label: "Photography", value: "Always ask permission before photographing people. Never photograph military, police, or government buildings." },
      { label: "Rwandan hospitality", value: "Warmth and generosity are cultural values. Accepting food or drinks offered is polite." },
      { label: "Agaciro", value: "The concept of dignity and self-worth is deeply valued in Rwandan society." },
      { label: "Religion", value: "Predominantly Christian (~93%). Sunday is a rest day for most." },
    ],
  },
  {
    id: "transport",
    title: "Getting Around",
    icon: "car-outline",
    color: "#3498DB",
    items: [
      { label: "Moto-taxis (Motos)", value: "Cheap, fast, everywhere. ~500–1,500 RWF per ride. ALWAYS negotiate before.", accent: true },
      { label: "Taxi cars", value: "More comfortable. Use SafeMotos app or negotiate a rate (2,000–10,000 RWF)." },
      { label: "Bus (Virunga Express, etc.)", value: "For long-distance routes: Kigali–Musanze ~1,500 RWF, comfortable buses." },
      { label: "Tap&Go card", value: "Rwanda's RFID bus card system in Kigali. Top up at kiosks." },
      { label: "Ride apps", value: "Yego, SafeMotos, and Uber available in Kigali." },
      { label: "Car hire", value: "Available in Kigali from $60–100/day. International driving license required." },
      { label: "Kigali Bus", value: "Local city buses with Tap&Go — very cheap (~150–200 RWF per ride)." },
    ],
  },
  {
    id: "food",
    title: "Food & Drink",
    icon: "restaurant-outline",
    color: "#E67E22",
    items: [
      { label: "Staple dish", value: "Ubugari (stiff porridge), Isombe (cassava leaves), Matoke (cooked bananas)", accent: true },
      { label: "Must-try", value: "Brochettes (grilled meat skewers) — you'll find these everywhere" },
      { label: "Local beer", value: "Primus & Mützig (most popular), also try Inyange (local brand)" },
      { label: "Breakfast", value: "Mandazi (fried dough), avocado, eggs, sweet potato" },
      { label: "Milk", value: "Inyange milk is delicious and widely available" },
      { label: "Water", value: "Bottled water recommended. Widely available. Do NOT drink tap water." },
      { label: "Street food", value: "Samosas, fried cassava, roasted corn — all cheap and tasty" },
      { label: "Budget meal", value: "1,000–2,500 RWF at local restaurants" },
      { label: "Mid-range meal", value: "5,000–15,000 RWF at established restaurants" },
    ],
  },
  {
    id: "health",
    title: "Health & Safety",
    icon: "medical-outline",
    color: "#E74C3C",
    items: [
      { label: "Malaria", value: "Risk exists — take prophylaxis (consult your doctor before travel)", accent: true },
      { label: "Vaccines recommended", value: "Hepatitis A, Typhoid, Tetanus, Yellow Fever (if required by origin)" },
      { label: "Safety", value: "Rwanda is one of Africa's safest countries. Violent crime against tourists is rare." },
      { label: "Tap water", value: "Not safe to drink. Use bottled water." },
      { label: "Altitude", value: "Kigali is at 1,600m. Volcanoes park up to 4,500m. Take it slow." },
      { label: "Healthcare", value: "King Faisal Hospital (Kigali) for emergencies. +250 252 582 421" },
      { label: "Insurance", value: "Travel insurance with medical coverage strongly recommended" },
    ],
  },
  {
    id: "emergency",
    title: "Emergency Numbers",
    icon: "call-outline",
    color: "#E74C3C",
    items: [
      { label: "Police", value: "100", accent: true },
      { label: "Fire Brigade", value: "101" },
      { label: "Medical Emergency / Ambulance", value: "912" },
      { label: "Rwanda Tourist Police", value: "+250 788 314 314" },
      { label: "King Faisal Hospital", value: "+250 252 582 421" },
      { label: "International SOS", value: "+27 11 541 1300" },
      { label: "US Embassy (Kigali)", value: "+250 252 596 400" },
      { label: "UK High Commission", value: "+250 252 556 000" },
    ],
  },
  {
    id: "etiquette",
    title: "Do's & Don'ts",
    icon: "checkmark-circle-outline",
    color: "#7DB068",
    items: [
      { label: "✅ DO", value: "Greet people — even strangers passing on the street", accent: true },
      { label: "✅ DO", value: "Participate in Umuganda if you have the chance" },
      { label: "✅ DO", value: "Carry your passport copy at all times" },
      { label: "✅ DO", value: "Negotiate moto-taxi fare BEFORE getting on" },
      { label: "✅ DO", value: "Keep streets clean — Rwanda takes cleanliness seriously" },
      { label: "❌ DON'T", value: "Bring plastic bags (banned and confiscated at the airport)" },
      { label: "❌ DON'T", value: "Photograph military, police, or government buildings" },
      { label: "❌ DON'T", value: "Discuss ethnicity/tribe divisions — deeply sensitive topic" },
      { label: "❌ DON'T", value: "Wear shoes inside many local homes (ask first)" },
      { label: "❌ DON'T", value: "Litter — Rwanda is famously clean and proud of it" },
    ],
  },
];

export default function RwandaInfoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const topPad = Platform.OS === "web" ? 0 : insets.top;

  return (
    <View style={styles.root}>
      {/* Header */}
      <LinearGradient colors={["#1A2416", "#0D1A0A"]} style={[styles.header, { paddingTop: topPad + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={20} color="#FFF" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Rwanda Guide</Text>
          <Text style={styles.headerSub}>Everything you need to know</Text>
        </View>
        <View style={{ width: 38 }} />
      </LinearGradient>

      {/* Hero banner */}
      <LinearGradient
        colors={["#243020", "#1A2416"]}
        style={styles.heroBanner}
      >
        <View style={styles.rwFlag}>
          <View style={[styles.flagStripe, { backgroundColor: "#20603D" }]} />
          <View style={[styles.flagStripe, { backgroundColor: "#FAD201" }]} />
          <View style={[styles.flagStripe, { backgroundColor: "#E5BE01" }]} />
          <View style={styles.flagSun}>
            <Ionicons name="sunny" size={22} color="#E5BE01" />
          </View>
        </View>
        <View style={styles.heroText}>
          <Text style={styles.heroTitle}>🇷🇼 Republic of Rwanda</Text>
          <Text style={styles.heroSub}>"Land of a Thousand Hills" — Pays des Mille Collines</Text>
          <View style={styles.heroBadges}>
            {["Safest in Africa", "Gorilla Capital", "Smart City"].map((b) => (
              <View key={b} style={styles.heroBadge}>
                <Text style={styles.heroBadgeText}>{b}</Text>
              </View>
            ))}
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {SECTIONS.map((sec) => {
          const isOpen = activeSection === sec.id;
          return (
            <View key={sec.id} style={styles.sectionWrap}>
              <Pressable
                style={styles.sectionHeader}
                onPress={() => setActiveSection(isOpen ? null : sec.id)}
              >
                <View style={[styles.sectionIcon, { backgroundColor: `${sec.color}18` }]}>
                  <Ionicons name={sec.icon} size={18} color={sec.color} />
                </View>
                <Text style={styles.sectionTitle}>{sec.title}</Text>
                <Ionicons
                  name={isOpen ? "chevron-up" : "chevron-down"}
                  size={16}
                  color="#8A9E85"
                />
              </Pressable>
              {isOpen && (
                <View style={styles.sectionBody}>
                  {sec.items.map((item, i) => (
                    <View
                      key={i}
                      style={[
                        styles.infoRow,
                        item.accent && styles.infoRowAccent,
                        i < sec.items.length - 1 && styles.infoRowBorder,
                      ]}
                    >
                      {item.label ? (
                        <>
                          <Text style={styles.infoLabel}>{item.label}</Text>
                          <Text style={[styles.infoValue, item.accent && styles.infoValueAccent]} numberOfLines={4}>
                            {item.value}
                          </Text>
                        </>
                      ) : (
                        <Text style={styles.infoFull}>{item.value}</Text>
                      )}
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="heart" size={14} color="#7DB068" />
          <Text style={styles.footerText}>Crafted with love for Rwanda visitors</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0D1A0A" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_400Regular" },

  heroBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#2A3826",
  },
  rwFlag: {
    width: 52,
    height: 36,
    borderRadius: 6,
    overflow: "hidden",
    flexDirection: "column",
    position: "relative",
  },
  flagStripe: { flex: 1, width: "100%" },
  flagSun: { position: "absolute", top: 4, right: 4 },
  heroText: { flex: 1 },
  heroTitle: { fontSize: 14, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold", marginBottom: 3 },
  heroSub: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_400Regular", marginBottom: 8 },
  heroBadges: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  heroBadge: {
    backgroundColor: "rgba(125,176,104,0.12)",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.22)",
  },
  heroBadgeText: { fontSize: 9, color: "#9FCC88", fontFamily: "Inter_600SemiBold" },

  sectionWrap: {
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#1A2416",
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 10,
  },
  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: { flex: 1, fontSize: 14, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },

  sectionBody: { borderTopWidth: 1, borderTopColor: "#2A3826" },
  infoRow: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 10,
  },
  infoRowBorder: { borderBottomWidth: 1, borderBottomColor: "#1E2A1A" },
  infoRowAccent: { backgroundColor: "rgba(125,176,104,0.06)" },
  infoLabel: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_500Medium", width: 110 },
  infoValue: { flex: 1, fontSize: 12, color: "#B8CDB4", fontFamily: "Inter_400Regular", lineHeight: 18 },
  infoValueAccent: { color: "#FFFFFF", fontFamily: "Inter_600SemiBold" },
  infoFull: { flex: 1, fontSize: 12, color: "#B8CDB4", fontFamily: "Inter_400Regular", lineHeight: 18 },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 20,
    marginBottom: 8,
  },
  footerText: { fontSize: 12, color: "#4A6040", fontFamily: "Inter_400Regular" },
});
