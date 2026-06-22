import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SplashScreen() {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const t = setTimeout(() => {
      router.replace("/(auth)/onboarding");
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <LinearGradient
      colors={["#0D1A0A", "#1A2416", "#243020"]}
      style={[styles.container, { paddingTop: insets.top }]}
    >
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <Image
            source={require("@/assets/images/icon.png")}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.brand}>ROUTEWISE</Text>
        <Text style={styles.tagline}>Muraho Neza</Text>
      </View>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.locationRow}>
          <View style={styles.locationDot} />
          <Text style={styles.locationText}>East Africa, Rwanda</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  logoBox: {
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: "#2A3826",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  icon: { width: 72, height: 72 },
  brand: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 6,
    fontFamily: "Inter_700Bold",
  },
  tagline: {
    fontSize: 16,
    color: "#7DB068",
    fontFamily: "Inter_500Medium",
    letterSpacing: 2,
  },
  footer: {
    alignItems: "center",
    paddingBottom: 32,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  locationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#7DB068",
  },
  locationText: {
    fontSize: 13,
    color: "#8A9E85",
    fontFamily: "Inter_400Regular",
  },
});
