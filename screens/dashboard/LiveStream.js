

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Text,
  ScrollView,
  Image,
  Pressable,
  SafeAreaView,
  Modal,
  Platform,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useVideoPlayer, VideoView } from "expo-video";
import { LinearGradient } from "expo-linear-gradient";
import { scale } from "react-native-size-matters";
import * as DocumentPicker from "expo-document-picker";

import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Icon2 from "react-native-vector-icons/MaterialIcons";
import Icon4 from "react-native-vector-icons/FontAwesome6";
import Icon5 from "react-native-vector-icons/FontAwesome";
import Icon3 from "react-native-vector-icons/SimpleLineIcons";
import SelectDropdown from "react-native-select-dropdown";

import { StatusBar } from "expo-status-bar";
import { TrendingData } from "../data";

const { width, height } = Dimensions.get("window");

/* -------------------- Small Presentational Bits (unchanged look) -------------------- */

const CategoryCheckBox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Text style={{ fontSize: scale(7), fontWeight: "700", color: isChecked ? "white" : "black" }}>
        {label}
      </Text>
    </View>
  </TouchableOpacity>
);

const PaymentMethodCheckBox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Text style={{ fontSize: scale(8), fontWeight: "900", color: isChecked ? "white" : "black" }}>
        {label}
      </Text>
    </View>
  </TouchableOpacity>
);

const AcceptCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Icon2
        name={isChecked ? "check-circle" : "radio-button-unchecked"}
        color={isChecked ? "#2B04DB" : "gray"}
        size={scale(20)}
      />
    </View>
  </TouchableOpacity>
);

/* -------------------- Donate Steps (kept same look) -------------------- */

const Step1 = ({
  onPrevious,
  setShow,
  onNext,
  showDonate,
  setModalVisible,
  category,
  donationList,
  selectedCategory,
  handleCheckCategory,
}) => (
  <View style={{ marginTop: scale(30) }}>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(10),
        justifyContent: "space-between",
      }}
    >
      <Text style={{ fontWeight: "700", fontSize: scale(14) }}>Donate</Text>

      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon4 name="x" size={scale(25)} />
        </Text>
      </TouchableOpacity>
    </View>

    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <View
        style={{
          width: scale(320),
          elevation: 5,
          backgroundColor: "#2B04DB",
          borderColor: "gray",
          borderWidth: 0.3,
          borderRadius: 20,
          marginTop: scale(50),
          height: scale(80),
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <Icon5 name="dollar" color="white" size={scale(8)} style={{ marginBottom: scale(10) }} />
          <Text style={{ color: "white", fontSize: scale(30) }}>0</Text>
        </View>
      </View>
    </View>

    <View style={{ justifyContent: "center", paddingHorizontal: scale(10), marginTop: scale(40) }}>
      <Text style={{ paddingHorizontal: scale(5), fontSize: scale(11) }}>Select Donation</Text>

      <SelectDropdown
        data={donationList}
        onSelect={(selectedItem) => {}}
        renderButton={(selectedItem, isOpened) => {
          return (
            <View style={styles.dropdownButtonStyle}>
              <Text style={styles.dropdownButtonTxtStyle}>
                {(selectedItem && selectedItem) || "Select Donation"}
              </Text>
              <Icon
                name={isOpened ? "chevron-up" : "chevron-down"}
                style={styles.dropdownButtonArrowStyle}
              />
            </View>
          );
        }}
        renderItem={(item, index, isSelected) => {
          return (
            <View
              style={{
                ...styles.dropdownItemStyle,
                ...(isSelected && { backgroundColor: "#D2D9DF" }),
              }}
            >
              <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
            </View>
          );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={styles.dropdownMenuStyle}
      />
    </View>

    <Text
      style={{
        fontWeight: "500",
        marginTop: scale(60),
        paddingHorizontal: scale(15),
        fontSize: scale(10),
      }}
    >
      Category
    </Text>

    <View style={{ paddingHorizontal: scale(10) }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: scale(12),
          alignSelf: "center",
          alignItems: "center",
        }}
      >
        {category.map((option) => (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleCheckCategory(option)}
            key={option}
          >
            <View
              key={option}
              style={{
                height: scale(30),
                width: scale(90),
                backgroundColor: selectedCategory === option ? "#2B04DB" : "transparent",
                marginTop: scale(10),
                borderWidth: 0.7,
                borderColor: selectedCategory === option ? "#2B04DB" : "gray",
                borderRadius: 50,
                justifyContent: "center",
                textAlign: "center",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <CategoryCheckBox
                key={option}
                label={option}
                isChecked={selectedCategory === option}
                onCheck={() => handleCheckCategory(option)}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ justifyContent: "center", marginTop: scale(100), alignItems: "center" }}>
        <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
          <View style={styles.btn2} onPress={onNext}>
            <Text style={{ fontSize: scale(13), fontWeight: "bold", color: "white" }}>Next</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const Step2 = ({
  onPrevious,
  setShow,
  onNext,
  currencyList,
  setModalVisible,
  showDonate,
  category,
  donationList,
  selectedCategory,
  handleCheckCategory,
}) => (
  <View style={{ marginTop: scale(20) }}>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(10),
        justifyContent: "space-between",
      }}
    >
      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(2) }}>
          <Icon2 name="arrow-back-ios" color="black" size={scale(17)} />
          <Text style={{ fontWeight: "700", fontSize: scale(14) }}>Donate</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon4 name="x" size={scale(25)} />
        </Text>
      </TouchableOpacity>
    </View>

    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <View
        style={{
          width: scale(300),
          elevation: 5,
          backgroundColor: "#2B04DB",
          borderColor: "gray",
          borderWidth: 0.3,
          borderRadius: 20,
          marginTop: scale(70),
          height: scale(80),
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <Icon5 name="dollar" color="white" size={scale(8)} style={{ marginBottom: scale(10) }} />
          <Text style={{ color: "white", fontSize: scale(30) }}>0</Text>
        </View>
      </View>
    </View>

    <View style={{ marginTop: scale(80) }}>
      <TextInput type="text" placeholder="Amount" style={styles.input3} />

      <View style={{ position: "absolute", right: scale(10), top:0 }} size={scale(15)}>
        <SelectDropdown
          data={currencyList}
          onSelect={(selectedItem) => {}}
          renderButton={(selectedItem, isOpened) => {
            return (
              <View style={styles.dropdownButtonStyle2}>
                <Text style={styles.dropdownButtonTxtStyle2}>
                  {(selectedItem && selectedItem) || "Select Currency"}
                </Text>
                <Icon
                  name={isOpened ? "chevron-up" : "chevron-down"}
                  style={styles.dropdownButtonArrowStyle}
                />
              </View>
            );
          }}
          renderItem={(item, index, isSelected) => {
            return (
              <View
                style={{
                  ...styles.dropdownItemStyle,
                  ...(isSelected && { backgroundColor: "#D2D9DF" }),
                }}
              >
                <Text style={styles.dropdownItemTxtStyle2}>{item}</Text>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
          dropdownStyle={styles.dropdownMenuStyle}
        />
      </View>
    </View>

    <View style={{ justifyContent: "center", marginTop: scale(80), alignItems: "center" }}>
      <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
        <View style={styles.btn2} onPress={onNext}>
          <Text style={{ fontSize: scale(13), fontWeight: "bold", color: "white" }}>Next</Text>
        </View>
      </TouchableOpacity>
    </View>
  </View>
);

const Step3 = ({
  onPrevious,
  setShow,
  onNext,
  setModalVisible,
  paymentMethodList,
  selectedPaymentMethod,
  handleCheckPaymentMethod,
}) => (
  <View style={{ marginTop: scale(20) }}>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(15),
        justifyContent: "space-between",
      }}
    >
      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(2) }}>
          <Icon2 name="arrow-back-ios" color="black" size={scale(14)} />
          <Text style={{ fontWeight: "700", fontSize: scale(14) }}>Donate</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon4 name="x" size={scale(25)} />
        </Text>
      </TouchableOpacity>
    </View>

    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <View
        style={{
          width: scale(320),
          elevation: 5,
          backgroundColor: "#2B04DB",
          borderColor: "gray",
          borderWidth: 0.3,
          borderRadius: 20,
          marginTop: scale(60),
          height: scale(80),
        }}
      >
        <View style={{ paddingHorizontal: scale(15), marginTop: scale(15) }}>
          <Text style={{ color: "whitesmoke", fontSize: scale(10), paddingVertical: scale(2) }}>$100</Text>
          <Text style={{ color: "whitesmoke", fontSize: scale(10), paddingVertical: scale(2) }}>
            General Mission
          </Text>
          <Text style={{ color: "whitesmoke", fontSize: scale(10), paddingVertical: scale(2) }}>
            One-Time Donation
          </Text>
        </View>
      </View>
    </View>

    <Text
      style={{
        fontWeight: "600",
        marginTop: scale(90),
        fontSize: scale(10),
        paddingHorizontal: scale(10),
      }}
    >
      Select Payment Method
    </Text>

    <View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: scale(3),
          flexWrap: "wrap",
          width: scale(310),
          alignSelf: "center",
          alignItems: "center",
        }}
      >
        {paymentMethodList.map((option) => (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleCheckPaymentMethod(option)}
            key={option}
          >
            <View
              key={option}
              style={{
                height: scale(30),
                width: scale(100),
                backgroundColor: selectedPaymentMethod === option ? "#2B04DB" : "transparent",
                marginTop: scale(15),
                borderWidth: 0.7,
                borderColor: selectedPaymentMethod === option ? "#2B04DB" : "gray",
                borderRadius: 50,
                justifyContent: "center",
                textAlign: "center",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <CategoryCheckBox
                key={option}
                label={option}
                isChecked={selectedPaymentMethod === option}
                onCheck={() => handleCheckPaymentMethod(option)}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ justifyContent: "center", marginTop: scale(70), alignItems: "center" }}>
        <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
          <View style={styles.btn2} onPress={onNext}>
            <Text style={{ fontSize: scale(13), fontWeight: "bold", color: "white" }}>Next</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const Step4 = ({
  onPrevious,
  setShow,
  onNext,
  showDonate,
  setModalVisible,
  handleCheckAccept,
  AcceptList,
  accept,
  CardList,
}) => (
  <View style={{ marginTop: scale(30) }}>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(10),
        justifyContent: "space-between",
      }}
    >
      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: scale(2) }}>
          <Icon2 name="arrow-back-ios" color="black" size={scale(17)} />
          <Text style={{ fontWeight: "700", fontSize: scale(14) }}>Donate</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon4 name="x" size={scale(25)} />
        </Text>
      </TouchableOpacity>
    </View>

    <View style={{ justifyContent: "center", marginTop: scale(50), alignItems: "center" }}>
      <SelectDropdown
        data={CardList}
        onSelect={(selectedItem) => {}}
        renderButton={(selectedItem, isOpened) => {
          return (
            <View style={styles.dropdownButtonStyle}>
              <Text style={styles.dropdownButtonTxtStyle}>
                {(selectedItem && selectedItem) || "Choose Card"}
              </Text>
              <Icon
                name={isOpened ? "chevron-up" : "chevron-down"}
                style={styles.dropdownButtonArrowStyle}
              />
            </View>
          );
        }}
        renderItem={(item, index, isSelected) => {
          return (
            <View
              style={{
                ...styles.dropdownItemStyle,
                ...(isSelected && { backgroundColor: "#D2D9DF" }),
              }}
            >
              <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
            </View>
          );
        }}
        showsVerticalScrollIndicator={false}
        dropdownStyle={styles.dropdownMenuStyle}
      />

      <View style={{ marginTop: scale(30) }}>
        <TextInput type="text" placeholder="Name on Card" style={styles.focusedInput} />
      </View>

      <View style={{ marginTop: scale(30) }}>
        <TextInput type="text" placeholder="Card number" style={styles.focusedInput} />
        <Image
          source={require("../../images/Mastercard.png")}
          style={{ position: "absolute", right: scale(10), top: scale(13) }}
        />
      </View>

      <View style={{ flexDirection: "row", marginTop: scale(30), gap: scale(15) }}>
        <View>
          <TextInput
            type="text"
            placeholder="Expiry Date"
            style={{
              height: scale(35),
              padding: 10,
              width: scale(140),
              borderRadius: 12,
              borderWidth: 0.6,
            }}
          />
        </View>

        <View>
          <TextInput
            type="text"
            placeholder="CVV"
            style={{
              height: scale(35),
              padding: 10,
              width: scale(140),
              borderRadius: 12,
              borderWidth: 0.6,
            }}
          />
        </View>
      </View>
    </View>

    <View
      style={{
        alignItems: "center",
        flexDirection: "row",
        gap: scale(15),
        paddingHorizontal: scale(10),
        marginTop: scale(50),
      }}
    >
      {AcceptList.map((option) => (
        <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheckAccept(option)} key={option}>
          <View key={option}>
            <AcceptCheckbox
              key={option}
              label={option}
              isChecked={accept === option}
              onCheck={() => handleCheckAccept(option)}
            />
          </View>
        </TouchableOpacity>
      ))}

      <View>
        <Text style={{ fontSize: scale(10) }}>“Clicking” donate will charge your account.</Text>
        <Text style={{ fontSize: scale(10), marginTop: scale(2) }}>do you wish to continue?</Text>
      </View>
    </View>

    <View style={{ justifyContent: "center", marginTop: scale(80), alignItems: "center" }}>
      <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
        <View style={styles.btn2} onPress={onNext}>
          <Text style={{ fontSize: scale(13), fontWeight: "bold", color: "white" }}>Donate</Text>
        </View>
      </TouchableOpacity>
    </View>
  </View>
);

const Step5 = ({
  onPrevious,
  setShow,
  onNext,
  showDonate,
  setModalVisible,
  handleCheckAccept,
  AcceptList,
  accept,
  CardList,
}) => (
  <View style={{ marginTop: scale(30) }}>
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
        <View style={{ flexDirection: "row", gap: scale(2) }}>
          <Icon2 name="arrow-back-ios" color="black" size={scale(17)} />
          <Text style={{ fontWeight: "700", fontSize: scale(14) }}>Donation Complete</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon4 name="x" size={scale(25)} />
        </Text>
      </TouchableOpacity>
    </View>

    <Image
      source={require("../../images/Group.png")}
      style={{ marginTop: scale(120), width: scale(280), height: scale(200) }}
    />

    <View style={{ justifyContent: "center", alignItems: "center", marginTop: scale(40) }}>
      <Text>You have Successfully Transferred </Text>
      <Text style={{ color: "red" }}>
        $100 <Text style={{ color: "black" }}>to HOTR church!</Text>
      </Text>
    </View>

    <View
      style={{
        alignItems: "center",
        flexDirection: "row",
        gap: scale(15),
        justifyContent: "center",
        marginTop: scale(50),
      }}
    >
      {AcceptList.map((option) => (
        <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheckAccept(option)} key={option}>
          <View key={option}>
            <AcceptCheckbox
              key={option}
              label={option}
              isChecked={accept === option}
              onCheck={() => handleCheckAccept(option)}
            />
          </View>
        </TouchableOpacity>
      ))}

      <View>
        <Text style={{ fontSize: scale(10) }}>Save card information</Text>
      </View>
    </View>
  </View>
);

const steps = [Step1, Step2, Step3, Step4, Step5];

/* -------------------- Helpers for smooth modal + step transition -------------------- */

function SmoothModal({ visible, onRequestClose, children }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 7, tension: 60, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 160, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 0.96, duration: 160, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

 

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onRequestClose}>
      <View style={styles.modalOverlay}>
        <Animated.View style={[styles.modalCard, { opacity, transform: [{ scale: scaleAnim }] }]}>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

// tiny slide-in/out between steps (keeps look exactly the same)
function useStepTransition(stepIndex) {
  const x = useRef(new Animated.Value(0)).current;
  const prev = useRef(stepIndex);

  useEffect(() => {
    const dir = stepIndex >= prev.current ? 1 : -1;
    x.setValue(dir * 20);
    Animated.timing(x, { toValue: 0, duration: 180, useNativeDriver: true }).start();
    prev.current = stepIndex;
  }, [stepIndex]);

  return x;
}

/* -------------------- Main Screen -------------------- */

export default function LiveStream() {
  const navigation = useNavigation();

  const [hearts, setHearts] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [floatingComments, setFloatingComments] = useState([]);

  const [controlsVisible, setControlsVisible] = useState(true);
  const controlsTimeout = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const [testimony, setTestimony] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const CurrentStepComponent = steps[currentStep];
  const [text, onChangeText] = useState("");
  const [comment, showComment] = useState(false);
  const [donate, showDonate] = useState(false);
  const [liveStream, showEndLiveStream] = useState(false);
  const [show, setShow] = useState(false);

  const [active, setActive] = useState("testimony");
  const [selectedCategory, setSelectedCategory] = useState("One-time");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("Pay with Card");
  const [accept, setAccept] = useState(null);

  const [commentText, setCommentText] = useState(null);

  const [modalVisible, setModalVisible] = useState(false);

  // NEW: file upload
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadError, setUploadError] = useState(null);
  const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB

  const category = ["One-time", "Weekly", "Monthly"];
  const donationList = ["Tithes", "General Mission", "Seed Faith", "Offering", "Church Building"];
  const currencyList = ["VND (Viet Nam Dong)", "USD (Dollar)", "Naira", "NT$ (Taiwan Dollar)", "J$ (Jamaika Dollar)"];

  const paymentMethodList = ["Pay with Card", "Direct Deposit", "Transfer", "Pay with Crypto"];
  const CardList = ["Access Bank", "First Bank", "UBA", "Fidelity Bank"];
  const AcceptList = ["yes"];

  const addComment = (text) => {
    if (!text?.trim()) return;
    const id = Date.now();
    setFloatingComments((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setFloatingComments((prev) => prev.filter((c) => c.id !== id));
    }, 3000);
  };

  const MoveAway = () => {
    setModalVisible(false);
    navigation.navigate("Home");
  };

  const CommentDrawer = () => {
    setModalVisible(true);
    showComment(true);
    showDonate(false);
    showEndLiveStream(false);
  };

  const DonateDrawer = () => {
    setModalVisible(true);
    showDonate(true);
    showComment(false);
    showEndLiveStream(false);
  };

  const EndLiveStreamDrawer = () => {
    setModalVisible(true);
    showDonate(false);
    showComment(false);
    showEndLiveStream(true);
    if (isPlaying) {
      player.pause();
    }
  };

  const handleCheckCategory = (option) => {
    setSelectedCategory(option === selectedCategory ? null : option);
  };

  const handleCheckAccept = (option) => {
    setAccept(option === accept ? null : option);
  };

  const handleCheckPaymentMethod = (option) => {
    setSelectedPaymentMethod(option === selectedPaymentMethod ? null : option);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  };

  // Expo video player
  const player = useVideoPlayer(require("../../assets/videos/praise.mp4"), (player) => {
    player.play();
    player.loop = true;
  });

  useFocusEffect(
    useCallback(() => {
      player.play();
      return () => {
        player.pause();
      };
    }, [player])
  );

  // floating hearts
  const spawnHeart = (emoji) => {
    const id = Date.now() + Math.random();
    const animatedValue = new Animated.Value(0);
    setHearts((prev) => [...prev, { id, emoji, animatedValue }]);

    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: true,
    }).start(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    });
  };

  // toast notification
  const spawnToast = (user) => {
    const id = Date.now() + Math.random();
    const animatedValue = new Animated.Value(0);
    setToasts((prev) => [...prev, { id, user, animatedValue }]);

    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    });
  };

  // users with profile pics
  useEffect(() => {
    const users = [
      { name: "Blessing", avatar: "https://i.pravatar.cc/100?img=1" },
      { name: "John", avatar: "https://i.pravatar.cc/100?img=2" },
      { name: "Mary", avatar: "https://i.pravatar.cc/100?img=3" },
      { name: "Samuel", avatar: "https://i.pravatar.cc/100?img=4" },
      { name: "Ruth", avatar: "https://i.pravatar.cc/100?img=5" },
      { name: "David", avatar: "https://i.pravatar.cc/100?img=6" },
      { name: "Joy", avatar: "https://i.pravatar.cc/100?img=7" },
      { name: "Daniel", avatar: "https://i.pravatar.cc/100?img=8" },
      { name: "Grace", avatar: "https://i.pravatar.cc/100?img=9" },
      { name: "Michael", avatar: "https://i.pravatar.cc/100?img=10" },
    ];

    let index = 0;
    const interval = setInterval(() => {
      spawnToast(users[index]);
      index = (index + 1) % users.length;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    };
  }, []);

  const handleScreenTap = () => {
    setControlsVisible(true);
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => {
      setControlsVisible(false);
    }, 3000);
  };

  function AnimatedComment({ text }) {
    const translateY = useRef(new Animated.Value(0)).current;
    const opacity = useRef(new Animated.Value(1)).current;

    useEffect(() => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -150,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    return (
      <Animated.View
        style={{
          position: "absolute",
          bottom: 80,
          left: 20,
          transform: [{ translateY }],
          opacity,
          backgroundColor: "rgba(0,0,0,0.6)",
          paddingHorizontal: 10,
          paddingVertical: 6,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "#fff" }}>{text}</Text>
      </Animated.View>
    );
  }

  // File upload handler (Expo)
  const handleBrowseFile = async () => {
    try {
      setUploadError(null);
      const res = await DocumentPicker.getDocumentAsync({
        type: ["video/mp4"],
        multiple: false,
        copyToCacheDirectory: true,
      });
      if (res.canceled) return;

      const file = res.assets?.[0];
      if (!file) return;

      const sizeOk = typeof file.size === "number" ? file.size <= MAX_VIDEO_BYTES : true;
      const extOk = (file.name || "").toLowerCase().endsWith(".mp4");

      if (!extOk) {
        setUploadError("Only MP4 files are allowed.");
        setSelectedFile(null);
        return;
      }
      if (!sizeOk) {
        setUploadError("File must be 50MB or less.");
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
    } catch (e) {
      setUploadError("Could not open file picker.");
    }
  };

  const stepShift = useStepTransition(currentStep);

  return (
    <Pressable style={{ flex: 1, backgroundColor: "black" }} onPress={handleScreenTap}>
      <StatusBar style="light" />

      {/* Video */}
      <VideoView style={StyleSheet.absoluteFill} player={player} contentFit="cover" nativeControls={false} />

      {/* TOP BAR */}
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: scale(20),
          marginTop: scale(40),
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", gap: scale(10), alignItems: "center" }}>
          <View
            style={{
              flexDirection: "row",
              paddingHorizontal: scale(10),
              alignItems: "center",
              gap: scale(10),
            }}
          >
            <Image
              source={{ uri: "https://i.pravatar.cc/100?img=1" }}
              style={{
                width: scale(30),
                height: scale(30),
                borderRadius: 50,
                resizeMode: "cover",
              }}
            />
            <Text style={{ fontWeight: "600", fontSize: scale(10), color: "white" }}>hdhdhjchdj</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: scale(15), alignItems: "center" }}>
          <View style={styles.viewersPill}>
            <Icon name="eye" size={14} color="#fff" />
            <Text style={styles.viewersText}>70</Text>
          </View>

          <View style={styles.livePill}>
            <Text style={styles.liveText}>Live</Text>
          </View>

          <TouchableOpacity activeOpacity={0.8} onPress={EndLiveStreamDrawer}>
            <Icon4 name="x" size={scale(17)} color="white" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon name="dots-vertical" color="white" size={scale(20)} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom gradient */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.6)", "rgba(0,0,0,0.9)"]}
        style={styles.bottomGradient}
      />

      {/* Floating hearts */}
      {hearts.map(({ id, emoji, animatedValue }) => {
        const translateY = animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -height * 0.5],
        });
        const opacity = animatedValue.interpolate({
          inputRange: [0, 0.7, 1],
          outputRange: [1, 1, 0],
        });
        const scaleAnim = animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.8],
        });
        return (
          <Animated.Text
            key={id}
            style={[
              styles.floatingHeart,
              {
                transform: [{ translateY }, { scale: scaleAnim }],
                opacity,
                left: 40 + Math.random() * 60,
              },
            ]}
          >
            {emoji}
          </Animated.Text>
        );
      })}

      {/* Toasts */}
      <View style={styles.toastContainer}>
        {toasts.map(({ id, user, animatedValue }) => {
          const translateY = animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -120],
          });
          const opacity = animatedValue.interpolate({
            inputRange: [0, 0.8, 1],
            outputRange: [1, 1, 0],
          });
          return (
            <Animated.View key={id} style={[styles.toast, { opacity, transform: [{ translateY }] }]}>
              <Image source={{ uri: user.avatar }} style={styles.toastAvatar} />
              <Text style={styles.toastText}>{user.name} joined</Text>
            </Animated.View>
          );
        })}
      </View>

      {floatingComments.map((comment) => (
        <AnimatedComment key={comment.id} text={comment.text} />
      ))}

      {/* Reactions */}
      <View style={styles.reactionsRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: "center" }}>
          {["❤️", "👍", "🔥", "👏", "😂", "🎉", "🙏", "😮"].map((emoji) => (
            <TouchableOpacity key={emoji} onPress={() => spawnHeart(emoji)} style={styles.reactionCircle}>
              <Text style={{ fontSize: 24 }}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Modal (SMOOTH) */}
      <SafeAreaView style={styles.centeredView}>
        <SmoothModal visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalInnerContainer}>
            {/* DONATE */}
            {donate && (
              <View style={{ justifyContent: "center", alignItems: "center" }}>
                <Animated.View style={{ transform: [{ translateX: stepShift }] }}>
                  <CurrentStepComponent
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    donationList={donationList}
                    handleCheckCategory={handleCheckCategory}
                    category={category}
                    selectedCategory={selectedCategory}
                    showDonate={showDonate}
                    setShow={setShow}
                    currencyList={currencyList}
                    handleCheckPaymentMethod={handleCheckPaymentMethod}
                    paymentMethodList={paymentMethodList}
                    selectedPaymentMethod={selectedPaymentMethod}
                    CardList={CardList}
                    handleCheckAccept={handleCheckAccept}
                    AcceptList={AcceptList}
                    accept={accept}
                    setModalVisible={setModalVisible}
                  />
                </Animated.View>
              </View>
            )}

            {/* COMMENT */}
            {comment && (
              <View>
                {/* Header */}
                <View style={{ backgroundColor: "#218073", height: scale(100) }}>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Text style={{ position: "absolute", right: scale(25), top: scale(25) }}>
                      <Icon4 name="x" size={scale(20)} color="white" />
                    </Text>
                  </TouchableOpacity>

                  <View
                    style={{
                      marginTop: scale(70),
                      flexDirection: "row",
                      gap: scale(100),
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <TouchableOpacity activeOpacity={0.5} onPress={() => setActive("prayer")}>
                      <Text
                        style={{
                          color: active === "prayer" ? "white" : "black",
                          fontSize: scale(13),
                          fontWeight: "600",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        Prayer
                      </Text>
                      {active === "prayer" && (
                        <View
                          style={{
                            borderWidth: 1,
                            borderColor: active === "prayer" ? "white" : "black",
                            width: scale(70),
                            marginTop: scale(8),
                          }}
                        />
                      )}
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.5} onPress={() => setActive("testimony")}>
                      <Text
                        style={{
                          color: active === "testimony" || "request" ? "white" : "black",
                          alignItems: "center",
                          fontSize: scale(13),
                          fontWeight: "600",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        Testimony
                      </Text>
                      {active === "testimony" && (
                        <View
                          style={{
                            borderWidth: 1,
                            borderColor: active === "testimony" || "request" ? "white" : "black",
                            width: scale(80),
                            marginTop: scale(10),
                          }}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>

                {/* TESTIMONY TAB */}
                {active === "testimony" && (
                  <View style={{ justifyContent: "center", alignItems: "center", marginTop: scale(50) }}>
                    <Text style={{ fontSize: scale(13), paddingHorizontal: scale(30), fontWeight: "500" }}>
                      You can request to share your testimony live or upload a pre-recorded testimony video.
                    </Text>

                    <View style={{ marginTop: scale(40) }}>
                      <SafeAreaView
                        style={{
                          borderBottomColor: "#000",
                          borderColor: "gray",
                          width: scale(300),
                          borderRadius: 15,
                          height: scale(50),
                          borderWidth: 1,
                        }}
                      >
                        <TextInput
                          type="text"
                          editable
                          multiline
                          numberOfLines={10}
                          maxLength={200}
                          style={{ padding: scale(13), borderColor: "gray" }}
                          onChangeText={(text) => setTestimony(text)}
                          value={testimony}
                          placeholder="Upload your pre recorded testimony"
                        />
                      </SafeAreaView>

                      <Icon5
                        name="send"
                        style={{ position: "absolute", right: scale(20), bottom: scale(15) }}
                        size={scale(17)}
                      />
                    </View>

                    <View
                      style={{
                        width: scale(300),
                        elevation: 5,
                        backgroundColor: "whitesmoke",
                        borderColor: "gray",
                        borderWidth: 0.3,
                        borderRadius: 20,
                        marginTop: scale(50),
                        height: scale(80),
                      }}
                    >
                      <View
                        style={{
                          marginTop: scale(20),
                          paddingHorizontal: scale(15),
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <View style={{ flexDirection: "row", gap: scale(10), justifyContent: "center", alignItems: "center" }}>
                          <Image
                            source={require("../../images/TimeCircles.png")}
                            style={{ width: scale(40), resizeMode: "cover", height: scale(40), borderRadius: 10 }}
                          />
                          <View>
                            <Text style={{ fontSize: scale(9) }}>Testimony Coins</Text>
                            <Text style={{ fontSize: scale(9), marginTop: scale(5) }}>15</Text>
                          </View>
                        </View>

                        <TouchableOpacity activeOpacity={0.7}>
                          <Text style={{ fontSize: scale(10), fontWeight: "600", color: "#4317FF" }}>Buy More</Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View
                      style={{
                        marginTop: scale(40),
                        backgroundColor: "#218073",
                        borderRadius: 50,
                        width: scale(270),
                        height: scale(40),
                        flexDirection: "row",
                        alignItems: "center",
                        gap: scale(10),
                        paddingHorizontal: scale(10),
                      }}
                    >
                      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                          <Text
                            style={{
                              fontWeight: "600",
                              paddingHorizontal: scale(10),
                              color: "whitesmoke",
                              fontSize: scale(9),
                            }}
                          >
                            Do you want to Share your Testimony Live?
                          </Text>
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                          <View style={{ borderWidth: 1, borderColor: "black", height: scale(40), width: scale(1) }} />
                        </View>

                        <TouchableOpacity activeOpacity={0.4} onPress={() => setActive("request")}>
                          <Text style={{ color: "white", paddingHorizontal: scale(20), fontWeight: "600", fontSize: scale(9) }}>
                            Request
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View style={{ marginTop: scale(45), flexDirection: "row", alignItems: "center", paddingHorizontal: scale(50) }}>
                      <Image
                        source={require("../../images/Icons.png")}
                        style={{ width: scale(40), resizeMode: "cover", height: scale(40), borderRadius: 10 }}
                      />
                      <Text style={{ paddingHorizontal: scale(20), fontWeight: "600" }}>
                        DayStar can show your testimony on their live stream.
                      </Text>
                    </View>
                  </View>
                )}

                {/* PRAYER TAB */}
                {active === "prayer" && (
                  <View
                    style={{
                      paddingHorizontal: scale(20),
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: scale(80),
                    }}
                  >
                    <Text style={{ fontSize: scale(10), paddingHorizontal: scale(15), fontWeight: "500" }}>
                      DayStar can show your Prayer Request on their Live Stream.
                    </Text>

                    <View style={{ marginTop: scale(40) }}>
                      <SafeAreaView
                        style={{
                          borderBottomColor: "#000",
                          width: scale(300),
                          borderRadius: 15,
                          height: scale(150),
                          borderWidth: 1,
                        }}
                      >
                        <TextInput
                          type="text"
                          editable
                          multiline
                          numberOfLines={6}
                          maxLength={200}
                          style={{ padding: scale(10) }}
                          onChangeText={(text) => setTestimony(text)}
                          value={testimony}
                          placeholder="Write your Prayer Request..."
                        />
                      </SafeAreaView>

                      <Icon5
                        name="send"
                        style={{ position: "absolute", right: scale(20), bottom: scale(15) }}
                        size={scale(17)}
                      />
                    </View>
                  </View>
                )}

                {/* REQUEST TAB (UPLOAD) */}
                {active === "request" && (
                  <View style={{ paddingHorizontal: scale(20), justifyContent: "center", marginTop: scale(40) }}>
                    <Text style={{ fontWeight: "600", fontSize: scale(15) }}>Media Upload</Text>

                    <Text style={{ fontSize: scale(10), marginTop: scale(20), fontWeight: "500" }}>
                      Add your pre- recorded testimony here, and you can upload only 1 video file in MP4 formats, up to 50MB
                    </Text>

                    <View
                      style={{
                        alignItems: "center",
                        paddingVertical: scale(20),
                        marginTop: scale(40),
                        width: scale(270),
                        borderRadius: 15,
                        height: scale(200),
                        borderWidth: 1,
                        borderStyle: "dashed",
                        margin:'auto'
                      }}
                    >
                      <Image
                        source={require("../../images/upload.png")}
                        style={{ width: scale(40), resizeMode: "cover", height: scale(40), borderRadius: 10 }}
                      />

                      <Text style={{ marginTop: scale(15), fontWeight: "500" }}>
                        Drag your file to start uploading
                      </Text>

                      <View
                        style={{
                          marginTop: scale(20),
                          flexDirection: "row",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: scale(5),
                        }}
                      >
                        <Image source={require("../../images/line.png")} style={{ resizeMode: "cover", borderRadius: 10 }} />
                        <Text style={{ color: "#858587ff" }}>OR</Text>
                        <Image source={require("../../images/line.png")} style={{ resizeMode: "cover", borderRadius: 10 }} />
                      </View>

                      <TouchableOpacity activeOpacity={0.6} onPress={handleBrowseFile}>
                        <View
                          style={{
                            marginTop: scale(20),
                            borderWidth: 1,
                            borderRadius: 10,
                            borderColor: "#218073",
                            padding: scale(13),
                          }}
                        >
                          <Text style={{ fontWeight: "500", color: "#218073" }}>Browse File</Text>
                        </View>
                      </TouchableOpacity>

                      {selectedFile && (
                        <Text style={{ marginTop: scale(10), fontSize: scale(9) }}>
                          Selected: {selectedFile.name}{" "}
                          {typeof selectedFile.size === "number" ? `(${(selectedFile.size / (1024 * 1024)).toFixed(1)}MB)` : ""}
                        </Text>
                      )}
                      {!!uploadError && (
                        <Text style={{ marginTop: scale(30), fontSize: scale(9), color: "red" }}>{uploadError}</Text>
                      )}
                    </View>
                  </View>
                )}
              </View>
            )}

            {/* END OF LIVE STREAM */}
            {liveStream && (
              <View style={{ backgroundColor: "rgba(156, 153, 153, 0.9)", flex: 1 }}>
                <View style={{ backgroundColor: "white", zIndex: -1 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      flexWrap: "wrap",
                      marginTop: scale(10),
                      width: scale(370),
                      paddingHorizontal:8
                    
                    }}
                  >
                    {TrendingData &&
                      TrendingData.map((item) => (
                        <View key={item?.id} style={{ display: "flex" }}>
                          <View style={{ flexDirection: "row", paddingHorizontal: scale(5), paddingVertical: scale(5) }}>
                            <Image
                              source={{ uri: item.image }}
                              style={{ width: scale(95), borderRadius: 5, height: scale(70) }}
                            />
                          </View>
                        </View>
                      ))}

                    {TrendingData &&
                      TrendingData.map((item) => (
                        <View key={item?.id + "-b"} style={{ display: "flex" }}>
                          <View style={{ flexDirection: "row", paddingHorizontal: scale(5), paddingVertical: scale(5) }}>
                            <Image
                              source={{ uri: item.image }}
                              style={{ width: scale(95), borderRadius: 5, height: scale(70) }}
                            />
                          </View>
                        </View>
                      ))}

                    {TrendingData &&
                      TrendingData.map((item) => (
                        <View key={item?.id + "-c"} style={{ display: "flex" }}>
                          <View style={{ flexDirection: "row", paddingHorizontal: scale(5), paddingVertical: scale(5) }}>
                            <Image
                              source={{ uri: item.image }}
                              style={{ width: scale(95), borderRadius: 5, height: scale(70) }}
                            />
                          </View>
                        </View>
                      ))}

                    {TrendingData &&
                      TrendingData.map((item) => (
                        <View key={item?.id + "-d"} style={{ display: "flex" }}>
                          <View style={{ flexDirection: "row", paddingHorizontal: scale(5), paddingVertical: scale(5) }}>
                            <Image
                              source={{ uri: item.image }}
                              style={{ width: scale(95), borderRadius: 5, height: scale(70) }}
                            />
                          </View>
                        </View>
                      ))}


                  </View>
                </View>

                <View
                  style={{
                    marginTop: scale(30),
                    position: "absolute",
                    right: scale(10),
                    paddingHorizontal: scale(25),
                    alignItems: "center",
                  }}
                >
                  <TouchableOpacity onPress={MoveAway}>
                    <Text>
                      <Icon4 name="x" size={scale(25)} color="white" />
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={{ position: "absolute", top: scale(270), width: scale(330),  alignItems: "center" }}>
                  <Text
                    style={{
                      fontWeight: "800",
                      color: "#2B04DB",
                      alignItems: "center",
                      textAlign: "center",
                      fontSize: scale(20),
                    }}
                  >
                    End Of Live Stream
                  </Text>
                  <Text style={{ fontWeight: "800", color: "black", fontSize: scale(15), marginTop: scale(5) }}>
                    Thank you for Worshipping With Us!
                  </Text>
                  <Text style={{ marginTop: scale(20), fontSize: scale(13), fontWeight: "700" }}>
                    Stay connected, keep growing, and share the{" "}
                  </Text>
                  <Text style={{ marginTop: scale(3), fontSize: scale(13), fontWeight: "700" }}>
                    experience with others.
                  </Text>

                  <TouchableOpacity activeOpacity={0.6}>
                    <View style={{ flexDirection: "row", marginTop: scale(30), gap: scale(10), alignItems: "center" }}>
                      <Text style={{ fontSize: scale(13), color: "#218073", fontWeight: "600" }}>
                        Join other Live stream
                      </Text>
                      <Text>
                        <Icon2 name="arrow-forward-ios" size={scale(17)} color="#218073" />
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <View style={{ justifyContent: "center", marginTop: scale(30), alignItems: "center" }}>
                    <TouchableOpacity activeOpacity={0.7}>
                      <View
                        style={{
                          height: scale(45),
                          width: scale(250),
                          backgroundColor: "#2B04DB",
                          borderWidth: 1,
                          borderColor: "gray",
                          borderRadius: 50,
                          justifyContent: "center",
                          textAlign: "center",
                          alignItems: "center",
                          margin:'auto'
                        }}
                      >
                        <Text style={{ fontSize: scale(13), fontWeight: "bold", color: "white" }}>
                          Share a Testimony
                        </Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.7}>
                      <View
                        style={{
                          marginTop: scale(20),
                          height: scale(45),
                          width: scale(250),
                          backgroundColor: "transparent",
                          borderWidth: 1,
                          borderColor: "#2B04DB",
                          borderRadius: 50,
                          justifyContent: "center",
                          textAlign: "center",
                          alignItems: "center",
                          
                        }}
                      >
                        <Text style={{ fontSize: scale(13), fontWeight: "bold", color: "#2B04DB" }}>
                          Support Worsship
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </View>
        </SmoothModal>
      </SafeAreaView>



















      {/* Bottom Controls — show on tap, auto-hide */}
      {controlsVisible && (
        <View
          style={{
            flexDirection: "row",
            position: "absolute",
            alignItems: "center",
            gap: scale(13),
            left: scale(10),
            bottom: scale(50),
          }}
        >
          <View>
            <TextInput
              style={styles.input}
              placeholder="Comment..."
              placeholderTextColor={"white"}
              value={commentText}
              onChangeText={setCommentText}
              onSubmitEditing={() => {
                addComment(commentText);
                setCommentText("");
              }}
              returnKeyType="send"
            />
          </View>

          <TouchableOpacity activeOpacity={0.7} onPress={CommentDrawer}>
            <Icon name="bookmark-box-multiple-outline" color="gray" size={scale(17)} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon2 name="share" color="gray" size={scale(17)} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon2 name="emoji-emotions" size={scale(17)} color="gray" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon name="bookmark-outline" color="gray" size={scale(17)} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.3} onPress={DonateDrawer}>
            <Icon name="hand-coin" color="gray" size={scale(17)} />
          </TouchableOpacity>
        </View>
      )}
    </Pressable>
  );
}

/* -------------------- Styles (kept look, added modal polish + responsiveness) -------------------- */

const styles = StyleSheet.create({
  bottomGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.45,
  },
  floatingHeart: {
    position: "absolute",
    bottom: 120,
    fontSize: 28,
  },
  toastContainer: {
    position: "absolute",
    left: 20,
    bottom: 160,
    alignItems: "flex-end",
  },
  toast: {
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  toastAvatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: 8,
  },
  toastText: {
    color: "#fff",
    fontSize: 12,
  },
  reactionsRow: {
    position: "absolute",
    left: scale(10),
    bottom: scale(100),
  },
  reactionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  viewersPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 16,
    gap: 6,
  },
  viewersText: { color: "white", fontWeight: "600", fontSize: 12 },
  livePill: {
    backgroundColor: "#E11D48",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  liveText: { color: "white", fontWeight: "700", fontSize: 12 },

  centeredView: {
    flex: 1,
    height:'100%'
  },

  // Comment input
  input: {
    height: scale(36),
    minWidth: scale(180),
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    color: "white",
  },

  // Dropdowns / Buttons (from your use)
  btn2: {
    height: scale(45),
    width: scale(300),
    backgroundColor: "#2B04DB",
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  input3: {
    height: scale(45),
    borderRadius: 12,
    borderWidth: 0.6,
    paddingHorizontal: 12,
    marginHorizontal: scale(10),
  },
  focusedInput: {
    height: scale(45),
    width: scale(300),
    borderRadius: 12,
    borderWidth: 0.6,
    paddingHorizontal: 12,
  },

  dropdownButtonStyle: {
    height: scale(45),
    width: scale(300),
    borderRadius: 12,
    borderWidth: 0.6,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
  },
  dropdownButtonTxtStyle: {
    fontSize: scale(12),
  },
  dropdownButtonArrowStyle: {
    fontSize: scale(18),
  },
  dropdownItemStyle: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownItemTxtStyle: {
    fontSize: scale(12),
  },
  dropdownMenuStyle: {
    borderRadius: 12,
  },

  dropdownButtonStyle2: {
    height: scale(45),
    width: scale(100),
    borderRadius: 12,
    borderWidth: 0.6,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
  },
  dropdownButtonTxtStyle2: {
    fontSize: scale(9),
  },
  dropdownItemTxtStyle2: {
    fontSize: scale(12),
  },

  checkboxContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },

  /* Modal polish */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(12),
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    maxHeight: "88%",
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  modalInnerContainer: {
    height:'100%',
   ///flex: 1,
   // paddingVertical: scale(10),
  },
});
