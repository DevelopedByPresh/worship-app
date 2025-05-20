

import { StatusBar } from 'expo-status-bar';

import {View, Alert,   Modal,  TouchableOpacity, StyleSheet, Text,  ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'





const SelectUser = ()=>{


    
        const navigation = useNavigation()
    
    
    
    

    return(

        <ImageBackground source={require('../images/image4.png')} style={{flex:1}}>
            <StatusBar translucent   StatusBarStyle='light-content'/>

            <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(270)}}>


            <Text style={{color:'white', fontWeight:900, fontSize:scale(20)}}>Welcome To Worsship!</Text>
            <Text style={{color:'white', fontWeight:400, fontSize:scale(13), paddingVertical:10}}>How would you like to join us</Text>
            <Text style={{color:'white', paddingVertical:scale(10), fontSize:scale(11)}}>Select an Option from Below.</Text>


<View style={{marginTop:scale(40)}}>



              <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')}>
                <View style={styles.btn}>
                    <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white'}}>Log in as a user</Text>
                  </View>
                  </TouchableOpacity>





                  <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')}>
                <View style={styles.btn2}>
                    <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB'}}>Log in as Admin</Text>
                  </View>
                  </TouchableOpacity>


                  </View>




            </View>

         

 


    </ImageBackground>





    
      
    )





}


export default SelectUser


const styles = StyleSheet.create({

    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    },



    
    btn2:{
        height: scale(45),
        width:scale(250),
        backgroundColor:'white',
        marginTop:scale(30),

        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        elevation:30
        

    },



    btn:{
        height: scale(45),
        width:scale(250),
        backgroundColor:'#2B04DB',

        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        elevation:30
        

    }, 

    
})
