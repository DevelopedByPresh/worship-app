

import { StatusBar } from 'expo-status-bar';

import {View, Alert, TextInput, ScrollView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect, useRef, useMemo, useCallback} from 'react'
import { OtpInput } from "react-native-otp-entry";


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";





const VerifyEmail = ()=>{

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
       const sheetRef = useRef(null);
         const navigation = useNavigation()

    const [otp, onChangeOtp] = useState('');

    const [show, setShow] = useState(false)


    const ShowBottomSheet = ()=>{
      setShow(true)
    }


    const GoToPersonalization = ()=>{
       setShow(false)
       navigation.navigate('ProfileSetUp')
    }


    
      















          // variables
          const data = useMemo(
            () =>
              Array(50)
                .fill(0)
                .map((_, index) => `index-${index}`),
            []
          );
          const snapPoints = useMemo(() => ["65%", "65%", "65%"], []);
        
          // callbacks
          const handleSheetChange = useCallback((index) => {
           
          }, []);
        
        
    
    
    
    

    return(
        <SafeAreaView style={{flex:1}}>
   <StatusBar style="dark"/>

            <ScrollView >


            <View style={{  marginTop:scale(80),  paddingHorizontal:scale(20)}}>

              <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.navigate('CreatePassword')}>
                <Text style={{paddingHorizontal:scale(20)}} >
    <Icon name="arrow-back-ios" size={scale(25)}  />
</Text>

              </TouchableOpacity>

              




<View style={{marginTop:scale(20), paddingHorizontal:scale(20) }}>

  <View style={{flexDirection:'row', alignItems:'center', justifyContent:'space-between'}}>


<Text style={{fontSize:20, fontWeight:600}}>Welcome to <Text style={{color:'#2B04DB'}}>Worsship</Text></Text>
   <View >
                        
                                                  <TouchableOpacity activeOpacity={0.7}  >
                                                         <View style={styles.btn3}>
                                                             <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}>Skip </Text>
                                                           </View>
                                                           </TouchableOpacity>
                                                           </View>

                                             </View>                
<Text style={{fontSize:12, fontWeight:300, paddingVertical:10}}>Verify your email with the 4 digit code we sent to your email.</Text>

                             

</View>


                            

<View style={{   justifyContent:'center', alignItems:'center',   marginTop:scale(20)}}>








</View>




<View style={{marginTop:scale(5),  justifyContent:'center',  }}>
<TouchableOpacity activeOpacity={0.7} >
            <View style={styles.btn2}>
                <Text style={{fontSize:scale(10), fontWeight:'bold', color:'black'}}>preciousatmyworsship@gmail.com  </Text>
                <Icon name="edit" size={scale(12)} />
              </View>
              </TouchableOpacity>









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



              



             
        

         












          <View style={{display:'flex', marginTop:scale(60),  flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:10}}>
                                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')} >
                                              <View style={styles.btn4}>
                                                                                 
                                              <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#2B04DB' }} >Didn't receive a code?  Request Again </Text>
                                                 </View>
                                               </TouchableOpacity>


                         </View>






<View style={{marginTop:scale(50), justifyContent:'center', alignItems:'center' }}>
<TouchableOpacity activeOpacity={0.7} onPress={ShowBottomSheet} >
            <View style={styles.btn}>
                <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Verify</Text>
              </View>
              </TouchableOpacity>

              </View>


















</View>

            </ScrollView>


            {show &&

  <BottomSheet
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        onChange={handleSheetChange}    
      >


        <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>

          <View style={{alignItems:'center', marginTop:scale(10)}}>
          <Image source={require('../../images/SuccessMsg.png')} style={{width:scale(250), height:scale(200)}}/>


          <Text style={{fontWeight:600, fontSize:scale(13)}}>Congrats!</Text>

          <View style={{alignItems:'center', justifyContent:'center'}}>

         

          <Text style={{marginTop:scale(10), fontSize:scale(11), fontWeight:300,  alignItems:'center', justifyContent:'center'}}>You have successfully verified your account. Let’s</Text>
          <Text style={{marginTop:scale(2), fontSize:scale(11), fontWeight:300, alignItems:'center', justifyContent:'center'}}>personalize your experience in a few steps</Text>
       </View>
          </View>





          
         <View style={{marginTop:scale(40), justifyContent:'center', alignItems:'center' }}>
             <TouchableOpacity activeOpacity={0.7} onPress={GoToPersonalization} >
            <View style={styles.btn5}>
                <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Start my Personalization</Text>
              </View>
              </TouchableOpacity>

              </View>


       


  




        </BottomSheetScrollView>
    



      </BottomSheet>

} 




        </SafeAreaView>

   



    
      
    )





}


export default VerifyEmail


const styles = StyleSheet.create({


  


  btn4:{
    height: scale(35),
    width:scale(200),
    backgroundColor: '#F1F2FF',
   // backgroundColor: '#aaa7ff',
    marginTop:scale(10),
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
  paddingHorizontal:scale(40),
 // justifyContent:'flex-start',

marginTop:scale(40),

},

pinCodeContainer:{
height:scale(40)

},
pinCodeText:{
fontSize:scale(17)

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







    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    },




    

  btn3:{
    height: scale(30),
    width:scale(50),
    backgroundColor: '#F1F2FF',
    borderRadius:50,
    justifyContent:'center',
   
    textAlign:'center',
    alignItems:'center'
  //elevation:5
    

},





    btn:{
       


        height: scale(50),
        width:scale(280),
        backgroundColor:'#2B04DB',
       // marginTop:30,
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
        

    }, 






        btn5:{
       


        height: scale(50),
        width:scale(280),
        backgroundColor:'#573EFF',
       // marginTop:30,
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
        

    }, 




    

    
})
