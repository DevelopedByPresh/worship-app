




import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation} from '@react-navigation/native';
import { LinearGradient } from "expo-linear-gradient";




const PRIMARY = "#4F46E5";         
const CHIP_BG = "#EEF2FF";








export default function ResetPassword() {
  
    const navigation = useNavigation()
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);








  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="chevron-back" size={26} color='black' />
        </View>

        {/* Title */}
        <Text style={styles.title}>
          Set a New Password
        </Text>
        <Text style={styles.subtitle}>
          Help us keep your account secured. Pick a Password.{"\n"}that is both strong and easy for you to remember.
        </Text>

        {/* Password Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="New Password"
            placeholderTextColor="#aaa"
            style={styles.input}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Confirm New Password"
            placeholderTextColor="#aaa"
            style={styles.input}
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Ionicons
              name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        {/* Create Account Button */}
        <TouchableOpacity style={{ width: "100%", marginTop: 30 }} activeOpacity={0.6} onPress={()=>navigation.navigate('Login')}>
          <LinearGradient
            colors={["#6C63FF", "#3A0CA3"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Create New Password</Text>
          </LinearGradient>
        </TouchableOpacity>

     
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

    loginChip: {
    alignSelf: "center",
    marginTop: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: CHIP_BG,
  },
  loginChipText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: "600",
  },



  container: {
    padding: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 20,
    marginTop:20
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
    marginTop:30
  },
  highlight: {
    color: "#3A0CA3", // Purple brand color
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 30,
  },
  inputWrapper: {
    position: "relative",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: 15,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  loginText: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
  },
  loginLink: {
    color: "#3A0CA3",
    fontWeight: "600",
  },
});

