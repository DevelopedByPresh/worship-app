
import React, {useState, useEffect} from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Image
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { StatusBar } from 'expo-status-bar';


import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'

 import { scale,} from 'react-native-size-matters'
 import { useNavigation} from '@react-navigation/native';
 
 import Toast from 'react-native-toast-message'
 import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



const PRIMARY = "#4F46E5";         
const TEXT_DARK = "#0F0F12";
const TEXT_MUTED = "#6B7280";
const BORDER = "#E6E7EC";
const INPUT_BG = "#F7F8FC";
const CHIP_BG = "#EEF2FF";

const HEADER_H = 56; 
import { LinearGradient } from "expo-linear-gradient";









export default function SignUp() {

  const navigation = useNavigation()
     const internetState = useNetInfo()

    const [email, setEmail] = useState('')
    const [fullName, setFullName] = useState('')

    const [error, setError] = useState('')

    console.log(error)




      
      useEffect(() => {
        if (error) {
          Toast.show({
            type: "error",
            text1: "🚫  Failed",
            text2: error,
            position: "top",
            visibilityTime: 4000,
            topOffset: 70,
          });
          setError('')
        }
      }, [error]);



  

    
    
    
    
        const HandleNext = (e) => {

          if(email === '' && fullName === ''){
            setError('Full Name and Email  are  required!')
          }
    
      
       else if(internetState.isConnected === false) {
          Alert.alert(
            "No Internet Connection!",
            " Please check your Internet Connection.",
            [{ text: "Okay" }]
          );
    
    
        } else {
          const data = {email, fullName}
          navigation.navigate('CreatePassword', data)
        }
    
    
      }
    
















  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark"/>




      {/* Fixed Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={26} color={TEXT_DARK} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={HEADER_H} // aligns with fixed header
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <Text style={styles.title}>
            Welcome to <Text style={styles.brand}>Worsship</Text>
          </Text>
          <Text style={styles.subtitle}>
            Add your Name and Email address to create your{"\n"}account
          </Text>

           <View style={[styles.inputWrapper, {marginTop:20}]}>
                            <TextInput
                              placeholder="Full Name"
                              placeholderTextColor="#aaa"
                              style={styles.input}
                              value={fullName}
                              onChangeText={setFullName}
                            />
                            {fullName &&
                            <TouchableOpacity
                              style={styles.eyeIcon}
                            onPress={() => setFullName('')}
                            >
                              <Icon
                                name= "cancel"
                                size={22}
                                color="#666"
                              />
                            </TouchableOpacity>}
                          </View>
        
                       <View style={styles.inputWrapper}>
                            <TextInput
                              placeholder="Email"
                              placeholderTextColor="#aaa"
                              style={styles.input}
                              value={email}
                              onChangeText={setEmail}
                            />
                            {email &&
                            <TouchableOpacity
                              style={styles.eyeIcon}
                              onPress={() => setEmail('')}
                            >
                                  <Icon
                                name= "cancel"
                                size={22}
                                color="#666"
                              />
                            </TouchableOpacity>}
                          </View>




                 <TouchableOpacity activeOpacity={0.6} style={{ width: "100%", marginTop: 30 }} onPress={HandleNext}>
                          <LinearGradient
                            colors={["#573EFF", "#100076"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.button}
                          >
                            <Text style={styles.buttonText}>Next</Text>
                          </LinearGradient>
                        </TouchableOpacity>






          {/* Continue as a guest (chip) */}
          <TouchableOpacity activeOpacity={0.8} style={styles.guestChip}>
            <Text style={styles.guestText}>Continue as a guest</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerLabel}>Or continue with</Text>
            <View style={styles.divider} />
          </View>

          {/* Social buttons */}
          <TouchableOpacity activeOpacity={0.9} style={styles.socialBtn}>
            <Ionicons name="logo-apple" size={20} color="#000" />
            <Text style={styles.socialText}>Continue with Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.9} style={styles.socialBtn}>
             <Text style={{ fontWeight:'bold', color:'black'}}>   <Image source={require('../../images/googleicon.png')} style={{width:scale(17), height:scale(17)}}/>   </Text>
            <Text style={styles.socialText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Footer link chip */}
          <TouchableOpacity activeOpacity={0.8} style={styles.loginChip} onPress={()=>navigation.navigate('Login')}>
            <Text style={styles.loginChipText}>
              Already have an account? <Text style={{ fontWeight: "700" }}>Login</Text>
            </Text>
          </TouchableOpacity>

          {/* Bottom spacer to match mock safe area */}
          <View style={{ height: 16 }} />
        </ScrollView>
      </KeyboardAvoidingView>
        <Toast />
    </SafeAreaView>
  );
}















const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },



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





      btn:{
       


        height: scale(45),
        width:scale(280),
        backgroundColor:'#2B04DB',
        marginTop:scale(10),
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
        

    }, 

  /* Fixed header */
  header: {
    height: HEADER_H,
    paddingHorizontal: 18,
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(0,0,0,0.05)",
    marginTop:40
  },

  /* Scroll area */
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 18, // creates space below the fixed header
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

  /* Titles */
  title: {
    fontSize: 22,
    lineHeight: 28,
    color: TEXT_DARK,
    fontWeight: "800",
  },
  brand: { color: PRIMARY, fontWeight: "800" },
  subtitle: {
    marginTop: 6,
    color: TEXT_MUTED,
    fontSize: 13,
    lineHeight: 18,
  },

  // /* Inputs */
  // input: {
  //   height: 48,
  //   borderRadius: 10,
  //   borderWidth: 1,
  //   borderColor: BORDER,
  //   backgroundColor: INPUT_BG,
  //   paddingHorizontal: 14,
  //   marginTop: 14,
  //   fontSize: 14,
  //   color: TEXT_DARK,
  // },

  /* Guest chip */
  guestChip: {
    alignSelf: "center",
    marginTop: 30,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: CHIP_BG,
    borderWidth: 1,
    borderColor: "#DDE3FF",
  },
  guestText: {
    fontSize: 12,
    color: '#218073',
    fontWeight: "700",
    
  },

  /* Divider */
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 28,
    marginBottom: 14,
  },
  divider: { flex: 1, height: 1, backgroundColor: BORDER },
  dividerLabel: {
    marginHorizontal: 10,
    color: TEXT_MUTED,
    fontSize: 12,
  },

  /* Social buttons */
  socialBtn: {
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginTop: 12,
    justifyContent:'center',
    width:300,
    margin:'auto'
  },
  socialText: {
    marginLeft: 12,
    fontSize: 14,
    color: TEXT_DARK,
    fontWeight: "600",
    textAlign:'center',
    alignItems:'center'
  },

  /* Footer chip */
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
});
