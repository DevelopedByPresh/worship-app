

import { StatusBar } from 'expo-status-bar';

import {View, Alert,   Modal,  TouchableOpacity, StyleSheet, Text,  ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'





const SelectUser = ()=>{


    
        const navigation = useNavigation()
    
    
    
    

    return(

        <ImageBackground source={require('../../images/image4.png')} style={{flex:1}}>
            <StatusBar style="light"/>

            <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(350)}}>


            <Text style={{color:'#FFFFFF', fontFamily:'Nunito', fontWeight:900, fontSize:scale(20)}}>Welcome To Worsship!</Text>
            <Text style={{color:'#FFFFFF', fontFamily:'Nunito', fontWeight:400, fontSize:scale(17), paddingVertical:10}}>How would you like to join us?</Text>


<View style={{marginTop:scale(100), justifyContent:'center', alignItems:'center'}}>



              <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Login')}>
                <View style={styles.btn}>
                    <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white'}}>Log in as a user</Text>
                  </View>
                  </TouchableOpacity>


                  </View>



                  <View style={{marginTop:scale(30)}}>



              <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('SignUp')}>
                <View style={styles.btn2}>
                    <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white'}}>Use as a Guest</Text>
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
        width:scale(290),
        backgroundColor:'#5EC4B3',

        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        elevation:30
        

    },



    btn:{
        height: scale(45),
        width:scale(290),
        backgroundColor:'#2B04DB',

        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        elevation:30
        

    }, 

    
})
