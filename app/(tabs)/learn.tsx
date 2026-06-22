import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, useState } from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PHRASE_CATEGORIES, translatePhrase } from "@/data/phrases";

const { width: W } = Dimensions.get("window");

/* ─── Quiz data ──────────────────────────────────────────── */
interface QuizQuestion {
  id: string;
  kinyarwanda: string;
  pronunciation: string;
  correct: string;
  options: string[];
  category: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: "q1", kinyarwanda: "Muraho", pronunciation: "moo-RA-ho", correct: "Hello", options: ["Hello", "Goodbye", "Thank you", "Please"], category: "Greetings" },
  { id: "q2", kinyarwanda: "Murakoze", pronunciation: "moo-ra-KO-zeh", correct: "Thank you", options: ["Yes", "No", "Thank you", "Sorry"], category: "Greetings" },
  { id: "q3", kinyarwanda: "Yego", pronunciation: "YEH-go", correct: "Yes", options: ["No", "Yes", "Maybe", "Help"], category: "Essentials" },
  { id: "q4", kinyarwanda: "Amakuru?", pronunciation: "ah-ma-KOO-roo", correct: "How are you?", options: ["What is your name?", "Where are you from?", "How are you?", "Goodbye"], category: "Greetings" },
  { id: "q5", kinyarwanda: "Amazi", pronunciation: "ah-MA-zi", correct: "Water", options: ["Food", "Water", "Beer", "Tea"], category: "Food" },
  { id: "q6", kinyarwanda: "Igihumbi", pronunciation: "i-gi-HUM-bi", correct: "One thousand", options: ["One hundred", "One thousand", "Ten", "One million"], category: "Numbers" },
  { id: "q7", kinyarwanda: "Murabaho", pronunciation: "moo-ra-BA-ho", correct: "Goodbye", options: ["Hello", "Please", "Goodbye", "Welcome"], category: "Greetings" },
  { id: "q8", kinyarwanda: "Hagarara hano", pronunciation: "ha-ga-RA-ra HA-no", correct: "Stop here", options: ["Go straight", "Turn left", "Stop here", "Turn right"], category: "Transport" },
  { id: "q9", kinyarwanda: "Ni meza", pronunciation: "nee MEH-zah", correct: "I am fine", options: ["I am hungry", "I am lost", "I am fine", "I am sick"], category: "Greetings" },
  { id: "q10", kinyarwanda: "Amahoro", pronunciation: "a-ma-HO-ro", correct: "Peace", options: ["Love", "Joy", "Peace", "Unity"], category: "Social" },
  { id: "q11", kinyarwanda: "Ibitaro", pronunciation: "i-bi-TA-ro", correct: "Hospital", options: ["Hotel", "Police station", "Hospital", "Market"], category: "Emergency" },
  { id: "q12", kinyarwanda: "Isoko", pronunciation: "i-SO-ko", correct: "Market", options: ["Restaurant", "Hotel", "Airport", "Market"], category: "Shopping" },
];

/* ─── Screen ─────────────────────────────────────────────── */
export default function LearnScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const [mode, setMode] = useState<"quiz" | "translate">("quiz");

  return (
    <LinearGradient colors={["#0D1A0A", "#111A0E"]} style={styles.root}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <View>
          <Text style={styles.headerTitle}>Learn Kinyarwanda</Text>
          <Text style={styles.headerSub}>The language of Rwanda 🇷🇼</Text>
        </View>
        <View style={styles.modeSwitcher}>
          {(["quiz", "translate"] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              style={[styles.modeTab, mode === m && styles.modeTabActive]}
            >
              <Ionicons
                name={m === "quiz" ? "school-outline" : "language-outline"}
                size={14}
                color={mode === m ? "#1A2416" : "#7DB068"}
              />
              <Text style={[styles.modeTabText, mode === m && styles.modeTabTextActive]}>
                {m === "quiz" ? "Quiz" : "Translate"}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {mode === "quiz" ? <QuizMode /> : <TranslateMode />}
    </LinearGradient>
  );
}

/* ─── Quiz Mode ──────────────────────────────────────────── */
function QuizMode() {
  const insets = useSafeAreaInsets();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [streak, setStreak] = useState(0);

  const q = QUIZ_QUESTIONS[currentIdx];
  const isCorrect = selected === q.correct;
  const progress = (currentIdx / QUIZ_QUESTIONS.length) * 100;

  function handleAnswer(opt: string) {
    if (selected) return;
    setSelected(opt);
    if (opt === q.correct) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  }

  function handleNext() {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function handleReset() {
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const grade = pct >= 80 ? "Excellent! 🎉" : pct >= 60 ? "Good job! 👏" : "Keep practicing! 📚";
    return (
      <ScrollView contentContainerStyle={[styles.finishWrap, { paddingBottom: insets.bottom + 80 }]}>
        <View style={styles.finishCard}>
          <Text style={styles.finishEmoji}>{pct >= 80 ? "🏆" : pct >= 60 ? "⭐" : "💪"}</Text>
          <Text style={styles.finishGrade}>{grade}</Text>
          <Text style={styles.finishScore}>{score}/{QUIZ_QUESTIONS.length}</Text>
          <Text style={styles.finishPct}>{pct}% correct</Text>
          <View style={styles.finishBar}>
            <View style={[styles.finishFill, { width: `${pct}%` as any }]} />
          </View>
          <View style={styles.finishStats}>
            {[
              { label: "Correct", val: `${score}`, color: "#7DB068" },
              { label: "Wrong", val: `${QUIZ_QUESTIONS.length - score}`, color: "#E74C3C" },
              { label: "Score", val: `${pct}%`, color: "#F5C518" },
            ].map((s) => (
              <View key={s.label} style={styles.finishStat}>
                <Text style={[styles.finishStatVal, { color: s.color }]}>{s.val}</Text>
                <Text style={styles.finishStatLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
          <Pressable style={styles.retryBtn} onPress={handleReset}>
            <Ionicons name="refresh-outline" size={16} color="#1A2416" />
            <Text style={styles.retryBtnText}>Try Again</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.quizWrap, { paddingBottom: insets.bottom + 80 }]}
    >
      <View style={styles.progressRow}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` as any }]} />
        </View>
        <Text style={styles.progressText}>{currentIdx + 1}/{QUIZ_QUESTIONS.length}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statChip}>
          <Ionicons name="flame-outline" size={13} color="#F5A623" />
          <Text style={styles.statChipText}>Streak: {streak}</Text>
        </View>
        <View style={styles.statChip}>
          <Ionicons name="star-outline" size={13} color="#F5C518" />
          <Text style={styles.statChipText}>Score: {score}</Text>
        </View>
        <View style={styles.catChip}>
          <Text style={styles.catChipText}>{q.category}</Text>
        </View>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionLabel}>WHAT DOES THIS MEAN?</Text>
        <Text style={styles.questionKiny}>{q.kinyarwanda}</Text>
        <View style={styles.pronRow}>
          <Ionicons name="volume-medium-outline" size={14} color="#7DB068" />
          <Text style={styles.pronText}>{q.pronunciation}</Text>
        </View>
      </View>

      <View style={styles.optionsWrap}>
        {q.options.map((opt) => {
          const isSelected = selected === opt;
          const isRight = isSelected && opt === q.correct;
          const isWrong = isSelected && opt !== q.correct;
          const showCorrect = !!selected && opt === q.correct && !isSelected;
          return (
            <Pressable
              key={opt}
              style={[
                styles.optBtn,
                isRight && styles.optBtnCorrect,
                isWrong && styles.optBtnWrong,
                showCorrect && styles.optBtnHint,
              ]}
              onPress={() => handleAnswer(opt)}
            >
              <Text style={[styles.optText, (isRight || showCorrect) && styles.optTextCorrect, isWrong && styles.optTextWrong]}>
                {opt}
              </Text>
              {isRight && <Ionicons name="checkmark-circle" size={18} color="#7DB068" />}
              {isWrong && <Ionicons name="close-circle" size={18} color="#E74C3C" />}
              {showCorrect && <Ionicons name="checkmark-circle-outline" size={18} color="#7DB068" />}
            </Pressable>
          );
        })}
      </View>

      {selected && (
        <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
          <Ionicons name={isCorrect ? "checkmark-circle" : "close-circle"} size={18} color={isCorrect ? "#7DB068" : "#E74C3C"} />
          <Text style={[styles.feedbackText, { color: isCorrect ? "#7DB068" : "#E74C3C" }]}>
            {isCorrect ? "Correct! Great job! 🎉" : `Wrong. The answer is "${q.correct}"`}
          </Text>
        </View>
      )}

      {selected && (
        <Pressable style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextBtnText}>
            {currentIdx < QUIZ_QUESTIONS.length - 1 ? "Next Question →" : "See Results"}
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

/* ─── Translate Mode ─────────────────────────────────────── */
function TranslateMode() {
  const insets = useSafeAreaInsets();
  const [direction, setDirection] = useState<"en-rw" | "rw-en">("en-rw");
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState("greetings");
  const inputRef = useRef<TextInput>(null);

  const srcLang = direction === "en-rw" ? "English" : "Kinyarwanda";
  const dstLang = direction === "en-rw" ? "Kinyarwanda" : "English";

  function handleTranslate() {
    if (!inputText.trim()) return;
    const found = translatePhrase(inputText, direction);
    setResult(
      found ??
        (direction === "en-rw"
          ? "Not found. Browse phrases below and tap one to use it."
          : "Ntigisanganwe. Reba amajwi hepfo.")
    );
  }

  function handleSwap() {
    const prev = result;
    setDirection((d) => (d === "en-rw" ? "rw-en" : "en-rw"));
    setInputText(prev ?? "");
    setResult(null);
  }

  function handlePhraseSelect(phrase: { english: string; kinyarwanda: string }) {
    const src = direction === "en-rw" ? phrase.english : phrase.kinyarwanda;
    const dst = direction === "en-rw" ? phrase.kinyarwanda : phrase.english;
    setInputText(src);
    setResult(dst);
    inputRef.current?.blur();
  }

  const activeCat = PHRASE_CATEGORIES.find((c) => c.id === selectedCat);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.transWrap, { paddingBottom: insets.bottom + 80 }]}
    >
      {/* Translator card */}
      <View style={styles.translatorCard}>
        <View style={styles.langBox}>
          <View style={styles.langHeader}>
            <View style={styles.langBadge}>
              <Text style={styles.langBadgeText}>{srcLang}</Text>
            </View>
            {inputText.length > 0 && (
              <Pressable onPress={() => { setInputText(""); setResult(null); }}>
                <Ionicons name="close-circle" size={16} color="#4A6040" />
              </Pressable>
            )}
          </View>
          <TextInput
            ref={inputRef}
            style={styles.langInput}
            value={inputText}
            onChangeText={(t) => { setInputText(t); setResult(null); }}
            placeholder={`Type in ${srcLang}...`}
            placeholderTextColor="#3A5030"
            multiline
          />
        </View>

        <View style={styles.swapRow}>
          <View style={{ flex: 1 }} />
          <Pressable style={styles.swapBtn} onPress={handleSwap}>
            <Ionicons name="swap-vertical" size={18} color="#7DB068" />
          </Pressable>
          <Pressable style={styles.translateBtn} onPress={handleTranslate}>
            <Text style={styles.translateBtnText}>Translate</Text>
            <Ionicons name="arrow-forward" size={14} color="#1A2416" />
          </Pressable>
        </View>

        <View style={[styles.langBox, styles.resultBox]}>
          <View style={styles.langHeader}>
            <View style={[styles.langBadge, styles.langBadgeDst]}>
              <Text style={[styles.langBadgeText, { color: "#7DB068" }]}>{dstLang}</Text>
            </View>
          </View>
          <Text style={[styles.resultText, !result && styles.resultPlaceholder]}>
            {result ?? `${dstLang} translation will appear here...`}
          </Text>
        </View>
      </View>

      <View style={styles.tipBox}>
        <Ionicons name="information-circle-outline" size={13} color="#4A6040" />
        <Text style={styles.tipBoxText}>Tap any phrase below to auto-fill the translator</Text>
      </View>

      {/* Category tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
        {PHRASE_CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            style={[styles.catTab, selectedCat === cat.id && styles.catTabActive]}
            onPress={() => setSelectedCat(cat.id)}
          >
            <Ionicons name={cat.icon} size={13} color={selectedCat === cat.id ? "#1A2416" : "#7DB068"} />
            <Text style={[styles.catTabText, selectedCat === cat.id && styles.catTabTextActive]}>{cat.name}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Phrase list */}
      <View style={styles.phraseList}>
        {activeCat?.phrases.map((p, i) => (
          <Pressable key={i} style={styles.phraseRow} onPress={() => handlePhraseSelect(p)}>
            <View style={styles.phraseMain}>
              <Text style={styles.phraseEn}>{p.english}</Text>
              <Text style={styles.phraseKw}>{p.kinyarwanda}</Text>
              {p.pronunciation && (
                <View style={styles.pronChip}>
                  <Ionicons name="volume-low-outline" size={10} color="#4A6040" />
                  <Text style={styles.pronChipText}>{p.pronunciation}</Text>
                </View>
              )}
            </View>
            <Ionicons name="arrow-forward-circle-outline" size={18} color="#3A5030" />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

/* ─── Styles ─────────────────────────────────────────────── */
const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 14, gap: 10 },
  headerTitle: { fontSize: 24, fontWeight: "800", color: "#FFF", fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_400Regular", marginTop: 2 },
  modeSwitcher: {
    flexDirection: "row",
    backgroundColor: "#1A2416",
    borderRadius: 12,
    padding: 3,
    borderWidth: 1,
    borderColor: "#2A3826",
    alignSelf: "flex-start",
  },
  modeTab: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 9 },
  modeTabActive: { backgroundColor: "#7DB068" },
  modeTabText: { fontSize: 13, color: "#7DB068", fontFamily: "Inter_600SemiBold" },
  modeTabTextActive: { color: "#1A2416" },

  /* Quiz */
  quizWrap: { paddingHorizontal: 16, paddingTop: 4 },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  progressBar: { flex: 1, height: 6, backgroundColor: "#2A3826", borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: "#7DB068", borderRadius: 3 },
  progressText: { fontSize: 12, color: "#8A9E85", fontFamily: "Inter_500Medium" },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16, alignItems: "center" },
  statChip: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#1E2A1A", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: "#2A3826" },
  statChipText: { fontSize: 11, color: "#B8CDB4", fontFamily: "Inter_500Medium" },
  catChip: { marginLeft: "auto", backgroundColor: "rgba(125,176,104,0.12)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: "rgba(125,176,104,0.22)" },
  catChipText: { fontSize: 10, color: "#9FCC88", fontFamily: "Inter_600SemiBold" },

  questionCard: { backgroundColor: "#1A2416", borderRadius: 20, padding: 28, alignItems: "center", marginBottom: 18, borderWidth: 1, borderColor: "#2A3826" },
  questionLabel: { fontSize: 10, color: "#8A9E85", fontFamily: "Inter_600SemiBold", letterSpacing: 1.5, marginBottom: 14 },
  questionKiny: { fontSize: 38, fontWeight: "800", color: "#7DB068", fontFamily: "Inter_700Bold", marginBottom: 12, textAlign: "center" },
  pronRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  pronText: { fontSize: 13, color: "#8A9E85", fontFamily: "Inter_400Regular", fontStyle: "italic" },

  optionsWrap: { gap: 10, marginBottom: 16 },
  optBtn: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#1E2A1A", borderRadius: 14, paddingHorizontal: 18, paddingVertical: 16, borderWidth: 2, borderColor: "#2A3826" },
  optBtnCorrect: { backgroundColor: "rgba(125,176,104,0.15)", borderColor: "#7DB068" },
  optBtnWrong: { backgroundColor: "rgba(231,76,60,0.12)", borderColor: "#E74C3C" },
  optBtnHint: { borderColor: "rgba(125,176,104,0.4)" },
  optText: { fontSize: 16, color: "#FFF", fontFamily: "Inter_600SemiBold" },
  optTextCorrect: { color: "#7DB068" },
  optTextWrong: { color: "#E74C3C" },

  feedback: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 12, padding: 12, marginBottom: 12 },
  feedbackCorrect: { backgroundColor: "rgba(125,176,104,0.12)", borderWidth: 1, borderColor: "rgba(125,176,104,0.25)" },
  feedbackWrong: { backgroundColor: "rgba(231,76,60,0.1)", borderWidth: 1, borderColor: "rgba(231,76,60,0.25)" },
  feedbackText: { fontSize: 13, fontFamily: "Inter_600SemiBold", flex: 1 },

  nextBtn: { backgroundColor: "#7DB068", borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  nextBtnText: { fontSize: 15, fontWeight: "700", color: "#1A2416", fontFamily: "Inter_700Bold" },

  finishWrap: { alignItems: "center", justifyContent: "center", padding: 20, flexGrow: 1 },
  finishCard: { backgroundColor: "#1A2416", borderRadius: 24, padding: 28, alignItems: "center", width: "100%", borderWidth: 1, borderColor: "#2A3826" },
  finishEmoji: { fontSize: 52, marginBottom: 12 },
  finishGrade: { fontSize: 20, fontWeight: "800", color: "#FFF", fontFamily: "Inter_700Bold", marginBottom: 6, textAlign: "center" },
  finishScore: { fontSize: 44, fontWeight: "800", color: "#7DB068", fontFamily: "Inter_700Bold" },
  finishPct: { fontSize: 14, color: "#8A9E85", fontFamily: "Inter_400Regular", marginBottom: 16 },
  finishBar: { width: "100%", height: 8, backgroundColor: "#2A3826", borderRadius: 4, marginBottom: 20 },
  finishFill: { height: 8, backgroundColor: "#7DB068", borderRadius: 4 },
  finishStats: { flexDirection: "row", width: "100%", marginBottom: 24 },
  finishStat: { flex: 1, alignItems: "center", gap: 4 },
  finishStatVal: { fontSize: 22, fontWeight: "800", fontFamily: "Inter_700Bold" },
  finishStatLabel: { fontSize: 11, color: "#8A9E85", fontFamily: "Inter_400Regular" },
  retryBtn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#7DB068", borderRadius: 14, paddingHorizontal: 28, paddingVertical: 14 },
  retryBtnText: { fontSize: 15, fontWeight: "700", color: "#1A2416", fontFamily: "Inter_700Bold" },

  /* Translator */
  transWrap: { paddingTop: 8 },
  translatorCard: { marginHorizontal: 16, backgroundColor: "#1A2416", borderRadius: 20, borderWidth: 1, borderColor: "#2A3826", overflow: "hidden", marginBottom: 12 },
  langBox: { padding: 16 },
  resultBox: { backgroundColor: "#111A0E" },
  langHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  langBadge: { backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  langBadgeDst: { backgroundColor: "rgba(125,176,104,0.1)", borderWidth: 1, borderColor: "rgba(125,176,104,0.2)" },
  langBadgeText: { fontSize: 11, color: "#B8CDB4", fontFamily: "Inter_600SemiBold" },
  langInput: { fontSize: 17, color: "#FFF", fontFamily: "Inter_400Regular", minHeight: 52, textAlignVertical: "top" },
  resultText: { fontSize: 17, color: "#7DB068", fontFamily: "Inter_600SemiBold", minHeight: 52, lineHeight: 26 },
  resultPlaceholder: { color: "#3A5030", fontFamily: "Inter_400Regular" },

  swapRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8, borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#2A3826", backgroundColor: "#151F12", gap: 10 },
  swapBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#243020", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#2A3826" },
  translateBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#7DB068", borderRadius: 10, paddingHorizontal: 16, paddingVertical: 9 },
  translateBtnText: { fontSize: 13, fontWeight: "700", color: "#1A2416", fontFamily: "Inter_700Bold" },

  tipBox: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 20, marginBottom: 10 },
  tipBoxText: { fontSize: 11, color: "#4A6040", fontFamily: "Inter_400Regular", flex: 1 },

  catScroll: { marginBottom: 10 },
  catTab: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#1A2416", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1, borderColor: "#2A3826" },
  catTabActive: { backgroundColor: "#7DB068", borderColor: "#7DB068" },
  catTabText: { fontSize: 12, color: "#7DB068", fontFamily: "Inter_600SemiBold" },
  catTabTextActive: { color: "#1A2416" },

  phraseList: { paddingHorizontal: 16, gap: 8 },
  phraseRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#1A2416", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: "#2A3826", gap: 10 },
  phraseMain: { flex: 1, gap: 2 },
  phraseEn: { fontSize: 14, color: "#FFF", fontFamily: "Inter_600SemiBold" },
  phraseKw: { fontSize: 12, color: "#7DB068", fontFamily: "Inter_400Regular" },
  pronChip: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  pronChipText: { fontSize: 10, color: "#4A6040", fontFamily: "Inter_400Regular", fontStyle: "italic" },
});
