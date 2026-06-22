import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Circle, Path, Svg } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import RouteMap from "@/components/RouteMap";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

/* ─── Types ─────────────────────────────────────────────── */
type XPos = "left" | "center" | "right";
type Status = "completed" | "current" | "locked";

interface Attraction {
  name: string;
  icon:
    | "library-outline"
    | "leaf-outline"
    | "cafe-outline"
    | "water-outline"
    | "storefront-outline"
    | "camera-outline"
    | "basketball-outline";
  label: string;
}

interface Stop {
  id: string;
  name: string;
  region: string;
  status: Status;
  xPos: XPos;
  coordinate: { latitude: number; longitude: number };
  isBonus?: boolean;
  attractions: Attraction[];
}

/* ─── Data ───────────────────────────────────────────────── */
const STOPS: Stop[] = [
  {
    id: "6",
    name: "Rubavu",
    region: "Western Province",
    status: "locked",
    xPos: "right",
    coordinate: { latitude: -1.6829, longitude: 29.3612 },
    attractions: [
      { name: "Lake Kivu", icon: "water-outline", label: "Lake" },
      { name: "Rubavu Beach", icon: "camera-outline", label: "Beach" },
    ],
  },
  {
    id: "5",
    name: "Musanze",
    region: "Northern Province",
    status: "locked",
    xPos: "left",
    coordinate: { latitude: -1.4938, longitude: 29.6331 },
    attractions: [
      { name: "Volcanoes National Park", icon: "leaf-outline", label: "Nature" },
      { name: "Twin Lakes", icon: "water-outline", label: "Lakes" },
    ],
  },
  {
    id: "4",
    name: "Gakenke",
    region: "Northern Province",
    status: "current",
    xPos: "center",
    coordinate: { latitude: -1.698, longitude: 29.8247 },
    attractions: [
      { name: "Gakenke Tea Plantation", icon: "cafe-outline", label: "Tea Farm" },
      { name: "Cyabingo Caves", icon: "camera-outline", label: "Caves" },
    ],
  },
  {
    id: "3",
    name: "Rulindo",
    region: "Northern Province",
    status: "completed",
    xPos: "right",
    coordinate: { latitude: -1.7353, longitude: 29.9773 },
    attractions: [
      { name: "Rulindo Waterfall", icon: "water-outline", label: "Waterfall" },
      { name: "Rulindo Tea Factory", icon: "cafe-outline", label: "Tea" },
    ],
  },
  {
    id: "2",
    name: "Nyabugogo",
    region: "Kigali",
    status: "completed",
    xPos: "left",
    coordinate: { latitude: -1.9356, longitude: 30.05 },
    isBonus: true,
    attractions: [
      { name: "Nyamirambo District", icon: "storefront-outline", label: "Culture" },
      { name: "Kimironko Market", icon: "storefront-outline", label: "Market" },
    ],
  },
  {
    id: "1",
    name: "Kigali",
    region: "Capital City",
    status: "completed",
    xPos: "center",
    coordinate: { latitude: -1.9441, longitude: 30.0619 },
    attractions: [
      { name: "Kigali Memorial", icon: "library-outline", label: "Museum" },
      { name: "Inema Arts Center", icon: "camera-outline", label: "Art" },
      { name: "Gorillas Golf Club", icon: "basketball-outline", label: "Sports" },
    ],
  },
];

/* ─── Duolingo path constants ────────────────────────────── */
const NODE_R = 34;
const SPACING = 148;
const PAD_TOP = 24;
const PAD_BOTTOM = 40;

const X = {
  left: SCREEN_WIDTH * 0.22,
  center: SCREEN_WIDTH * 0.5,
  right: SCREEN_WIDTH * 0.78,
};

const TOTAL_HEIGHT = STOPS.length * SPACING + PAD_TOP + PAD_BOTTOM + NODE_R * 2;

function nodeY(index: number) {
  return PAD_TOP + index * SPACING + NODE_R;
}

function buildSegments(stops: Stop[]) {
  return stops.slice(0, -1).map((stop, i) => {
    const p1 = { x: X[stop.xPos], y: nodeY(i) };
    const p2 = { x: X[stops[i + 1].xPos], y: nodeY(i + 1) };
    const cy = (p1.y + p2.y) / 2;
    return {
      d: `M ${p1.x} ${p1.y} C ${p1.x} ${cy}, ${p2.x} ${cy}, ${p2.x} ${p2.y}`,
      done: stop.status === "completed" && stops[i + 1].status !== "locked",
    };
  });
}

/* ─── Screen ─────────────────────────────────────────────── */
export default function RouteScreen() {
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState<string | null>("4");
  const [traceProgress, setTraceProgress] = useState(0);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const segments = buildSegments(STOPS);

  useEffect(() => {
    let frame = 0;
    const total = 60;
    const id = setInterval(() => {
      frame++;
      setTraceProgress(frame / total);
      if (frame >= total) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, []);

  function handleNodePress(stop: Stop) {
    Haptics.selectionAsync();
    setExpanded((prev) => (prev === stop.id ? null : stop.id));
  }

  return (
    <LinearGradient colors={["#0D1A0A", "#111A0E"]} style={styles.root}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <Text style={styles.headerTitle}>My Route</Text>
        <View style={styles.headerBadge}>
          <View style={styles.pulseDot} />
          <Text style={styles.headerBadgeText}>Live Tracking</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 34) + 80 }}
      >
        {/* ── Map section ─────────────────── */}
        <View style={styles.mapWrapper}>
          <RouteMap stops={STOPS} traceProgress={traceProgress} />

          {/* Trip info card overlay */}
          <View style={styles.tripCard}>
            <Ionicons name="car-outline" size={14} color="#7DB068" />
            <View>
              <Text style={styles.tripTime}>~3h 40min</Text>
              <Text style={styles.tripDist}>160 km total</Text>
            </View>
          </View>

          {/* Current location badge */}
          <View style={styles.currentBadge}>
            <View style={styles.currentBadgeDot} />
            <Text style={styles.currentBadgeText}>Gakenke, Northern Province</Text>
          </View>
        </View>

        {/* ── Route stats strip ───────────── */}
        <View style={styles.statsStrip}>
          {[
            { icon: "checkmark-circle" as const, val: "3", lbl: "Visited" },
            { icon: "navigate" as const, val: "6", lbl: "Total Stops" },
            { icon: "lock-closed" as const, val: "2", lbl: "Ahead" },
          ].map((s, i) => (
            <View
              key={s.lbl}
              style={[styles.statItem, i < 2 && { borderRightWidth: 1, borderRightColor: "#2A3826" }]}
            >
              <Ionicons name={s.icon} size={16} color="#7DB068" />
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLbl}>{s.lbl}</Text>
            </View>
          ))}
        </View>

        {/* ── Section divider ─────────────── */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerLabel}>Route Path</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* ── Duolingo path nodes ──────────── */}
        <View style={{ width: SCREEN_WIDTH, height: TOTAL_HEIGHT }}>
          <Svg width={SCREEN_WIDTH} height={TOTAL_HEIGHT} style={StyleSheet.absoluteFill}>
            {/* Glow on completed segments */}
            {segments.map((seg, i) =>
              seg.done ? (
                <Path
                  key={`glow-${i}`}
                  d={seg.d}
                  stroke="#7DB068"
                  strokeWidth={14}
                  fill="none"
                  opacity={0.12}
                  strokeLinecap="round"
                />
              ) : null
            )}
            {/* Segment lines */}
            {segments.map((seg, i) => (
              <Path
                key={`seg-${i}`}
                d={seg.d}
                stroke={seg.done ? "#7DB068" : "#243020"}
                strokeWidth={6}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={seg.done ? undefined : "10,8"}
                opacity={seg.done ? 1 : 0.6}
              />
            ))}
            {/* Node background circles */}
            {STOPS.map((stop, i) => (
              <Circle
                key={`bg-${stop.id}`}
                cx={X[stop.xPos]}
                cy={nodeY(i)}
                r={NODE_R + 10}
                fill={
                  stop.status === "locked"
                    ? "#1E2A1A"
                    : stop.status === "current"
                    ? "rgba(125,176,104,0.15)"
                    : "rgba(125,176,104,0.08)"
                }
              />
            ))}
          </Svg>

          {STOPS.map((stop, i) => {
            const cx = X[stop.xPos];
            const cy = nodeY(i);
            const isLocked = stop.status === "locked";
            const isCurrent = stop.status === "current";
            const isDone = stop.status === "completed";
            const isExpanded = expanded === stop.id;
            const attrsOnRight = stop.xPos !== "right";

            return (
              <View key={stop.id}>
                {/* START badge */}
                {stop.id === "1" && (
                  <View style={[styles.startBadge, { left: cx - 34, top: cy - NODE_R - 42 }]}>
                    <Text style={styles.startBadgeText}>START</Text>
                  </View>
                )}

                {/* Mascot at current position */}
                {isCurrent && (
                  <View
                    style={[
                      styles.mascot,
                      attrsOnRight
                        ? { left: cx + NODE_R + 8, top: cy - 30 }
                        : { right: SCREEN_WIDTH - cx + NODE_R + 8, top: cy - 30 },
                    ]}
                  >
                    <View style={styles.mascotBody}>
                      <View style={styles.mascotHead}>
                        <View style={styles.mascotEye} />
                        <View style={styles.mascotEye} />
                      </View>
                      <View style={styles.mascotBeak} />
                      <View style={styles.mascotFeet}>
                        <View style={styles.mascotFoot} />
                        <View style={styles.mascotFoot} />
                      </View>
                    </View>
                    <View style={styles.mascotShadow} />
                  </View>
                )}

                {/* Bonus chest */}
                {stop.isBonus && (
                  <View style={[styles.bonusChest, { left: cx - 22, top: cy + NODE_R + 14 }]}>
                    <Ionicons name="gift-outline" size={18} color="#8A9E85" />
                  </View>
                )}

                {/* Node circle */}
                <Pressable
                  style={[
                    styles.node,
                    {
                      left: cx - NODE_R,
                      top: cy - NODE_R,
                      width: NODE_R * 2,
                      height: NODE_R * 2,
                      borderRadius: NODE_R,
                    },
                    isDone && styles.nodeDone,
                    isCurrent && styles.nodeCurrent,
                    isLocked && styles.nodeLocked,
                  ]}
                  onPress={() => !isLocked && handleNodePress(stop)}
                >
                  {isDone && <Ionicons name="checkmark" size={26} color="#1A2416" />}
                  {isCurrent && <Ionicons name="star" size={26} color="#1A2416" />}
                  {isLocked && <Ionicons name="star-outline" size={22} color="#4A6040" />}
                </Pressable>

                {/* Dashed ring for current */}
                {isCurrent && (
                  <View
                    style={[
                      styles.currentRing,
                      {
                        left: cx - NODE_R - 8,
                        top: cy - NODE_R - 8,
                        width: (NODE_R + 8) * 2,
                        height: (NODE_R + 8) * 2,
                        borderRadius: NODE_R + 8,
                      },
                    ]}
                  />
                )}

                {/* Location label */}
                <View
                  style={[
                    styles.labelWrap,
                    {
                      left: cx - 60,
                      top: cy + NODE_R + (stop.isBonus ? 50 : 10),
                      width: 120,
                    },
                    isLocked && { opacity: 0.45 },
                  ]}
                >
                  <Text style={styles.labelName}>{stop.name}</Text>
                  <Text style={styles.labelRegion}>{stop.region}</Text>
                </View>

                {/* Attractions panel (expanded) */}
                {!isLocked && isExpanded && (
                  <View
                    style={[
                      styles.attrsPanel,
                      attrsOnRight
                        ? { left: cx + NODE_R + 16, top: cy - 20 }
                        : { right: SCREEN_WIDTH - cx + NODE_R + 16, top: cy - 20 },
                    ]}
                  >
                    {stop.attractions.map((attr) => (
                      <View key={attr.name} style={styles.attrRow}>
                        <View style={styles.attrIcon}>
                          <Ionicons name={attr.icon} size={13} color="#7DB068" />
                        </View>
                        <View>
                          <Text style={styles.attrName} numberOfLines={1}>{attr.name}</Text>
                          <Text style={styles.attrType}>{attr.label}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}

                {/* Locked badge */}
                {isLocked && (
                  <View
                    style={[
                      styles.lockedBadge,
                      attrsOnRight
                        ? { left: cx + NODE_R + 14, top: cy - 12 }
                        : { right: SCREEN_WIDTH - cx + NODE_R + 14, top: cy - 12 },
                    ]}
                  >
                    <Ionicons name="lock-closed" size={10} color="#4A6040" />
                    <Text style={styles.lockedText}>Locked</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

/* ─── Styles ─────────────────────────────────────────────── */
const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
  },
  headerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(125,176,104,0.12)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.25)",
  },
  pulseDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#7DB068" },
  headerBadgeText: { fontSize: 12, color: "#7DB068", fontFamily: "Inter_600SemiBold" },

  mapWrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 20,
    overflow: "hidden",
    height: 240,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  tripCard: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(26,36,22,0.92)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.3)",
  },
  tripTime: { fontSize: 13, fontWeight: "700", color: "#FFFFFF", fontFamily: "Inter_700Bold" },
  tripDist: { fontSize: 10, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  currentBadge: {
    position: "absolute",
    bottom: 10,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(26,36,22,0.9)",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(125,176,104,0.25)",
  },
  currentBadgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#7DB068" },
  currentBadgeText: { fontSize: 11, color: "#FFFFFF", fontFamily: "Inter_500Medium" },

  statsStrip: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#243020",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A3826",
    overflow: "hidden",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    gap: 3,
  },
  statVal: { fontSize: 18, fontWeight: "800", color: "#FFFFFF", fontFamily: "Inter_700Bold" },
  statLbl: { fontSize: 10, color: "#8A9E85", fontFamily: "Inter_400Regular" },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 8,
    gap: 10,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: "#2A3826" },
  dividerLabel: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_500Medium", letterSpacing: 1 },

  node: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  nodeDone: { backgroundColor: "#7DB068", borderWidth: 3, borderColor: "#9FCC88" },
  nodeCurrent: { backgroundColor: "#7DB068", borderWidth: 4, borderColor: "#AEDE96" },
  nodeLocked: { backgroundColor: "#1E2A1A", borderWidth: 3, borderColor: "#2A3826" },
  currentRing: {
    position: "absolute",
    borderWidth: 3,
    borderColor: "rgba(125,176,104,0.35)",
    borderStyle: "dashed",
  },
  labelWrap: { position: "absolute", alignItems: "center" },
  labelName: { fontSize: 13, fontWeight: "700", color: "#FFFFFF", fontFamily: "Inter_700Bold", textAlign: "center" },
  labelRegion: { fontSize: 10, color: "#8A9E85", fontFamily: "Inter_400Regular", textAlign: "center" },
  startBadge: {
    position: "absolute",
    backgroundColor: "#243020",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  startBadgeText: { fontSize: 12, fontWeight: "800", color: "#FFFFFF", fontFamily: "Inter_700Bold", letterSpacing: 1.5 },
  bonusChest: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#1E2A1A",
    borderWidth: 2,
    borderColor: "#2A3826",
    alignItems: "center",
    justifyContent: "center",
  },
  mascot: { position: "absolute", alignItems: "center" },
  mascotBody: {
    width: 44,
    height: 52,
    backgroundColor: "#5DBB3F",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  mascotHead: { flexDirection: "row", gap: 8, marginBottom: 2 },
  mascotEye: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#1A2416" },
  mascotBeak: { width: 14, height: 7, backgroundColor: "#E8871A", borderRadius: 4 },
  mascotFeet: { flexDirection: "row", gap: 10, marginTop: 2 },
  mascotFoot: { width: 10, height: 6, backgroundColor: "#E8871A", borderRadius: 3 },
  mascotShadow: { width: 36, height: 10, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.35)", marginTop: 4 },
  attrsPanel: { position: "absolute", gap: 6, maxWidth: 150 },
  attrRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#243020",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  attrIcon: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: "rgba(125,176,104,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  attrName: { fontSize: 10, color: "#FFFFFF", fontFamily: "Inter_600SemiBold" },
  attrType: { fontSize: 9, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  lockedBadge: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#1E2A1A",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  lockedText: { fontSize: 10, color: "#4A6040", fontFamily: "Inter_500Medium" },
});
