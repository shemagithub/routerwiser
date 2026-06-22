import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";

const CATEGORIES = ["All", "Popular", "History", "Nature", "Culture"];

const DESTINATIONS = [
  { id: "1", name: "Richard Kandt Museum", location: "Kigali City", distance: "2.9 km", rating: 4.8, category: "History", image: require("@/assets/images/kigali.png") },
  { id: "2", name: "Kigali Genocide Memorial", location: "Gasabo, Kigali", distance: "5.1 km", rating: 4.9, category: "History", image: require("@/assets/images/kigali.png") },
  { id: "3", name: "Amahoro National Stadium", location: "Remera, Kigali", distance: "7.2 km", rating: 4.3, category: "Culture", image: require("@/assets/images/kigali.png") },
  { id: "4", name: "Volcanoes National Park", location: "Musanze", distance: "115 km", rating: 4.9, category: "Nature", image: require("@/assets/images/volcanoes.png") },
  { id: "5", name: "Akagera National Park", location: "Eastern Province", distance: "112 km", rating: 4.7, category: "Nature", image: require("@/assets/images/akagera.png") },
  { id: "6", name: "Lake Kivu", location: "Rubavu / Karongi", distance: "160 km", rating: 4.8, category: "Nature", image: require("@/assets/images/volcanoes.png") },
];

const QUICK_FACTS = [
  { icon: "flag-outline" as const, label: "Capital", value: "Kigali" },
  { icon: "cash-outline" as const, label: "Currency", value: "RWF" },
  { icon: "language-outline" as const, label: "Language", value: "Kinyarwanda" },
  { icon: "thermometer-outline" as const, label: "Climate", value: "Mild / 18–27°C" },
];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? DESTINATIONS
    : DESTINATIONS.filter((d) => d.category === activeCategory);

  return (
    <View style={styles.root}>
      {/* Header */}
      <LinearGradient colors={["#0D1A0A", "#1A2416"]} style={[styles.header, { paddingTop: topPad + 8 }]}>
        <View style={styles.headerRow}>
          <View style={styles.logoRow}>
            <Image source={require("@/assets/images/icon.png")} style={styles.headerIcon} resizeMode="contain" />
            <Text style={styles.logoText}>ROUTEWISE</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={20} color="#FFF" />
            </Pressable>
            <Pressable style={styles.iconBtn}>
              <Ionicons name="search-outline" size={20} color="#FFF" />
            </Pressable>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              style={[styles.catBtn, activeCategory === cat && styles.catBtnActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>{cat}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom, 34) + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome banner */}
        <View style={styles.welcomeBanner}>
          <LinearGradient colors={["#243020", "#1E2C1A"]} style={styles.welcomeGrad}>
            <View style={styles.welcomeLeft}>
              <Text style={styles.welcomeGreet}>Welcome, Traveler! 🌍</Text>
              <Text style={styles.welcomeName}>{user?.name ?? "Explorer"}</Text>
              <View style={styles.locationPill}>
                <Ionicons name="location" size={12} color="#7DB068" />
                <Text style={styles.locationPillText}>Kigali, Rwanda</Text>
              </View>
            </View>
            <View style={styles.avatarCircle}>
              <Ionicons name="person" size={28} color="#7DB068" />
            </View>
          </LinearGradient>
        </View>

        {/* Rwanda Guide banner */}
        <Pressable style={styles.guideBanner} onPress={() => router.push("/rwanda-info")}>
          <LinearGradient colors={["#1E3A1E", "#243020"]} style={styles.guideBannerInner}>
            <View style={styles.guideLeft}>
              <View style={styles.guideBadge}>
                <Text style={styles.guideBadgeText}>ESSENTIAL</Text>
              </View>
              <Text style={styles.guideTitle}>Rwanda Travel Guide</Text>
              <Text style={styles.guideSub}>Visa info, culture, emergency numbers, tips & more</Text>
            </View>
            <View style={styles.guideIconWrap}>
              <Text style={styles.guideFlag}>🇷🇼</Text>
              <Ionicons name="chevron-forward" size={16} color="#7DB068" />
            </View>
          </LinearGradient>
        </Pressable>

        {/* Quick facts strip */}
        <View style={styles.quickFacts}>
          {QUICK_FACTS.map((f) => (
            <View key={f.label} style={styles.quickFactItem}>
              <Ionicons name={f.icon} size={16} color="#7DB068" />
              <Text style={styles.quickFactLabel}>{f.label}</Text>
              <Text style={styles.quickFactValue}>{f.value}</Text>
            </View>
          ))}
        </View>

        {/* Section header */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {activeCategory === "All" ? "All Destinations" : activeCategory}
          </Text>
          <Text style={styles.sectionSub}>{filtered.length} places to discover</Text>
        </View>

        {/* Destination cards */}
        {filtered.map((dest) => (
          <Pressable
            key={dest.id}
            style={({ pressed }) => [styles.destCard, pressed && { opacity: 0.88 }]}
            onPress={() => router.push(`/destination/${dest.id}`)}
          >
            <Image source={dest.image} style={styles.destImage} resizeMode="cover" />
            <LinearGradient colors={["transparent", "rgba(10,20,8,0.95)"]} style={styles.destGrad} />

            {/* Category tag */}
            <View style={styles.destCatTag}>
              <Text style={styles.destCatTagText}>{dest.category}</Text>
            </View>

            <View style={styles.destInfo}>
              <View style={styles.destLeft}>
                <Text style={styles.destName}>{dest.name}</Text>
                <View style={styles.destMeta}>
                  <Ionicons name="location-outline" size={12} color="#8A9E85" />
                  <Text style={styles.destLocation}>{dest.location}</Text>
                  <Text style={styles.destDot}>·</Text>
                  <Text style={styles.destDist}>{dest.distance}</Text>
                </View>
              </View>
              <View style={styles.destRight}>
                <View style={styles.ratingBadge}>
                  <Ionicons name="star" size={11} color="#7DB068" />
                  <Text style={styles.ratingText}>{dest.rating}</Text>
                </View>
                <View style={styles.arrowBtn}>
                  <Ionicons name="arrow-forward" size={12} color="#1A2416" />
                </View>
              </View>
            </View>
          </Pressable>
        ))}

        {/* Kinyarwanda learn promo */}
        <Pressable style={styles.learnBanner} onPress={() => router.push("/(tabs)/learn")}>
          <LinearGradient colors={["#1A2C18", "#243020"]} style={styles.learnBannerInner}>
            <View style={styles.learnIcon}>
              <Ionicons name="language-outline" size={24} color="#7DB068" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.learnTitle}>Learn Kinyarwanda</Text>
              <Text style={styles.learnSub}>Quiz + Translator — connect with locals</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#7DB068" />
          </LinearGradient>
        </Pressable>

        {/* Region spotlight */}
        <View style={styles.spotlightSection}>
          <View style={styles.spotlightLabel}>
            <View style={styles.spotlightDot} />
            <Text style={styles.spotlightLabelText}>REGION SPOTLIGHT</Text>
          </View>
          <Text style={styles.spotlightTitle}>Kigali — Heart of Rwanda</Text>
          <Text style={styles.spotlightBody}>
            One of Africa's cleanest and safest cities, Kigali spans a chain of hills
            offering vibrant culture, powerful history, and modern innovation.
            Known globally for its transformation after 1994, Kigali is a symbol of
            Rwanda's resilience and ambition.
          </Text>
          <View style={styles.spotlightStats}>
            {[
              { val: "1.6M", label: "Population" },
              { val: "1,567m", label: "Altitude" },
              { val: "UTC+2", label: "Timezone" },
            ].map((s) => (
              <View key={s.label} style={styles.spotlightStat}>
                <Text style={styles.spotlightStatVal}>{s.val}</Text>
                <Text style={styles.spotlightStatLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0D1A0A" },
  header: { paddingHorizontal: 20, paddingBottom: 14 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  headerIcon: { width: 28, height: 28 },
  logoText: { fontSize: 16, fontWeight: "800", color: "#FFF", fontFamily: "Inter_700Bold", letterSpacing: 3 },
  headerActions: { flexDirection: "row", gap: 8 },
  iconBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  catBtn: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.06)" },
  catBtnActive: { backgroundColor: "#7DB068" },
  catText: { fontSize: 13, color: "#8A9E85", fontFamily: "Inter_500Medium" },
  catTextActive: { color: "#1A2416", fontWeight: "700" },

  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 14, gap: 12 },

  welcomeBanner: { borderRadius: 18, overflow: "hidden" },
  welcomeGrad: { padding: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  welcomeLeft: { gap: 4 },
  welcomeGreet: { fontSize: 13, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  welcomeName: { fontSize: 20, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold", textTransform: "capitalize" },
  locationPill: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "rgba(125,176,104,0.15)", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, alignSelf: "flex-start", marginTop: 4 },
  locationPillText: { fontSize: 11, color: "#7DB068", fontFamily: "Inter_500Medium" },
  avatarCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(125,176,104,0.15)", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "rgba(125,176,104,0.3)" },

  guideBanner: { borderRadius: 16, overflow: "hidden" },
  guideBannerInner: { padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderWidth: 1, borderColor: "rgba(125,176,104,0.2)", borderRadius: 16 },
  guideLeft: { flex: 1, gap: 4 },
  guideBadge: { backgroundColor: "rgba(125,176,104,0.15)", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: "flex-start", borderWidth: 1, borderColor: "rgba(125,176,104,0.25)" },
  guideBadgeText: { fontSize: 9, color: "#9FCC88", fontFamily: "Inter_700Bold", letterSpacing: 1.2 },
  guideTitle: { fontSize: 16, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },
  guideSub: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  guideIconWrap: { flexDirection: "row", alignItems: "center", gap: 6 },
  guideFlag: { fontSize: 28 },

  quickFacts: { flexDirection: "row", backgroundColor: "#1A2416", borderRadius: 14, borderWidth: 1, borderColor: "#2A3826", overflow: "hidden" },
  quickFactItem: { flex: 1, alignItems: "center", paddingVertical: 12, gap: 3, borderRightWidth: 1, borderRightColor: "#2A3826" },
  quickFactLabel: { fontSize: 9, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  quickFactValue: { fontSize: 10, color: "#FFF", fontFamily: "Inter_600SemiBold", textAlign: "center" },

  section: { gap: 2 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },
  sectionSub: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_400Regular" },

  destCard: { borderRadius: 18, overflow: "hidden", height: 168, backgroundColor: "#243020" },
  destImage: { ...StyleSheet.absoluteFillObject },
  destGrad: { ...StyleSheet.absoluteFillObject },
  destCatTag: { position: "absolute", top: 12, left: 12, backgroundColor: "rgba(26,36,22,0.8)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: "rgba(125,176,104,0.25)" },
  destCatTagText: { fontSize: 10, color: "#9FCC88", fontFamily: "Inter_600SemiBold" },
  destInfo: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", padding: 14 },
  destLeft: { flex: 1, gap: 4 },
  destName: { fontSize: 16, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },
  destMeta: { flexDirection: "row", alignItems: "center", gap: 4 },
  destLocation: { fontSize: 12, color: "#C8DEBC", fontFamily: "Inter_400Regular" },
  destDot: { color: "#8A9E85", fontSize: 12 },
  destDist: { fontSize: 12, color: "#8A9E85" },
  destRight: { gap: 6, alignItems: "flex-end" },
  ratingBadge: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "rgba(125,176,104,0.2)", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: "rgba(125,176,104,0.3)" },
  ratingText: { fontSize: 12, color: "#7DB068", fontFamily: "Inter_600SemiBold" },
  arrowBtn: { width: 26, height: 26, borderRadius: 13, backgroundColor: "#7DB068", alignItems: "center", justifyContent: "center" },

  learnBanner: { borderRadius: 14, overflow: "hidden" },
  learnBannerInner: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12, borderWidth: 1, borderColor: "#2A3826", borderRadius: 14 },
  learnIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: "rgba(125,176,104,0.12)", alignItems: "center", justifyContent: "center" },
  learnTitle: { fontSize: 15, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },
  learnSub: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_400Regular", marginTop: 2 },

  spotlightSection: { backgroundColor: "#1A2416", borderRadius: 18, padding: 20, gap: 10, borderWidth: 1, borderColor: "#2A3826" },
  spotlightLabel: { flexDirection: "row", alignItems: "center", gap: 6 },
  spotlightDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#7DB068" },
  spotlightLabelText: { fontSize: 11, color: "#7DB068", fontFamily: "Inter_600SemiBold", letterSpacing: 1.5 },
  spotlightTitle: { fontSize: 20, fontWeight: "800", color: "#FFF", fontFamily: "Inter_700Bold" },
  spotlightBody: { fontSize: 14, color: "#8A9E85", fontFamily: "Inter_400Regular", lineHeight: 22 },
  spotlightStats: { flexDirection: "row", borderTopWidth: 1, borderTopColor: "#2A3826", paddingTop: 12, marginTop: 2 },
  spotlightStat: { flex: 1, alignItems: "center" },
  spotlightStatVal: { fontSize: 18, fontWeight: "800", color: "#7DB068", fontFamily: "Inter_700Bold" },
  spotlightStatLabel: { fontSize: 10, color: "#8A9E85", fontFamily: "Inter_400Regular", marginTop: 2 },
});
