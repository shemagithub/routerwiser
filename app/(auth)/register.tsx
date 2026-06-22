import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister() {
    if (!name || !email || !phone || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await register(name, email, phone, password);
      router.replace("/(tabs)");
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <LinearGradient colors={["#0D1A0A", "#1A2416"]} style={styles.root}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={[
              styles.scroll,
              { paddingTop: topPad + 16, paddingBottom: Math.max(insets.bottom, 34) + 24 },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Pressable onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color="#7DB068" />
            </Pressable>

            <View style={styles.header}>
              <Text style={styles.title}>Your journey starts here</Text>
              <Text style={styles.sub}>Take the first step</Text>
            </View>

            <View style={styles.form}>
              {[
                { placeholder: "Full Name", value: name, setter: setName, icon: "person-outline" as const, type: "default" as const },
                { placeholder: "Enter Your Email", value: email, setter: setEmail, icon: "mail-outline" as const, type: "email-address" as const },
                { placeholder: "Phone Number", value: phone, setter: setPhone, icon: "call-outline" as const, type: "phone-pad" as const },
              ].map((field) => (
                <View key={field.placeholder} style={styles.inputWrap}>
                  <Ionicons name={field.icon} size={18} color="#8A9E85" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder={field.placeholder}
                    placeholderTextColor="#8A9E85"
                    value={field.value}
                    onChangeText={field.setter}
                    keyboardType={field.type}
                    autoCapitalize={field.type === "default" ? "words" : "none"}
                  />
                </View>
              ))}

              <View style={styles.inputWrap}>
                <Ionicons name="lock-closed-outline" size={18} color="#8A9E85" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Enter Password"
                  placeholderTextColor="#8A9E85"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPass}
                  autoCapitalize="none"
                />
                <Pressable onPress={() => setShowPass((v) => !v)} style={styles.eyeBtn}>
                  <Ionicons name={showPass ? "eye" : "eye-off-outline"} size={18} color="#8A9E85" />
                </Pressable>
              </View>

              <View style={styles.inputWrap}>
                <Ionicons name="lock-closed-outline" size={18} color="#8A9E85" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm Password"
                  placeholderTextColor="#8A9E85"
                  value={confirm}
                  onChangeText={setConfirm}
                  secureTextEntry={!showPass}
                  autoCapitalize="none"
                />
              </View>

              {!!error && <Text style={styles.errorText}>{error}</Text>}

              <Pressable
                style={({ pressed }) => [styles.loginBtn, pressed && { opacity: 0.85 }]}
                onPress={handleRegister}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#1A2416" />
                ) : (
                  <Text style={styles.loginBtnText}>Sign Up</Text>
                )}
              </Pressable>

              <View style={styles.agreeRow}>
                <View style={styles.agreeCircle} />
                <Text style={styles.agreeText}>
                  I've read and agreed to{" "}
                  <Text style={styles.agreeLink}>User Agreement</Text> and{" "}
                  <Text style={styles.agreeLink}>Privacy Policy</Text>
                </Text>
              </View>

              <View style={styles.dividerRow}>
                <View style={styles.divider} />
                <Text style={styles.orText}>OR</Text>
                <View style={styles.divider} />
              </View>

              <View style={styles.socialRow}>
                {(["logo-whatsapp", "logo-google", "logo-apple"] as const).map((icon) => (
                  <Pressable key={icon} style={styles.socialBtn}>
                    <Ionicons name={icon} size={22} color="#FFFFFF" />
                  </Pressable>
                ))}
              </View>

              <Pressable onPress={() => router.push("/(auth)/login")}>
                <Text style={styles.signInText}>
                  Already Account?{" "}
                  <Text style={styles.signInLink}>Sign In</Text>
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 24 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#243020",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  header: { marginBottom: 28, gap: 6 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    lineHeight: 32,
  },
  sub: { fontSize: 14, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  form: { gap: 12 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#243020",
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#2A3826",
    height: 52,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  eyeBtn: { padding: 4 },
  errorText: { color: "#ef4444", fontSize: 13, textAlign: "center" },
  loginBtn: {
    backgroundColor: "#7DB068",
    borderRadius: 14,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  loginBtnText: {
    color: "#1A2416",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  agreeRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  agreeCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#7DB068",
    marginTop: 1,
  },
  agreeText: { flex: 1, color: "#8A9E85", fontSize: 12, lineHeight: 18 },
  agreeLink: { color: "#7DB068" },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  divider: { flex: 1, height: 1, backgroundColor: "#2A3826" },
  orText: { color: "#8A9E85", fontSize: 13, fontFamily: "Inter_500Medium" },
  socialRow: { flexDirection: "row", justifyContent: "center", gap: 16 },
  socialBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#243020",
    borderWidth: 1,
    borderColor: "#2A3826",
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    textAlign: "center",
    color: "#8A9E85",
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  signInLink: { color: "#7DB068", fontFamily: "Inter_600SemiBold" },
});
