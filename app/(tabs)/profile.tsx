import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";

const STATS = [
  { label: "Places Visited", value: "12" },
  { label: "Routes Done", value: "4" },
  { label: "Phrases Learned", value: "24" },
];

const MENU_ITEMS = [
  { icon: "map-outline" as const, label: "My Routes", badge: "4" },
  { icon: "heart-outline" as const, label: "Saved Places", badge: "8" },
  { icon: "card-outline" as const, label: "Payment Methods", isPayment: true },
  { icon: "language-outline" as const, label: "Language Settings" },
  { icon: "notifications-outline" as const, label: "Notifications" },
  { icon: "help-circle-outline" as const, label: "Help & Support" },
  { icon: "information-circle-outline" as const, label: "About RouteWise" },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  async function handleLogout() {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          await logout();
          router.replace("/(auth)/splash");
        },
      },
    ]);
  }

  function handleMenuPress(item: (typeof MENU_ITEMS)[0]) {
    Haptics.selectionAsync();
    if (item.isPayment) {
      router.push("/payment");
    }
  }

  return (
    <LinearGradient colors={["#0D1A0A", "#1A2416"]} style={styles.root}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Pressable style={styles.settingsBtn}>
          <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Math.max(insets.bottom, 34) + 80 },
        ]}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={36} color="#7DB068" />
            </View>
            <Pressable style={styles.editAvatarBtn}>
              <Ionicons name="camera" size={14} color="#FFFFFF" />
            </Pressable>
          </View>
          <Text style={styles.userName}>
            {user?.name ?? "Traveler"}
          </Text>
          <Text style={styles.userEmail}>{user?.email ?? ""}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={13} color="#7DB068" />
            <Text style={styles.locationText}>Kigali, Rwanda</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {STATS.map((stat, i) => (
            <View key={stat.label} style={styles.statCard}>
              {i > 0 && <View style={styles.statDivider} />}
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.menuCard}>
            {MENU_ITEMS.map((item, i) => (
              <Pressable
                key={item.label}
                style={({ pressed }) => [
                  styles.menuItem,
                  i < MENU_ITEMS.length - 1 && styles.menuItemBorder,
                  pressed && { backgroundColor: "rgba(125,176,104,0.05)" },
                ]}
                onPress={() => handleMenuPress(item)}
              >
                <View style={styles.menuIconWrap}>
                  <Ionicons name={item.icon} size={20} color="#7DB068" />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <View style={styles.menuRight}>
                  {item.badge && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={16} color="#8A9E85" />
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [styles.logoutBtn, pressed && { opacity: 0.85 }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color="#ef4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.version}>RouteWise v1.0.0</Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
  },
  settingsBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  scroll: { paddingHorizontal: 24, gap: 20 },
  profileCard: {
    backgroundColor: "#243020",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  avatarWrap: { position: "relative", marginBottom: 4 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(125,176,104,0.15)",
    borderWidth: 2,
    borderColor: "rgba(125,176,104,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  editAvatarBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#7DB068",
    alignItems: "center",
    justifyContent: "center",
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    textTransform: "capitalize",
  },
  userEmail: { fontSize: 13, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(125,176,104,0.1)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  locationText: { fontSize: 12, color: "#7DB068", fontFamily: "Inter_500Medium" },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#243020",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 18,
    gap: 4,
    position: "relative",
  },
  statDivider: {
    position: "absolute",
    left: 0,
    top: "20%",
    bottom: "20%",
    width: 1,
    backgroundColor: "#2A3826",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: "#7DB068",
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    fontSize: 11,
    color: "#8A9E85",
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingHorizontal: 4,
  },
  section: { gap: 10 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
  },
  menuCard: {
    backgroundColor: "#243020",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 16,
    gap: 14,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#2A3826",
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(125,176,104,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: "#FFFFFF",
    fontFamily: "Inter_500Medium",
  },
  menuRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: {
    backgroundColor: "#7DB068",
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeText: { fontSize: 11, color: "#1A2416", fontFamily: "Inter_700Bold" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "rgba(239,68,68,0.08)",
    borderRadius: 14,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.2)",
  },
  logoutText: {
    fontSize: 15,
    color: "#ef4444",
    fontFamily: "Inter_600SemiBold",
  },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: "#2A3826",
    fontFamily: "Inter_400Regular",
  },
});
