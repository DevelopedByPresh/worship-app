
import {View, Alert,   Modal,  StyleSheet, Text, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';





const SplashScreen1 = ()=>{

    const navigation = useNavigation()



    useEffect(()=>{
        setTimeout(()=>{
            navigation.navigate('SplashScreen2')
            
            
        },2000)
    },[])

    

    return(



        
        <View style={{flex:1, backgroundColor:'#2B04DB', display:'flex', justifyContent:'center', alignItems:'center'}}>
               <StatusBar style="light"  />
        <Image source={require('../../images/blueLogo.png')} style={{width:scale(200), height:scale(200)}}/>
       </View>

  



    // </View>



    // </View>





    
      
    )





}


export default SplashScreen1


const styles = StyleSheet.create({

    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    }

    
})
