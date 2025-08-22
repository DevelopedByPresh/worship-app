

// import { StatusBar } from 'expo-status-bar';

// import {View, Alert, TextInput, ScrollView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

// import { useNavigation} from '@react-navigation/native';

// import React, {useState, useEffect} from 'react'
// import { OtpInput } from "react-native-otp-entry";


// import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

// import Icon from 'react-native-vector-icons/MaterialIcons'
// import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
// import Icon3 from 'react-native-vector-icons/FontAwesome5'
// import Icon4 from 'react-native-vector-icons/FontAwesome'





// const VerifyPassword = ()=>{

//     const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

//     const [otp, onChangeOtp] = useState('');




    
//         const navigation = useNavigation()
    
    
    
    

//     return(
//         <SafeAreaView style={{flex:1}}>
//    <StatusBar style="dark"/>

//             <ScrollView >


//             <View style={{  marginTop:scale(80),  paddingHorizontal:scale(20)}}>

//               <TouchableOpacity onPress={()=>navigation.navigate('ForgotPassword')} activeOpacity={0.6}>

// <Text style={{paddingHorizontal:scale(20)}} >
//     <Icon name="arrow-back-ios" size={scale(25)} />
// </Text>

//     </TouchableOpacity>


// <View style={{marginTop:scale(30),    paddingHorizontal:scale(20)}}>
// <Text style={{fontSize:scale(13), fontWeight:800}}>We sent a Code</Text>
// <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:scale(5)}}>We sent a 4 digit code to your email to reset Password. </Text>

// </View>

// <View style={{   justifyContent:'center', alignItems:'center', flex:1,  marginTop:scale(20)}}>








// </View>




// <View style={{marginTop:scale(30),  paddingHorizontal:scale(20) }}>
// <TouchableOpacity activeOpacity={0.7} >
//             <View style={styles.btn2}>
//                 <Text style={{fontSize:scale(10), fontWeight:'bold', color:'black'}}>preciousatmyworsship@gmail.com  </Text>
//                 <Icon name="edit" size={scale(12)} />
//               </View>
//               </TouchableOpacity>

//               </View>


//               <View style={{marginTop:scale(15)}}>
//               <OtpInput
//             numberOfDigits={4}
//             value={otp} 
//             onTextChange={(text) => onChangeOtp(text)}
//             type="numeric"


//             theme={{
//               containerStyle: styles.container1,
//               pinCodeContainerStyle: styles.pinCodeContainer,
//               pinCodeTextStyle: styles.pinCodeText,
//               focusStickStyle: styles.focusStick,
//               focusedPinCodeContainerStyle: styles.activePinCodeContainer,
//               filledPinCodeContainerStyle: styles.filledPinCodeContainer,
//             }}
          
//           />

//           </View>









      



// <View style={{display:'flex', marginTop:scale(40),   flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:10}}>
//           <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')} >
//                                         <View style={styles.btn4}>
                                                                           
//                                         <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#2B04DB' }} >Didn't receive a code? Request Again </Text>
//                                            </View>
//                                          </TouchableOpacity>


//           </View>






// <View style={{marginTop:scale(40),   flex:1, justifyContent:'center', alignItems:'center' }}>
// <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('ResetPassword')} >
//             <View style={styles.btn}>
//                 <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Verify</Text>
//               </View>
//               </TouchableOpacity>

//               </View>














// </View>

//             </ScrollView>




//         </SafeAreaView>

   



    
      
//     )





// }


// export default VerifyPassword


// const styles = StyleSheet.create({




//   btn4:{
//     height: scale(35),
//     width:scale(205),
//     backgroundColor: '#F1F2FF',
//    // backgroundColor: '#aaa7ff',
//     marginTop:scale(20),
//     borderWidth:0.2,
//     borderColor: 'gray',
//     borderRadius:50,
//     justifyContent:'center',
   
//     textAlign:'center',
//     alignItems:'center',
//   elevation:5
    

// },




    
//   filledPinCodeContainer:{
//     borderColor:'black'


// },
// activePinCodeContainer:{
// borderColor:'#2B04DB'
// },

// focusStick:{
// height:15,
// backgroundColor:'#2B04DB'

// },

// container1:{
 
//   justifyContent:'center',
//   alignItems:'center',
// gap:20,
//   marginTop:20,
//   elevation:20
  
//   },

// pinCodeContainer:{
// height:50,


// },
// pinCodeText:{
// fontSize:20

// },





       
//     btn2:{
//         height: scale(30),
//         width:scale(200),
//         backgroundColor:'#F1F2FF',
//         borderRadius:50,
//         justifyContent:'center',
//         alignItems:'center',
//         flexDirection:'row'
     
//         //elevation:5
        

//     },







//     container:{
//         display:'flex',
//         justifyContent:'center',
//         alignItems:'center',
//         marginTop:30

//     },





//     btn:{
       


//         height: scale(50),
//         width:scale(280),
//         backgroundColor:'#2B04DB',
//        // marginTop:30,
//         borderWidth:0.3,
//         borderColor:'gray',
//         borderRadius:50,
//         justifyContent:'center',
//         alignItems:'center',
//         flexDirection:'row'
        

//     }, 

    
// })




















import React, {useState} from "react";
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

import { useNavigation} from '@react-navigation/native';




 import { scale,} from 'react-native-size-matters'
 import { LinearGradient } from "expo-linear-gradient";

 import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'

import { OtpInput } from "react-native-otp-entry";



const PRIMARY = "#4F46E5";         
const TEXT_DARK = "#0F0F12";
const TEXT_MUTED = "#6B7280";
const BORDER = "#E6E7EC";
const INPUT_BG = "#F7F8FC";
const CHIP_BG = "#EEF2FF";

const HEADER_H = 56; 

export default function VerifyEmail() {

  const navigation = useNavigation()
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
   const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

        const [otp, onChangeOtp] = useState('');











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
                     Welcome To <Text style={styles.brand}>Worsship</Text>
                   </Text>
          <Text style={styles.subtitle}>
            Verify your email with the 4 digit code sent to {'\n'}your email
          </Text>

          {/* Inputs */}



          
<View style={{marginTop:scale(30),  paddingHorizontal:scale(20) }}>
<TouchableOpacity activeOpacity={0.7} >
            <View style={styles.btn2}>
                <Text style={{fontSize:scale(10), fontWeight:'bold', color:'black'}}>preciousatmyworsship@gmail.com  </Text>
                <Icon name="edit" size={scale(12)} />
              </View>
              </TouchableOpacity>

              </View>


              <View style={{marginTop:scale(15)}}>
              <OtpInput
            numberOfDigits={4}
            value={otp} 
            onTextChange={(text) => onChangeOtp(text)}
            type="numeric"


            theme={{
              containerStyle: styles.container1,
              pinCodeContainerStyle: styles.pinCodeContainer,
              pinCodeTextStyle: styles.pinCodeText,
              focusStickStyle: styles.focusStick,
              focusedPinCodeContainerStyle: styles.activePinCodeContainer,
              filledPinCodeContainerStyle: styles.filledPinCodeContainer,
            }}
          
          />

          </View>




            





                             <TouchableOpacity activeOpacity={0.6} style={{ width: "100%", marginTop: 30 }}  onPress={()=>navigation.navigate('ProfileSetUp')} >
                                         <LinearGradient
                                           colors={["#573EFF", "#100076"]}
                                           start={{ x: 0, y: 0 }}
                                           end={{ x: 1, y: 0 }}
                                           style={styles.button}
                                         >
                                           <Text style={styles.buttonText}>Verify</Text>
                                         </LinearGradient>
                                       </TouchableOpacity>






      

       


        

          {/* Footer link chip */}
          <TouchableOpacity activeOpacity={0.8} style={styles.loginChip} >
            <Text style={styles.loginChipText}>
              Didn’t receive a code? <Text style={{ fontWeight: "700" }}>Request again</Text>
            </Text>
          </TouchableOpacity>

          {/* Bottom spacer to match mock safe area */}
          <View style={{ height: 16 }} />
        </ScrollView>
      </KeyboardAvoidingView>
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

  /* Inputs */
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








      
  filledPinCodeContainer:{
    borderColor:'black'


},
activePinCodeContainer:{
borderColor:'#2B04DB'
},

focusStick:{
height:15,
backgroundColor:'#2B04DB'

},

container1:{
 
  justifyContent:'center',
  alignItems:'center',
gap:20,
  marginTop:20,
  elevation:20
  
  },

pinCodeContainer:{
height:50,


},
pinCodeText:{
fontSize:20

},


       
    btn2:{
        height: scale(30),
        width:scale(200),
        backgroundColor:'#F1F2FF',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
     
        //elevation:5
        

    },

});

