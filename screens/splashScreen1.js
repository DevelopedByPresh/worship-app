
import {View, Alert,   Modal,  StyleSheet, Text, StatusBar, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'






const SplashScreen1 = ()=>{

    const navigation = useNavigation()



    useEffect(()=>{
        setTimeout(()=>{
            navigation.navigate('SplashScreen2')
            
            
        },3000)
    },[])

    

    return(

        <View style={{flex:1, backgroundColor:"#2B04DB",  display:'flex', justifyContent:'center', alignItems:'center'}}>
 <StatusBar translucent backgroundColor='rgba(0,0,0,0)'/>
        <View>
        <Image source={require('../images/blueLogo.png')} style={{width:scale(250), height:scale(250), resizeMode:'cover'}}/>





    </View>



    </View>





    
      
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
