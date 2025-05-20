

import { StatusBar } from 'expo-status-bar';

import {View, Alert, TextInput, ScrollView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'





const CreatePassword = ()=>{

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
    const navigation = useNavigation()

    const [visible, setVisible] = useState(true)
    const [confirmVisible, setConfirmVisible] = useState(true)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')


      const [focus, setFocused] = useState(false)
        const [focus1, setFocused1] = useState(false)
    
    
        const handleFocus =  ()=>{
          setFocused(true)
          setFocused1(false)
        }
    
        const handleFocus1 =  ()=>{
          setFocused1(true)
          setFocused(false)
        }




    
      
    
    
    
    

    return(
        <SafeAreaView style={{flex:1}}>
   <StatusBar translucent backgroundColor='rgba(0,0,0,0)' StatusBarStyle='dark-content'/>

            <ScrollView >


            <View style={{ width:screenWidth -40, marginTop:scale(80),  paddingHorizontal:scale(20)}}>

<Text style={{paddingHorizontal:scale(15), marginBottom:scale(20)}}  onPress={()=>navigation.navigate('SignUp')}>
    <Icon name="arrow-back-ios" size={scale(23)}  onPress={()=>navigation.navigate('SignUp')}/>
</Text>


<View style={{marginTop:scale(10), width:screenWidth -40, flex:1, paddingHorizontal:scale(15) }}>
<Text style={{fontSize:scale(13), fontWeight:600}}>Welcome to <Text style={{color:'#2B04DB'}}>Worsship</Text></Text>
<Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Create your Password to complete Account Registration.</Text>
</View>

<View style={{ width:screenWidth-40,  justifyContent:'center', alignItems:'center', flex:1,  marginTop:scale(20)}}>


<View>

<TextInput
    placeholder= "Password.."
    type="password"
    onFocus={handleFocus}
    style={ focus ? styles.focusedInput : styles.input}
    secureTextEntry={visible}
    autoCorrect={false}
        onChangeText={text => setPassword(text)}
        value={password }
    />
 
  <Icon2  name={visible ? 'eye-off' : 'eye-outline'} style={{position:'absolute',  right:scale(10),   top:scale(13)}} size={scale(15)} onPress={()=>setVisible(!visible)} />
        <Text style={{ alignItems:'center', marginTop:scale(5), marginLeft:scale(5), justifyContent:'center', fontSize:scale(8), }}>Password must be 8-20 characters, with at least 1 number, 1 letter </Text>
        <Text style={{ alignItems:'center', marginTop:scale(5), marginLeft:scale(5), justifyContent:'center', fontSize:scale(8), }}>and 1 special Character. </Text>


</View>







<View style={{marginTop:scale(20)}}>


<TextInput
 onFocus={handleFocus1}
 style={ focus1 ? styles.focusedInput : styles.input}
     placeholder= "confirm Password.."
     type="password"
     secureTextEntry={confirmVisible}
     autoCorrect={false}
   
     onChangeText={text => setConfirmPassword(text)}
       value={confirmPassword }
       label='Confirm Password'
    />
 
    <Icon2  name={confirmVisible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:scale(10), top:scale(13)}} size={scale(15)} onPress={()=>setConfirmVisible(!confirmVisible)} />
    <Text style={{  flexDirection:'row',  justifyContent:'center', alignItems:'center',marginLeft:scale(3), marginTop:scale(7)}}> 

     
        </Text>
   
</View>








</View>


<View style={{marginTop:scale(30), width:screenWidth -40,   flex:1, justifyContent:'center', alignItems:'center' }}>
<TouchableOpacity activeOpacity={0.7}   onPress={()=>navigation.navigate('VerifyEmail')}>
            <View style={styles.btn}>
                <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Create Account</Text>
              </View>
              </TouchableOpacity>

              </View>












<View style={{display:'flex', marginTop:scale(60), width:screenWidth -40,  flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:10}}>
         <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')} >
                                         <View style={styles.btn4}>
                                                                            
                                         <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#2B04DB' }} >Already Have an Account?  Login </Text>
                                            </View>
                                          </TouchableOpacity>


          </View>





</View>

            </ScrollView>




        </SafeAreaView>

   



    
      
    )





}


export default CreatePassword


const styles = StyleSheet.create({



    btn4:{
      height: scale(35),
      width:scale(200),
      backgroundColor: '#ceceff',
      marginTop:scale(20),
      borderWidth:0.2,
      borderColor: 'gray',
      borderRadius:50,
      justifyContent:'center',
     
      textAlign:'center',
      alignItems:'center',
      elevation:10
      
  
  },
  




        
  focusedInput: {
    height: scale(40),
   // margin:scale(12),
    padding: 10,
    width:scale(300),
    borderRadius:10,
    borderWidth: 0.6,
    backgroundColor:'#F2F3F5',
    elevation:10,
    borderColor:'#2B04DB'
 

  },




       
    btn2:{
        height: scale(50),
        width:scale(270),
        backgroundColor:'transparent',
        marginTop:30,
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
     
        //elevation:5
        

    },






    input: {
        height: scale(40),
       // margin:scale(12),
        padding: 10,
        width:scale(300),
        borderRadius:10,
        borderWidth: 0.2,
        backgroundColor:'#F2F3F5',
        elevation:10,
        borderColor:'gray'
     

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
        flexDirection:'row',
        elevation:15
        

    }, 

    
})
