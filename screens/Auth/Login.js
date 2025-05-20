

import { StatusBar } from 'expo-status-bar';

import {View, Alert, TextInput, ScrollView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'





const Login = ()=>{

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const [visible, setVisible] = useState(true)
    const [password, setPassword] = useState('')
    const [email, setEmail] = useState('')




    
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
    




    
        const navigation = useNavigation()
    
    
    
    

    return(
        <SafeAreaView style={{flex:1}}>
   <StatusBar translucent backgroundColor='rgba(0,0,0,0)' StatusBarStyle='dark-content'/>

            <ScrollView >


            <View style={{ width:screenWidth -40, marginTop:scale(80),  paddingHorizontal:scale(20)}}>

<Text style={{paddingHorizontal:scale(15), }} onPress={()=>navigation.navigate('SignUp')}>
    <Icon name="arrow-back-ios" size={scale(20)}  onPress={()=>navigation.navigate('SignUp')}/>
</Text>


<View style={{marginTop:scale(20), width:screenWidth -40, flex:1, paddingHorizontal:scale(15)}}>
<Text style={{fontSize:scale(13), fontWeight:600}}>Welcome Back <Text style={{color:'#2B04DB'}}>Precious</Text></Text>
<Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(5)}}>Continue with your Email and Password to Log in.</Text>
<Text style={{fontSize:scale(9), fontWeight:300,}}>Let's continue your Faith Journey.</Text>
</View>

<View style={{ width:screenWidth-40,  justifyContent:'center', alignItems:'center',  flex:1,  marginTop:scale(20)}}>


<View>

<TextInput
    onFocus={handleFocus1}
    type="text"
    placeholder= 'Email'
    style={ focus1 ? styles.focusedInput : styles.input}
      onChangeText={text => setEmail(text)}
      value={email}
    />
    {email  &&
    <Icon4 name="times-circle-o"  style={{position:'absolute', right:scale(10), top:scale(13)}} size={scale(15)} onPress={()=>setEmail('')} />}

</View>







<View style={{marginTop:scale(20)}}>


<TextInput
 onFocus={handleFocus}
     placeholder= "Password.."
     type="password"
     secureTextEntry={visible}
     autoCorrect={false}
     style={ focus ? styles.focusedInput : styles.input}
     onChangeText={text => setPassword(text)}
       value={password }
    />
 
    <Icon2  name={visible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:scale(10), top:scale(13)}} size={scale(15)} onPress={()=>setConfirmVisible(!confirmVisible)} />
   
</View>








</View>




<View style={{marginTop:scale(15), width:screenWidth -40,   flex:1, justifyContent:'center', alignItems:'center' }}>
<TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('ForgotPassword')} >
            <View style={styles.btn2}>
                <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#2ca08e'}}>Forgot Password</Text>
              </View>
              </TouchableOpacity>

              </View>


<View style={{marginTop:scale(30), width:screenWidth -40,   flex:1, justifyContent:'center', alignItems:'center' }}>
<TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Home')}>
            <View style={styles.btn}>
                <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Login</Text>
              </View>
              </TouchableOpacity>

              </View>












<View style={{display:'flex', marginBottom:scale(5), width:screenWidth -40,  flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:10}}>
    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('SignUp')} >
                                    <View style={styles.btn4}>
                                                                       
                                    <Text style={{fontSize:scale(10), fontWeight:'bold', color:'#2B04DB' }} >Don't Have an Account? Sign Up </Text>
                                       </View>
                                     </TouchableOpacity>


          </View>





</View>

            </ScrollView>




        </SafeAreaView>

   



    
      
    )





}


export default Login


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

    
  btn4:{
    height: scale(35),
    width:scale(190),
    backgroundColor: '#ceceff',
   // backgroundColor: '#aaa7ff',
    marginTop:scale(30),
    borderWidth:0.2,
    borderColor: 'gray',
    borderRadius:50,
    justifyContent:'center',
   
    textAlign:'center',
    alignItems:'center',
  elevation:5
    

},





       
    btn2:{
        height: scale(30),
        width:scale(100),
        backgroundColor:'#d3f4ec',
        borderRadius:50,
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
        marginTop:scale(10),
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
        

    }, 

    
})
