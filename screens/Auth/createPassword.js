




import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation} from '@react-navigation/native';
import { LinearGradient } from "expo-linear-gradient";

import { ClearMessage, ClearError, SignUpUser } from "../../slices/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';

import Toast from 'react-native-toast-message';
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";




const PRIMARY = "#4F46E5";         
const CHIP_BG = "#EEF2FF";








export default function CreatePassword({route}) {

  const items = route.params



  const dispatch = useDispatch()
  
      const internetState = useNetInfo();
    const navigation = useNavigation()
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmError, setConfirmError] = useState('')


      const error = useSelector((state) => state.signUp?.error)
  const message = useSelector((state) => state.signUp?.message)
  const loading = useSelector((state) => state.signUp?.loading)








  
  useEffect(() => {
    if (error || confirmError) {
      Toast.show({
        type: "error",
        text1: "Sign up Failed" + " " + '🚫' + ' ' ,
        text2:  error || confirmError,
        position: "top",
        visibilityTime: 4000,
        topOffset: 70,
      });
      dispatch(ClearError());
      setConfirmError('')
    }
  }, [error, confirmError]);


  useEffect(() => {
    if (message) {
      Toast.show({
        type: "success",
        text1: "✅   Account Created Successfully",
        text2: message,
        position: "top",
        visibilityTime: 4000,
        topOffset: 70,
      });

      setTimeout(()=>{
            dispatch(ClearMessage());
      navigation.navigate("VerifyEmail", items.email); 

      },2000)
  
    }
  }, [message]);




   const HandleSubmit = () => {
 
       const fullName = items.fullName
      const email = items.email
    const data = { fullName,  email, password }

  

    if (password !== confirmPassword) {
      setConfirmError("Passwords don't match!")
    } else if (internetState.isConnected === false) {
      Alert.alert(
        "No Internet Connection!",
        "Please check your Internet Connection.",
        [{ text: "Okay" }]
      );

    } else {
      dispatch(SignUpUser(data))
    }





  }






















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
        <TouchableOpacity onPress={()=>navigation.navigate('SignUp')}>
        <View style={styles.header}>
          <Ionicons name="chevron-back" size={26} color='black' />
        </View>
         </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>
          Welcome to <Text style={styles.highlight}>Worsship</Text>
        </Text>
        <Text style={styles.subtitle}>
          Create your password to complete your account registration.
        </Text>

        {/* Password Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Password"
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
            placeholder="Confirm Password"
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
        <TouchableOpacity style={{ width: "100%", marginTop: 30 }} activeOpacity={0.6} onPress={HandleSubmit}>
          <LinearGradient
            colors={["#6C63FF", "#3A0CA3"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}> {loading ? <ActivityIndicator size="small" color="white" /> : 'Create Account'}</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Login Link */}
        <TouchableOpacity activeOpacity={0.8} style={styles.loginChip} onPress={()=>navigation.navigate('Login')}>
                  <Text style={styles.loginChipText}>
                    Already have an account? <Text style={{ fontWeight: "700" }}>Login</Text>
                  </Text>
                </TouchableOpacity>
      </ScrollView>

        <Toast />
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

