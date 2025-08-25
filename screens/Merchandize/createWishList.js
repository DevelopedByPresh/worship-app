


import React, { useRef, useMemo, useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useNavigation } from '@react-navigation/native';

export default function CreateWishlist() {
    const navigation = useNavigation()
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ["50%"], []);
  const [step, setStep] = useState(1);
  const [wishlistName, setWishlistName] = useState("");
  const [selectedWishlist, setSelectedWishlist] = useState("My Birthday Wishlist");

  const openBottomSheet = useCallback(() => {
    setStep(1);
    bottomSheetRef.current?.snapToIndex(0); // open sheet
  }, []);

  const renderStepContent = () => {
    if (step === 1) {
      return (
        <BottomSheetView style={styles.sheetContent}>
          {/* Header */}
          <View style={styles.sheetHeader}>
            <Ionicons name="arrow-back" size={22} onPress={() => bottomSheetRef.current?.close()} />
            <Text style={styles.sheetTitle}>New Wishlist</Text>
            <Ionicons name="close" size={22} onPress={() => bottomSheetRef.current?.close()} />
          </View>

          {/* Illustration */}
          <Image
            source={require("../../images/mode.png")}
            style={{ width: 80, height: 35, marginBottom: 16, margin:'auto' }}
          />

          {/* Input */}
          <Text style={styles.label}>Wishlist Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Label"
            value={wishlistName}
            onChangeText={setWishlistName}
          />

          {/* Button */}
          <TouchableOpacity
            onPress={() => setStep(2)}
            activeOpacity={0.7}
            style={{ marginTop: 20, width: "100%" }}
          >
            <LinearGradient
              colors={["#573EFF", "#100076"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Create New Wishlist</Text>
            </LinearGradient>
          </TouchableOpacity>
        </BottomSheetView>
      );
    }

    if (step === 2) {
      return (
        <BottomSheetView style={styles.sheetContent}>
          {/* Header */}
          <View style={styles.sheetHeader}>
            <Ionicons name="arrow-back" size={22} onPress={() => setStep(1)} />
            <Text style={styles.sheetTitle}>Save to</Text>
            <Ionicons name="close" size={22} onPress={() => bottomSheetRef.current?.close()} />
          </View>

          {/* Wishlist Options */}
          {["My Birthday Wishlist", "My Top Priority Wishlist"].map((name, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionRow}
              onPress={() => setSelectedWishlist(name)}
            >
              <Ionicons
                name={selectedWishlist === name ? "radio-button-on" : "radio-button-off"}
                size={20}
                color={selectedWishlist === name ? "#573EFF" : "#999"}
                style={{ marginRight: 12 }}
              />
              <Text style={styles.optionText}>{name}</Text>
            </TouchableOpacity>
          ))}

          {/* Create new wishlist link */}
          <TouchableOpacity style={[styles.optionRow, { marginTop: 10 }]} onPress={() => setStep(1)}>
            <Ionicons name="add" size={20} color="#573EFF" style={{ marginRight: 12 }} />
            <Text style={[styles.optionText, { color: "#573EFF" }]}>Create a new wishlist</Text>
          </TouchableOpacity>

          {/* Done Button */}
          <TouchableOpacity activeOpacity={0.7} style={{ marginTop: 30, width: "100%" }} onPress={()=>navigation.navigate('WishList')}>
            <LinearGradient
              colors={["#573EFF", "#100076"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Done</Text>
            </LinearGradient>
          </TouchableOpacity>
        </BottomSheetView>
      );
    }
  };




  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
            <TouchableOpacity onPress={()=>navigation.navigate('Category')}>
            <Ionicons name="arrow-back" size={24} color="black" />

            </TouchableOpacity>

          <Text style={styles.title}>Wishlist</Text>
          <View style={styles.headerIcons}>
            <Ionicons name="search-outline" size={22} color="black" style={{ marginRight: 16 }} />
            <Ionicons name="ellipsis-vertical" size={22} color="black" />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.illustration}>
            <Image source={require("../../images/wish.png")} />
          </View>

          <Text style={styles.heading}>You do not have any wishlist created</Text>
          <Text style={styles.subText}>
            Create up to 3 wishlists of your favourite items that you want to shop
          </Text>

          {/* Button */}
          <TouchableOpacity
            activeOpacity={0.6}
            style={{ width: "100%", marginTop: 30 }}
            onPress={openBottomSheet}
          >
            <LinearGradient
              colors={["#573EFF", "#100076"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Create Wishlist</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Bottom Sheet */}
        <BottomSheet
          ref={bottomSheetRef}
          index={-1}
          snapPoints={snapPoints}
          enablePanDownToClose
        >
          {renderStepContent()}
        </BottomSheet>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40, paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  title: { fontSize: 18, fontWeight: "600" },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  content: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  illustration: { marginBottom: 24 },
  heading: { fontSize: 16, fontWeight: "600", textAlign: "center", marginBottom: 8 },
  subText: { fontSize: 14, color: "#666", textAlign: "center", marginBottom: 28 },
  button: { paddingVertical: 14, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  sheetContent: { flex: 1, padding: 20 },
  sheetHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  sheetTitle: { fontSize: 16, fontWeight: "600" },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, marginBottom: 16 },
  optionRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  optionText: { fontSize: 15 },
});
