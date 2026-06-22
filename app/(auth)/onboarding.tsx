import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/rwanda_hero.png")}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <LinearGradient
        colors={["transparent", "rgba(26,36,22,0.6)", "#1A2416"]}
        style={StyleSheet.absoluteFill}
      />

      <View
        style={[styles.content, { paddingTop: topPad + 16, paddingBottom: Math.max(insets.bottom, 34) + 16 }]}
      >
        <View style={styles.tipBadge}>
          <View style={styles.tipDot} />
          <Text style={styles.tipText}>
            Kiyarwanda Tip — "Murakoze" means "Thank You"
          </Text>
        </View>

        <View style={styles.bottom}>
          <Text style={styles.headline}>Welcome to Rwanda</Text>
          <Text style={styles.sub}>
            Turn your everyday journeys into cultural adventures
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.ctaBtn,
              pressed && { opacity: 0.85 },
            ]}
            onPress={() => router.push("/(auth)/login")}
          >
            <Text style={styles.ctaText}>Get Started</Text>
            <Text style={styles.ctaArrow}>→</Text>
          </Pressable>

          <Pressable onPress={() => router.push("/(auth)/login")}>
            <Text style={styles.signInText}>
              Already have an account?{" "}
              <Text style={styles.signInLink}>Log In</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1A2416" },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "space-between",
  },
  tipBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(125,176,104,0.2)",
    borderColor: "rgba(125,176,104,0.4)",
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 24,
    alignSelf: "flex-start",
    gap: 8,
  },
  tipDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#7DB068" },
  tipText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  bottom: { gap: 16 },
  headline: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    lineHeight: 42,
  },
  sub: {
    fontSize: 15,
    color: "#C8DEBC",
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  ctaBtn: {
    backgroundColor: "#7DB068",
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 8,
  },
  ctaText: {
    color: "#1A2416",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  ctaArrow: {
    color: "#1A2416",
    fontSize: 18,
    fontWeight: "700",
  },
  signInText: {
    textAlign: "center",
    color: "#8A9E85",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  signInLink: {
    color: "#7DB068",
    fontFamily: "Inter_600SemiBold",
  },
});
