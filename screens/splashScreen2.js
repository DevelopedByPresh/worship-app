

import { StatusBar } from 'expo-status-bar';

import {View, Alert,   Modal,  StyleSheet, Text,  ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'





const SplashScreen2 = ()=>{


    
        const navigation = useNavigation()
    
    
    
        useEffect(()=>{
            setTimeout(()=>{
                navigation.navigate('OnboardingSwiper')
                
                
            },3000)
        },[])

    

    return(

        <View style={{flex:1, backgroundColor:"#FFFFFF",  display:'flex', justifyContent:'center', alignItems:'center'}}>
 <StatusBar translucent backgroundColor='rgba(0,0,0,0)' StatusBarStyle='dark-content'/>
        <View>
        <Image source={require('../images/whiteLogo.png')} style={{width:scale(250), height:scale(250), resizeMode:'cover'}}/>





    </View>



    </View>





    
      
    )





}


export default SplashScreen2


const styles = StyleSheet.create({

    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    }

    
})
