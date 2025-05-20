

import { StatusBar } from 'expo-status-bar';

import {View, Alert, TextInput, ScrollView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'





const ForgotPassword = ()=>{

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')


    
        const navigation = useNavigation()

        const [focus, setFocused] = useState(false)
            
            
                const handleFocus =  ()=>{
                  setFocused(true)
           
                }
    
    
    
    

    return(
        <SafeAreaView style={{flex:1}}>
   <StatusBar translucent backgroundColor='rgba(0,0,0,0)' StatusBarStyle='dark-content'/>

            <ScrollView >


            <View style={{ width:screenWidth -40, marginTop:scale(100),  paddingHorizontal:scale(20)}}>

<Text style={{paddingHorizontal:scale(15)}} onPress={()=>navigation.navigate('Login')}>
    <Icon name="arrow-back-ios" size={scale(20)}  onPress={()=>navigation.navigate('Login')}/>
</Text>


<View style={{marginTop:scale(35), width:screenWidth -40, flex:1, paddingHorizontal:scale(15) }}>
<Text style={{fontSize:scale(13), fontWeight:800}}>Reset Password</Text>
<Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(10)}}>Add your email registered to this Account. We will </Text>
<Text style={{fontSize:scale(9), fontWeight:300,paddingVertical:scale(1) }}>send you a link via email to reset password </Text>
</View>

<View style={{ width:screenWidth-40,  justifyContent:'center', alignItems:'center', flex:1,  marginTop:scale(20)}}>










<View style={{marginTop:scale(10)}}>

<TextInput
    type="text"
    placeholder= 'email'
    onFocus={handleFocus}
    style={ focus ? styles.focusedInput : styles.input}
      onChangeText={text => setEmail(text)}
      value={email}
    />
    {email  &&
    <Icon4 name="times-circle-o"  style={{position:'absolute', right:scale(10), top:scale(13)}} size={scale(15)} onPress={()=>setEmail('')} />}
</View>






</View>


<View style={{marginTop:scale(30), width:screenWidth -40,   flex:1, justifyContent:'center', alignItems:'center' }}>
<TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('VerifyPassword')} >
            <View style={styles.btn}>
                <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Send</Text>
              </View>
              </TouchableOpacity>

              </View>


















</View>

            </ScrollView>




        </SafeAreaView>

   



    
      
    )





}


export default ForgotPassword


const styles = StyleSheet.create({




        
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
        height: scale(40),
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
       


        height: scale(45),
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
