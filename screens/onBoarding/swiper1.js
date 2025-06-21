
import {View, Alert, TouchableOpacity,   Modal,  StyleSheet, Text, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';

import Icon from 'react-native-vector-icons/FontAwesome6'





const Swiper1 = ()=>{

    const navigation = useNavigation()



    

    return(




        
        <ImageBackground source={require('../../images/image6.jpg')} style={{flex:1}}>
              <StatusBar style="light"  />

              <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(550)}}>
                 <Text style={{  color:'white', alignItems:'center', fontWeight:900,  fontSize:scale(23), fontWeight:'bold'}}>Experience  Worship</Text>
               <Text style={{  color:'white',  marginTop:scale(10), fontWeight:900, alignItems:'center',  fontSize:scale(23), fontWeight:'bold'}}>Anytime,  Anywhere</Text>
              </View>
      

        <View style={{ paddingHorizontal:scale(40), position:'absolute', right:scale(0), top:scale(100) }}>
            <TouchableOpacity activeOpacity={0.3} onPress={()=>navigation.navigate('Swiper2')}>
            <Text style={{color:'white', fontSize:scale(17), fontWeight:500}}>Skip</Text>
            </TouchableOpacity>




             {/* <TouchableOpacity activeOpacity={0.3} onPress={()=>navigation.navigate('Swiper2')}>
                <View style={styles.next}>
                      <Icon name="arrow-right-long" color="white" size={scale(17)}/>

                </View>
                
            </TouchableOpacity> */}

                
        </View>
        
        </ImageBackground>



        
    //     <View style={{flex:1,  display:'flex', justifyContent:'center', alignItems:'center'}}>
    //            <StatusBar style="light"  />
    //     <Image source={require('../images/image6.jpg')} style={{width:scale(200), height:scale(200)}}/>
    //    </View>

  



    // </View>



    // </View>





    
      
    )





}


export default Swiper1


const styles = StyleSheet.create({

    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    }

    
})
