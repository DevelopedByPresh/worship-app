

import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  StyleSheet,
} from "react-native";
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import * as LocalAuthentication from "expo-local-authentication";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import LottieView from "lottie-react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { scale, verticalScale } from "react-native-size-matters";

const { width } = Dimensions.get("window");
const PRIMARY = "#2B04DB";
const BORDER = "#BDBDBD";
const STEPS_TOTAL = 10;

// Option row
const OptionRow = ({ label, selected, onPress }) => (
  <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.rowTouch}>
    <View style={[styles.optionRow, { borderColor: selected ? PRIMARY : BORDER }]}>
      <View style={styles.optionRowInner}>
        <Icon
          name={selected ? "check-circle" : "radio-button-unchecked"}
          size={scale(20)}
          color={selected ? PRIMARY : "gray"}
        />
        <Text style={styles.optionRowText}>{label}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

// Chip
const Chip = ({ label, selected, onPress, height = 35, minWidth = 90, fontSize = 10 }) => (
  <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={{ marginBottom: verticalScale(10) }}>
    <View
      style={[
        styles.chip,
        {
          height: scale(height),
          minWidth: scale(minWidth),
          backgroundColor: selected ? PRIMARY : "transparent",
          borderColor: selected ? PRIMARY : BORDER,
        },
      ]}
    >
      <Text style={[styles.chipText, { color: selected ? "white" : "black", fontSize: scale(fontSize) }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  </TouchableOpacity>
);

const ProfileSetUp = () => {
  const navigation = useNavigation();
  const animationRef = useRef(null);
  const sheetRef = useRef(null);

  // --- answers (arrays for multi-select steps)
  const [answers, setAnswers] = useState({
    age: null,
    journey: null,
    experience: [],   // multi
    churchStyle: [],  // multi
    denomination: [], // multi
    often: null,
    language: null,
    community: [],    // multi
    reminder: null,
  });



  const [currentStep, setCurrentStep] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const snapPoints = useMemo(() => ["70%"], []);

  // --- config
  const stepsConfig = useMemo(
    () => 
      [
      { key: "age", layout: "list", titleLines: ["Tell us a little About you.", "What is your Age range?"], bodyLines: ["We need this for better Personalization for Worsship", "content and Recommendation."], options: ["Under 18", "18 -34", "35 - 44", "45 - 64", "65+"], searchable: false, minSelect: 1 },
      { key: "journey", layout: "list", titleLines: ["What Best Describes Your", "Faith Journey?"], bodyLines: ["Please Select one, we will use this to Personalize", "your Feed."], options: ["I'm new to Faith", "I'm Growing in Faith", "I'm deeply Committed to Faith"], searchable: false, minSelect: 1 },
      { key: "experience", layout: "list", titleLines: ["What is your Prefered Worship", "Experience?"], bodyLines: ["You can select multiple, we will use this to personalize", "your Feed."], options: ["Live Streaming Sermons", "Worship Music and Choir Sessions", "Bible Study and Devotionals"], searchable: false, minSelect: 1 },
      { key: "churchStyle", layout: "list", titleLines: ["What is your Prefered Church", "Style?"], bodyLines: ["You can select multiple, we will use this to personalize", "your Feed."], options: ["Contemporary Worship", "Traditional Worship", "Spirit Filled / Charismatic Worship", "Bible Based Teaching"], searchable: false, minSelect: 1 },
      { key: "denomination", layout: "chips", titleLines: ["What Denomination Do you", "Prefer?"], bodyLines: ["You can select multiple, we will use this to personalize", "your Feed."], options: ["Celestial","Methodist","Baptist","Catholic","Pentecost","C & S","The Apostolic","Lutheran","Adventism","Anglican","CAC","Presbyterian"], searchable: true, minSelect: 1, chipProps: { height: 35, minWidth: 90, fontSize: 9 } },
      { key: "often", layout: "list", titleLines: ["How Often Do you Attend or Watch", "Church Services?"], bodyLines: ["Please Select one, we will use this to Personalize", "your Feed."], options: ["Weekly", "Daily", "Bi-Weekly"], searchable: false, minSelect: 1 },
      { key: "language", layout: "chips", titleLines: ["What Language Do you", "Prefer?"], bodyLines: ["Please Select one, we will use this to Personalize", "your Feed."], options: ["Igbo","French","Youruba","Hausa","English","Pidgin","Russian","Swahili","Italian","Spanish"], searchable: true, minSelect: 1, chipProps: { height: 30, minWidth: 90, fontSize: 10 } },
      { key: "community", layout: "chips", titleLines: ["Would You Like to Join a Community", "Group?"], bodyLines: ["You can select multiple, we will use this to personalize", "your Feed."], options: ["Bible Study","Prayer Group","Worship Group","Not Now","Word Study","Testimony Sharing"], searchable: true, minSelect: 1, chipProps: { height: 30, minWidth: 95, fontSize: 9 } },
      { key: "reminder", layout: "list", titleLines: ["Would you Like to Receive Daily", "faith Reminders?"], bodyLines: ["We will like to send you daily Verses and Inspirations", "to help grow your Faith."], options: ["Yes, send me Daily Verses and Inspiration", "No, I will check the App when i want"], searchable: false, minSelect: 1 },
      { key: "pledge", layout: "auth", titleLines: ["Make A Pledge to Your Faith", "Journey?"], bodyLines: ["I, Blessing Pledge to grow in My Faith, Stay Committed to","My worship Community, and use Worsship to seek","Share, and Strenghten my Relationship with God."], options: [], searchable: false },
    ],
    []
  );

  const step = stepsConfig[currentStep];

  const filteredOptions =
    step?.searchable && searchText.length > 0
      ? step.options.filter((o) => o.toLowerCase().includes(searchText.toLowerCase()))
      : step?.options || [];

  // --- multi-select logic
const multiSelectSteps = ["experience", "churchStyle", "denomination", "community"];

const select = (key, value) => {
  setAnswers((prev) => {
    if (multiSelectSteps.includes(key)) {
      const prevArr = Array.isArray(prev[key]) ? prev[key] : [];
      if (prevArr.includes(value)) {
        // remove if already selected
        return { ...prev, [key]: prevArr.filter((v) => v !== value) };
      } else {
        // add new selection (no limit)
        return { ...prev, [key]: [...prevArr, value] };
      }
    }

    // single-select fallback
    return { ...prev, [key]: prev[key] === value ? null : value };
  });
};

  // --- validation
  const hasMetMin = step?.minSelect
    ? Array.isArray(answers[step.key])
      ? answers[step.key].length >= step.minSelect
      : (answers[step.key] ? 1 : 0) >= step.minSelect
    : true;

  const nextDisabled = step.layout === "auth" ? false : !hasMetMin;

  // biometric auth
  const authenticate = async () => {
    const ok = await LocalAuthentication.hasHardwareAsync();
    if (!ok) return;
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Pledge to continue",
      fallbackLabel: "Enter Passcode",
      cancelLabel: "Cancel",
    });
    if (result.success) setShowSuccess(true);
  };

  // nav
  const onNext = () => {
    if (step.layout === "auth") {
      authenticate();
      return;
    }
    if (currentStep < STEPS_TOTAL - 1) {
      setSearchText("");
      setCurrentStep((s) => s + 1);
    }
  };

  const onPrev = () => {
    if (currentStep === 0) {
      navigation.goBack?.();
      return;
    }
    setSearchText("");
    setCurrentStep((s) => s - 1);
  };

  const progressPct = ((currentStep + 1) / STEPS_TOTAL) * 100;

  return (
    <View style={styles.container}>
      <StatusBar style='dark' />

      {/* Back */}
      <TouchableOpacity onPress={onPrev} activeOpacity={0.7} style={styles.backWrap}>
        <Icon name="arrow-back-ios" size={scale(23)} color="black" />
      </TouchableOpacity>

      {/* Step pill */}
      <View style={styles.stepPillWrap}>
        <View style={styles.stepPill}>
          <Text style={styles.stepPillText}>{currentStep + 1} of {STEPS_TOTAL}</Text>
        </View>
      </View>

      {/* Title */}
      <View style={styles.headerWrap}>
        {step.titleLines.map((t, idx) => (
          <Text key={`t-${idx}`} style={styles.headerTitle}>{t}</Text>
        ))}
        {step.bodyLines?.map((b, idx) => (
          <Text key={`b-${idx}`} style={styles.headerBody}>{b}</Text>
        ))}
      </View>

      {/* Progress */}
      {/* <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
      </View> */}

      {/* Search */}
      {step.searchable && (
        <View style={styles.searchWrap}>
          <TextInput
            placeholder="Search.."
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
          <Icon name="search" size={scale(14)} color="black" style={styles.searchIconLeft} />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")} style={styles.searchIconRightTouch}>
              <Icon name="cancel" size={scale(16)} color="black" />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Options */}
      <View style={styles.content}>
        {step.layout === "list" &&
          filteredOptions.map((opt) => (
            <OptionRow
              key={opt}
              label={opt}
              selected={Array.isArray(answers[step.key]) ? answers[step.key].includes(opt) : answers[step.key] === opt}
              onPress={() => select(step.key, opt)}
            />
          ))}

        {step.layout === "chips" && (
          <View style={styles.chipsGrid}>
            {filteredOptions.map((opt) => (
              <Chip
                key={opt}
                label={opt}
                selected={Array.isArray(answers[step.key]) ? answers[step.key].includes(opt) : answers[step.key] === opt}
                onPress={() => select(step.key, opt)}
                {...(step.chipProps || {})}
              />
            ))}
          </View>
        )}

        {step.layout === "auth" && (
          <TouchableOpacity activeOpacity={0.9} onPress={authenticate}>
            <View style={styles.lottieWrap}>
              <LottieView ref={animationRef} source={require("../../images/finger.json")} autoPlay loop style={styles.animation} />
              <View style={styles.fingerprintBadge}>
                <Image source={require("../../images/Frame.png")} style={{ width: scale(30), height: scale(30) }} resizeMode="contain" />
              </View>
            </View>
            <Text style={styles.fingerprintHint}>Kindly touch fingerprint to Pledge</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        {step.layout === 'auth' ? "":
        <TouchableOpacity activeOpacity={0.8} style={[styles.btn, styles.prevBtn]} onPress={onPrev}>
          <Text style={styles.prevText}>Previous</Text>
        </TouchableOpacity> }
     
        <TouchableOpacity activeOpacity={0.8} style={ step.layout === 'auth' ? '' :[styles.btn, styles.nextBtn, nextDisabled && { opacity: 0.5 }]} onPress={onNext} disabled={nextDisabled}>
          <Text style={styles.nextText}>{step.layout === "auth" ? "" : "Next"}</Text>
        </TouchableOpacity>
      </View>

      {/* Success */}
      {showSuccess && (
        <BottomSheet ref={sheetRef} index={0} snapPoints={snapPoints}>
          <BottomSheetScrollView contentContainerStyle={styles.sheetContent}>
            <Image source={require("../../images/SuccessMsg.png")} style={{ width: scale(250), height: verticalScale(220) }} resizeMode="contain" />
            <Text style={styles.successTitle}>Congrats!</Text>
            <Text style={styles.successSubtitle}>You have successfully Pledged!</Text>
            <TouchableOpacity activeOpacity={0.85} style={styles.sheetBtn} onPress={() => { setShowSuccess(false); navigation.navigate("Home"); }}>
              <Text style={styles.sheetBtnText}>Let's Worrship</Text>
            </TouchableOpacity>
          </BottomSheetScrollView>
        </BottomSheet>
      )}
    </View>
  );
};

export default ProfileSetUp;

const styles = StyleSheet.create({
  container: { flex: 1, width: width - scale(40), alignSelf: "center", paddingVertical:scale(30)  },
  backWrap: { paddingHorizontal: scale(4), paddingVertical: verticalScale(15) },
  stepPillWrap: { alignItems: "flex-end", marginTop: verticalScale(6) },
  stepPill: { backgroundColor:'#F1F2FF', borderColor: PRIMARY, paddingVertical: verticalScale(4), paddingHorizontal: scale(10), borderRadius: scale(999) },
  stepPillText: { color: PRIMARY, fontWeight: "700", fontSize: scale(11) },
  headerWrap: { marginTop: verticalScale(10) },
  headerTitle: { fontSize: scale(12), fontWeight: "800" },
  headerBody: { fontSize: scale(9), fontWeight: "300", marginTop: verticalScale(2) },
  progressTrack: { height: verticalScale(6), borderRadius: scale(999), backgroundColor: "#ECECEC", overflow: "hidden", marginTop: verticalScale(14) },
  progressFill: { height: "100%", backgroundColor: PRIMARY },
  searchWrap: { marginTop: verticalScale(14), alignItems: "center" },
  searchInput: { width: "100%", borderWidth: 1, borderColor: BORDER, borderRadius: scale(10), paddingVertical: verticalScale(8), paddingLeft: scale(30), paddingRight: scale(28), fontSize: scale(12) },
  searchIconLeft: { position: "absolute", left: scale(8), top: verticalScale(10) },
  searchIconRightTouch: { position: "absolute", right: scale(6), top: verticalScale(8), padding: scale(4) },
  content: { marginTop: verticalScale(14), flex: 1 },
  rowTouch: { marginBottom: verticalScale(10) },
  optionRow: { height: scale(50), width: "100%", borderWidth: 0.8, borderRadius: scale(10), justifyContent: "center" },
  optionRowInner: { flexDirection: "row", alignItems: "center", gap: scale(10), paddingLeft: scale(16) },
  optionRowText: { fontSize: scale(12) },
  chipsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: verticalScale(6) },
  chip: { borderRadius: scale(999), borderWidth: 0.8, paddingHorizontal: scale(14), alignItems: "center", justifyContent: "center" },
  chipText: { fontWeight: "900" },
  lottieWrap: { marginTop: verticalScale(25), alignItems: "center" },
  animation: { width: scale(180), height: scale(180) },
  fingerprintBadge: { width: scale(70), height: scale(70), borderRadius: scale(50), backgroundColor: PRIMARY, alignItems: "center", justifyContent: "center", position: "absolute", top: scale(55) },
  fingerprintHint: { fontSize: scale(11), textAlign: "center", fontWeight: "400", marginTop: verticalScale(8) },
  footer: { flexDirection: "row", justifyContent: "space-between", gap: scale(12), marginTop: verticalScale(12), marginBottom: verticalScale(40) },
  btn: { flex: 1, paddingVertical: verticalScale(10), borderRadius: scale(10) },
  prevBtn: { backgroundColor: "transparent", borderColor:PRIMARY, borderWidth:1,borderRadius:50 },
  prevText: { textAlign: "center", fontSize: scale(13), color: "black" },
  nextBtn: { backgroundColor: PRIMARY,borderRadius:50 },
  nextText:{ textAlign: "center", fontSize: scale(13), color: "white" },

    sheetContent: {
    alignItems: "center",
    padding: scale(20),
    paddingBottom: verticalScale(60),
  },
  successTitle: {
    fontWeight: "600",
    fontSize: scale(16),
    marginTop: verticalScale(8),
  },
  successSubtitle: {
    fontSize: scale(12),
    marginTop: verticalScale(5),
    textAlign: "center",
  },
  sheetBtn: {
    marginTop: verticalScale(30),
    backgroundColor: PRIMARY,
    paddingVertical: verticalScale(12),
    borderRadius: 50,
    width: scale(250),
  },
  sheetBtnText: {
    color: "white",
    textAlign: "center",
    fontSize: scale(14),
    fontWeight: "700",
  },
})
