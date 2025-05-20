

import { StatusBar } from 'expo-status-bar';

import {View, Alert, TextInput, ScrollView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'
import { OtpInput } from "react-native-otp-entry";


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'





const VerifyEmail = ()=>{

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const [otp, onChangeOtp] = useState('');




    
        const navigation = useNavigation()
    
    
    
    

    return(
        <SafeAreaView style={{flex:1}}>
   <StatusBar translucent backgroundColor='rgba(0,0,0,0)' StatusBarStyle='dark-content'/>

            <ScrollView >


            <View style={{ width:screenWidth -40, marginTop:scale(80),  paddingHorizontal:scale(20)}}>

<Text style={{paddingHorizontal:scale(20)}}  onPress={()=>navigation.navigate('CreatePassword')}>
    <Icon name="arrow-back-ios" size={scale(23)}  onPress={()=>navigation.navigate('CreatePassword')}/>
</Text>


<View style={{marginTop:scale(30), width:screenWidth -40,   flex:1, paddingHorizontal:scale(20) }}>
<Text style={{fontSize:20, fontWeight:600}}>Welcome to <Text style={{color:'#2B04DB'}}>Worsship</Text></Text>
<Text style={{fontSize:12, fontWeight:300, paddingVertical:10}}>Verify your email with the 4 digit code we sent to your email.</Text>

</View>

<View style={{ width:screenWidth-40,  justifyContent:'center', alignItems:'center', flex:1,  marginTop:scale(20)}}>








</View>




<View style={{marginTop:scale(5), width:screenWidth -40,   flex:1, paddingHorizontal:scale(20) }}>
<TouchableOpacity activeOpacity={0.7} >
            <View style={styles.btn2}>
                <Text style={{fontSize:scale(10), fontWeight:'bold', color:'#2ca08e'}}>preciousatmyworsship@gmail.com  </Text>
                <Icon name="edit" size={scale(12)} />
              </View>
              </TouchableOpacity>

              </View>


              <View style={{marginTop:scale(15), width:screenWidth -40,   flex:1, justifyContent:'center', alignItems:'center' }}>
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












          <View style={{display:'flex', marginTop:scale(60), width:screenWidth -40,  flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:10}}>
                                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')} >
                                              <View style={styles.btn4}>
                                                                                 
                                              <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#2B04DB' }} >Didn't receive a code?  Request Again </Text>
                                                 </View>
                                               </TouchableOpacity>


                         </View>






<View style={{marginTop:scale(50), width:screenWidth -40,   flex:1, justifyContent:'center', alignItems:'center' }}>
<TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('ProfileSetUp')}>
            <View style={styles.btn}>
                <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Verify</Text>
              </View>
              </TouchableOpacity>

              </View>















</View>

            </ScrollView>




        </SafeAreaView>

   



    
      
    )





}


export default VerifyEmail


const styles = StyleSheet.create({


  


  btn4:{
    height: scale(35),
    width:scale(200),
    backgroundColor: '#ceceff',
   // backgroundColor: '#aaa7ff',
    marginTop:scale(20),
    borderWidth:0.2,
    borderColor: 'gray',
    borderRadius:50,
    justifyContent:'center',
   
    textAlign:'center',
    alignItems:'center',
  elevation:5
    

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
  paddingHorizontal:scale(20),
  justifyContent:'flex-start',
 


gap:20,
marginTop:20,
elevation:20

},

pinCodeContainer:{
height:50

},
pinCodeText:{
fontSize:20

},





       
    btn2:{
        height: scale(30),
        width:scale(200),
        backgroundColor:'#d3f4ec',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
     
        //elevation:5
        

    },







    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    },





    btn:{
       


        height: scale(40),
        width:scale(270),
        backgroundColor:'#2B04DB',
       // marginTop:30,
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
        

    }, 

    
})
