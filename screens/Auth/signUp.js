

import { StatusBar } from 'expo-status-bar';

import {View, Alert, TextInput, ScrollView, Platform, KeyboardAvoidingView,   Modal,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'





const SignUp = ()=>{

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const [fullName, setFullName] = useState('')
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
        <View style={{flex:1}}>
  <StatusBar style="dark"/>



        <View style={{flex:1}}>
          <View style={{ paddingHorizontal:scale(30),  width:'100%', backgroundColor:'whitesmoke', height: scale(170)}}>

            <TouchableOpacity onPress={()=>navigation.navigate('SelectUser')} activeOpacity={0.6}>

               <Text style={{ marginTop:scale(60)}} >
           <Icon name="arrow-back-ios" size={scale(23)}  />
              </Text>

            </TouchableOpacity>

           


<View style={{marginTop:scale(25),   flex:1, }}>
<Text style={{fontSize:scale(13), fontWeight:600}}>Welcome to <Text style={{color:'#2B04DB'}}>Worsship</Text></Text>
<Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Add your Name and Email address to Create your Account.</Text>
</View>


              



                     


             


          </View>




            <ScrollView style={{flex:1}}>


         


            <View style={{  marginTop:scale(5),  paddingHorizontal:scale(20)}}>



<View style={{  justifyContent:'center', alignItems:'center', flex:1,  marginTop:scale(20)}}>


<View>
<TextInput
onFocus={handleFocus1}
style={ focus1 ? styles.focusedInput : styles.input}
    type="text"
    placeholder= 'full name'

     onChangeText={text => setFullName(text)}
      value={fullName}
    />
    {fullName &&
  <Icon4 name="times-circle-o"  style={{position:'absolute',  right:scale(10),  top:scale(12)}} size={scale(17)} onPress={()=>setFullName('')} />}
   

</View>














<View style={{marginTop:scale(20)}}>

<TextInput
    onFocus={handleFocus}
    style={ focus ? styles.focusedInput : styles.input}
    type="text"
    placeholder= 'email'
 
      onChangeText={text => setEmail(text)}
      value={email}
    />
    {email  &&
    <Icon4 name="times-circle-o"  style={{position:'absolute', right:scale(10), top:scale(12)}} size={scale(17)} onPress={()=>setEmail('')} />}
</View>






</View>




<View style={{display:'flex', marginTop:scale(10),   flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:scale(10)}}>
                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('CreatePassword')} >
                                 <View style={styles.btn4}>
                                                                    
                                 <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#218073' }}>Continue as a Guest </Text>
                                    </View>
                                  </TouchableOpacity>

                                                       


          </View>




            <View style={{marginTop:scale(40),   display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'row', gap:20}}>

<View style={{backgroundColor:'black', borderColor:'gray', width:scale(300),   justifyContent:'center', alignItems:'center',  height:scale(0.5)}}></View>
<Text style={{fontWeight:400, color:'gray', fontSize:scale(11)}}>Or continue  with</Text>
<View style={{backgroundColor:'black', borderColor:'black', width:scale(300),   justifyContent:'center', alignItems:'center', height:scale(0.5)}}></View>
</View>



<View style={{  marginTop:scale(10), flex:1, justifyContent:'center', alignItems:'center'}}>
      <TouchableOpacity activeOpacity={0.7} >
                <View style={styles.btn2}>
                    <Text style={{ fontWeight:'bold', color:'black'}}><Icon2 name="apple" size={scale(20)}/>    </Text>
                    <Text style={{fontSize:scale(13), fontWeight:'bold', }}>Continue with Apple </Text>
                  </View>
                  </TouchableOpacity>


                  <TouchableOpacity activeOpacity={0.7} >
                <View style={styles.btn2}>
                    <Text style={{ fontWeight:'bold', color:'black'}}>   <Image source={require('../../images/googleicon.png')} style={{width:scale(17), height:scale(17)}}/>   </Text>
                    <Text style={{fontSize:scale(13), fontWeight:'bold', }}>Continue with Google </Text>
                  </View>
                  </TouchableOpacity>



                 
</View>







<View style={{ marginTop:scale(50),  flexDirection:'row', alignItems:'center', justifyContent:'center',  gap:10}}>
                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')} >
                                 <View style={styles.btn5}>
                                                                    
                                 <Text style={{fontSize:scale(9), fontWeight:'bold', color:'#2B04DB' }} >Already Have an Account?  Login </Text>
                                    </View>
                                  </TouchableOpacity>
                                                       


          </View>

          





</View>


            </ScrollView>




        </View>
        </View>

   



    
      
    )





}


export default SignUp


const styles = StyleSheet.create({



  btn4:{
    height: scale(35),
    width:scale(160),
    backgroundColor: '#F1F2FF',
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



  btn5:{
    height: scale(35),
    width:scale(200),
    backgroundColor: '#F1F2FF',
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


         
  btn3:{
    height: scale(33),
    width:scale(150),
    backgroundColor: '#d3f4ec',
    marginTop:scale(20),
    borderWidth:0.2,
    borderColor: 'gray',
    borderRadius:50,
    justifyContent:'center',
   
    textAlign:'center',
    alignItems:'center'
  //elevation:5
    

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
        borderWidth: 0.6,
        backgroundColor:'#F2F3F5',
        elevation:10,
        borderColor:'gray'
     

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
        flexDirection:'row',
        elevation:15
        

    }, 

    
})
