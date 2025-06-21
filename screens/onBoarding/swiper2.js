
import {View, Alert, TouchableOpacity,   Modal,  StyleSheet, Text, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';

import Icon from 'react-native-vector-icons/FontAwesome6'





const Swiper2 = ()=>{

    const navigation = useNavigation()




    return(




        
        <ImageBackground source={require('../../images/image1.png')} style={{flex:1, paddingBottom:scale(20)}}>
              <StatusBar style="light"  />

              <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(450)}}>
                 <Text style={{  color:'white', alignItems:'center',  fontSize:scale(20), fontWeight:'bold'}}>Discover .   Connect .   Worship .</Text>

              </View>
      

        <View style={{marginTop:scale(60),  alignItems:'center',  justifyContent:'center'}}>
            <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('SelectUser')}>
                          <View style={styles.btn2}>
                              <Text style={{fontSize:scale(17), fontWeight:'bold', color:'white' }}>Get Started</Text>
                            </View>
                            </TouchableOpacity>

                
        </View>
        
        </ImageBackground>



        






    
      
    )





}


export default Swiper2


const styles = StyleSheet.create({


       btn2:{
        height: scale(50),
        width:scale(290),
        backgroundColor:'#2B04DB',
       // marginBottom:scale(210),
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

    }

    
})
