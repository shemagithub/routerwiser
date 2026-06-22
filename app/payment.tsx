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

const CARD_TYPES = [
  { id: "mastercard", label: "Mastercard", color: "#EB001B" },
  { id: "visa", label: "Visa", color: "#1A1F71" },
  { id: "paypal", label: "PayPal", color: "#003087" },
  { id: "applepay", label: "Apple Pay", color: "#000000" },
];

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCard, setSelectedCard] = useState("mastercard");
  const [cardNumber, setCardNumber] = useState("1234 5678 9012 3456");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  function formatCardNumber(text: string) {
    const cleaned = text.replace(/\D/g, "").slice(0, 16);
    return cleaned.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function formatExpiry(text: string) {
    const cleaned = text.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 3) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    }
    return cleaned;
  }

  async function handleSubmit() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  }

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
              { paddingTop: topPad + 8, paddingBottom: Math.max(insets.bottom, 34) + 24 },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.topRow}>
              <Pressable onPress={() => router.back()} style={styles.backBtn}>
                <Ionicons name="arrow-back" size={20} color="#7DB068" />
              </Pressable>
              <Text style={styles.title}>Payment Method</Text>
              <Pressable onPress={() => router.back()} style={styles.closeBtn}>
                <Ionicons name="close" size={20} color="#8A9E85" />
              </Pressable>
            </View>

            <View style={styles.cardTypesRow}>
              {CARD_TYPES.map((card) => (
                <Pressable
                  key={card.id}
                  style={[
                    styles.cardTypeBtn,
                    selectedCard === card.id && styles.cardTypeBtnActive,
                  ]}
                  onPress={() => {
                    setSelectedCard(card.id);
                    Haptics.selectionAsync();
                  }}
                >
                  <Text
                    style={[
                      styles.cardTypeText,
                      selectedCard === card.id && styles.cardTypeTextActive,
                    ]}
                    numberOfLines={1}
                  >
                    {card.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.cardPreview}>
              <LinearGradient
                colors={["#2D3E29", "#1A2416"]}
                style={styles.cardGrad}
              >
                <View style={styles.cardTopRow}>
                  <View style={styles.chipIcon}>
                    <View style={styles.chipLine} />
                    <View style={styles.chipRow}>
                      <View style={styles.chipCell} />
                      <View style={styles.chipCell} />
                    </View>
                    <View style={styles.chipLine} />
                  </View>
                  <Text style={styles.cardBrandLabel}>BANK NAME</Text>
                </View>
                <Text style={styles.cardNumberPreview}>
                  {cardNumber || "•••• •••• •••• ••••"}
                </Text>
                <View style={styles.cardBottomRow}>
                  <View>
                    <Text style={styles.cardFieldLabel}>CARDHOLDER NAME</Text>
                    <Text style={styles.cardFieldValue}>{cardName || "YOUR NAME"}</Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={styles.cardFieldLabel}>EXPIRES</Text>
                    <Text style={styles.cardFieldValue}>{expiry || "MM/YY"}</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>

            <View style={styles.form}>
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Card Number</Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    style={styles.input}
                    placeholder="1234 5678 9012 3456"
                    placeholderTextColor="#8A9E85"
                    value={cardNumber}
                    onChangeText={(t) => setCardNumber(formatCardNumber(t))}
                    keyboardType="numeric"
                    maxLength={19}
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Cardholder Name</Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#8A9E85"
                    value={cardName}
                    onChangeText={setCardName}
                    autoCapitalize="words"
                  />
                </View>
              </View>

              <View style={styles.row}>
                <View style={[styles.fieldGroup, { flex: 1 }]}>
                  <Text style={styles.fieldLabel}>Expiry Date</Text>
                  <View style={styles.inputWrap}>
                    <TextInput
                      style={styles.input}
                      placeholder="MM/YY"
                      placeholderTextColor="#8A9E85"
                      value={expiry}
                      onChangeText={(t) => setExpiry(formatExpiry(t))}
                      keyboardType="numeric"
                      maxLength={5}
                    />
                  </View>
                </View>

                <View style={[styles.fieldGroup, { flex: 1 }]}>
                  <Text style={styles.fieldLabel}>CVV</Text>
                  <View style={styles.inputWrap}>
                    <TextInput
                      style={styles.input}
                      placeholder="•••"
                      placeholderTextColor="#8A9E85"
                      value={cvv}
                      onChangeText={(t) => setCvv(t.replace(/\D/g, "").slice(0, 4))}
                      keyboardType="numeric"
                      secureTextEntry
                      maxLength={4}
                    />
                  </View>
                </View>
              </View>

              <Pressable
                style={({ pressed }) => [styles.submitBtn, pressed && { opacity: 0.85 }]}
                onPress={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#1A2416" />
                ) : (
                  <Text style={styles.submitText}>Submit</Text>
                )}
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
  scroll: { paddingHorizontal: 24, gap: 24 },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#243020",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#243020",
    alignItems: "center",
    justifyContent: "center",
  },
  cardTypesRow: { flexDirection: "row", gap: 8 },
  cardTypeBtn: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 10,
    backgroundColor: "#243020",
    borderWidth: 1,
    borderColor: "#2A3826",
    alignItems: "center",
  },
  cardTypeBtnActive: { backgroundColor: "#7DB068", borderColor: "#7DB068" },
  cardTypeText: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_500Medium" },
  cardTypeTextActive: { color: "#1A2416", fontFamily: "Inter_700Bold" },
  cardPreview: {
    borderRadius: 20,
    overflow: "hidden",
    height: 190,
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  cardGrad: { flex: 1, padding: 22 },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chipIcon: {
    width: 36,
    height: 28,
    backgroundColor: "#B8924A",
    borderRadius: 4,
    padding: 4,
    gap: 2,
  },
  chipLine: { height: 2, backgroundColor: "#8B6E33", borderRadius: 1 },
  chipRow: { flexDirection: "row", gap: 2, flex: 1 },
  chipCell: { flex: 1, backgroundColor: "#8B6E33", borderRadius: 1 },
  cardBrandLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8A9E85",
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
  },
  cardNumberPreview: {
    fontSize: 20,
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 3,
    marginTop: 20,
  },
  cardBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 16,
  },
  cardFieldLabel: {
    fontSize: 10,
    color: "#8A9E85",
    fontFamily: "Inter_400Regular",
    letterSpacing: 1,
  },
  cardFieldValue: {
    fontSize: 13,
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    marginTop: 2,
  },
  form: { gap: 16 },
  fieldGroup: { gap: 6 },
  fieldLabel: {
    fontSize: 13,
    color: "#8A9E85",
    fontFamily: "Inter_500Medium",
  },
  inputWrap: {
    backgroundColor: "#243020",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#2A3826",
  },
  input: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  row: { flexDirection: "row", gap: 12 },
  submitBtn: {
    backgroundColor: "#7DB068",
    borderRadius: 14,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  submitText: {
    fontSize: 16,
    color: "#1A2416",
    fontFamily: "Inter_700Bold",
  },
});
