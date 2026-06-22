import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getDestination } from "@/data/destinations";

const { width: W } = Dimensions.get("window");

const IMAGES: Record<string, ReturnType<typeof require>> = {
  kigali: require("@/assets/images/kigali.png"),
  volcanoes: require("@/assets/images/volcanoes.png"),
  akagera: require("@/assets/images/akagera.png"),
};

export default function DestinationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [saved, setSaved] = useState(false);
  const dest = getDestination(id ?? "1");

  if (!dest) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Destination not found</Text>
      </View>
    );
  }

  const topPad = Platform.OS === "web" ? 0 : insets.top;

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Hero image */}
        <View style={styles.heroWrap}>
          <Image
            source={IMAGES[dest.image] ?? IMAGES.kigali}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(10,20,8,0.95)"]}
            style={styles.heroGradient}
          />

          {/* Back + Save buttons */}
          <View style={[styles.heroButtons, { top: topPad + 12 }]}>
            <Pressable onPress={() => router.back()} style={styles.heroBtn}>
              <Ionicons name="chevron-back" size={20} color="#FFF" />
            </Pressable>
            <Pressable onPress={() => setSaved(!saved)} style={styles.heroBtn}>
              <Ionicons
                name={saved ? "bookmark" : "bookmark-outline"}
                size={20}
                color={saved ? "#7DB068" : "#FFF"}
              />
            </Pressable>
          </View>

          {/* Category badge */}
          <View style={styles.heroCatBadge}>
            <Ionicons name="leaf-outline" size={11} color="#7DB068" />
            <Text style={styles.heroCatText}>{dest.category}</Text>
          </View>

          {/* Hero title overlay */}
          <View style={styles.heroTitle}>
            <Text style={styles.heroName}>{dest.name}</Text>
            <View style={styles.heroMeta}>
              <Ionicons name="location-outline" size={13} color="#9FCC88" />
              <Text style={styles.heroLocation}>{dest.location}</Text>
            </View>
            <View style={styles.heroStats}>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={13} color="#F5C518" />
                <Text style={styles.ratingVal}>{dest.rating}</Text>
                <Text style={styles.ratingCnt}>({dest.reviews.toLocaleString()} reviews)</Text>
              </View>
              <View style={styles.distRow}>
                <Ionicons name="navigate-outline" size={12} color="#8A9E85" />
                <Text style={styles.distText}>{dest.distance}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick facts strip */}
        <View style={styles.quickFacts}>
          {[
            { icon: "time-outline" as const, label: "Duration", val: dest.duration },
            { icon: "cash-outline" as const, label: "Entry", val: dest.entryFee },
            { icon: "sunny-outline" as const, label: "Best Time", val: dest.bestTime },
          ].map((f) => (
            <View key={f.label} style={styles.factItem}>
              <Ionicons name={f.icon} size={18} color="#7DB068" />
              <Text style={styles.factLabel}>{f.label}</Text>
              <Text style={styles.factVal} numberOfLines={2}>{f.val}</Text>
            </View>
          ))}
        </View>

        <View style={styles.body}>
          {/* Tags */}
          <View style={styles.tagRow}>
            {dest.tags.map((t) => (
              <View key={t} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <Section title="About">
            <Text style={styles.desc}>{dest.description}</Text>
          </Section>

          {/* Hours */}
          <Section title="Opening Hours">
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={15} color="#7DB068" />
              <Text style={styles.infoText}>{dest.hours}</Text>
            </View>
          </Section>

          {/* Highlights */}
          <Section title="Highlights">
            {dest.highlights.map((h, i) => (
              <View key={i} style={styles.bulletRow}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>{h}</Text>
              </View>
            ))}
          </Section>

          {/* Practical info */}
          <Section title="Practical Info">
            {dest.facts.map((f) => (
              <View key={f.label} style={styles.practRow}>
                <Text style={styles.practLabel}>{f.label}</Text>
                <Text style={styles.practVal}>{f.value}</Text>
              </View>
            ))}
          </Section>

          {/* Tips */}
          <Section title="Visitor Tips">
            {dest.tips.map((t, i) => (
              <View key={i} style={styles.tipRow}>
                <View style={styles.tipNum}>
                  <Text style={styles.tipNumText}>{i + 1}</Text>
                </View>
                <Text style={styles.tipText}>{t}</Text>
              </View>
            ))}
          </Section>

          {/* Nearby */}
          <Section title="Nearby Attractions">
            <View style={styles.nearbyRow}>
              {dest.nearbyAttractions.map((n) => (
                <View key={n} style={styles.nearbyChip}>
                  <Ionicons name="location-outline" size={11} color="#7DB068" />
                  <Text style={styles.nearbyText}>{n}</Text>
                </View>
              ))}
            </View>
          </Section>
        </View>
      </ScrollView>

      {/* CTA bar */}
      <View style={[styles.ctaBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={styles.ctaInfo}>
          <Text style={styles.ctaFee}>{dest.entryFee}</Text>
          <Text style={styles.ctaFeeLabel}>per person</Text>
        </View>
        <Pressable style={styles.ctaBtn}>
          <Ionicons name="map-outline" size={16} color="#1A2416" />
          <Text style={styles.ctaBtnText}>Get Directions</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0D1A0A" },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#0D1A0A" },
  notFoundText: { color: "#FFF", fontFamily: "Inter_500Medium" },

  heroWrap: { width: W, height: 340, position: "relative" },
  heroImage: { width: W, height: 340 },
  heroGradient: { ...StyleSheet.absoluteFillObject },
  heroButtons: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  heroBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroCatBadge: {
    position: "absolute",
    top: 56,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(125,176,104,0.18)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.35)",
  },
  heroCatText: { fontSize: 11, color: "#9FCC88", fontFamily: "Inter_600SemiBold" },
  heroTitle: { position: "absolute", bottom: 16, left: 16, right: 16 },
  heroName: { fontSize: 26, fontWeight: "800", color: "#FFF", fontFamily: "Inter_700Bold", marginBottom: 4 },
  heroMeta: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 8 },
  heroLocation: { fontSize: 13, color: "#9FCC88", fontFamily: "Inter_500Medium" },
  heroStats: { flexDirection: "row", alignItems: "center", gap: 16 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingVal: { fontSize: 13, fontWeight: "700", color: "#FFF", fontFamily: "Inter_700Bold" },
  ratingCnt: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  distRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  distText: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_400Regular" },

  quickFacts: {
    flexDirection: "row",
    backgroundColor: "#1A2416",
    borderBottomWidth: 1,
    borderBottomColor: "#2A3826",
  },
  factItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    gap: 3,
    borderRightWidth: 1,
    borderRightColor: "#2A3826",
  },
  factLabel: { fontSize: 9, color: "#8A9E85", fontFamily: "Inter_400Regular", letterSpacing: 0.5 },
  factVal: { fontSize: 11, color: "#FFF", fontFamily: "Inter_600SemiBold", textAlign: "center" },

  body: { paddingHorizontal: 16, paddingTop: 12 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  tag: {
    backgroundColor: "rgba(125,176,104,0.12)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.25)",
  },
  tagText: { fontSize: 11, color: "#9FCC88", fontFamily: "Inter_500Medium" },

  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
    fontFamily: "Inter_700Bold",
    marginBottom: 10,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#2A3826",
  },
  desc: { fontSize: 14, color: "#B8CDB4", lineHeight: 22, fontFamily: "Inter_400Regular" },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  infoText: { fontSize: 13, color: "#B8CDB4", fontFamily: "Inter_400Regular", flex: 1 },

  bulletRow: { flexDirection: "row", gap: 10, marginBottom: 8, alignItems: "flex-start" },
  bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#7DB068", marginTop: 7 },
  bulletText: { fontSize: 13, color: "#B8CDB4", fontFamily: "Inter_400Regular", flex: 1, lineHeight: 20 },

  practRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#1E2A1A",
  },
  practLabel: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_500Medium" },
  practVal: { fontSize: 12, color: "#FFF", fontFamily: "Inter_600SemiBold", textAlign: "right", flex: 1, marginLeft: 12 },

  tipRow: { flexDirection: "row", gap: 10, marginBottom: 10, alignItems: "flex-start" },
  tipNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(125,176,104,0.18)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.3)",
  },
  tipNumText: { fontSize: 10, color: "#7DB068", fontFamily: "Inter_700Bold" },
  tipText: { fontSize: 13, color: "#B8CDB4", fontFamily: "Inter_400Regular", flex: 1, lineHeight: 20 },

  nearbyRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  nearbyChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#1A2416",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  nearbyText: { fontSize: 12, color: "#B8CDB4", fontFamily: "Inter_400Regular" },

  ctaBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 14,
    backgroundColor: "#1A2416",
    borderTopWidth: 1,
    borderTopColor: "#2A3826",
  },
  ctaInfo: { gap: 2 },
  ctaFee: { fontSize: 16, fontWeight: "700", color: "#7DB068", fontFamily: "Inter_700Bold" },
  ctaFeeLabel: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  ctaBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#7DB068",
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  ctaBtnText: { fontSize: 14, fontWeight: "700", color: "#1A2416", fontFamily: "Inter_700Bold" },
});
