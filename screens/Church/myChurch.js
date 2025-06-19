




import {React, useState,  useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import { useEvent } from 'expo';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome'
import SelectDropdown from 'react-native-select-dropdown'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

  import {Churches} from "../data"







const MyChurch = ()=>{


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
 



    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>
          <View style={{   width:'100%', backgroundColor:'whitesmoke', height: scale(130)}}>


                 <View style={{marginTop:scale(60), gap:scale(90), flexDirection:'row', alignItems:'center', paddingHorizontal:scale(25)}}>
                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Home')}>
                          <View style={{}}>
                          <Icon2 name="arrow-back-ios" color="black" size={scale(25)}/>
                                 </View>
                    </TouchableOpacity>
                    <Text style={{fontWeight:700, fontSize:scale(15)}}>My Church</Text>
                </View>



                

          </View>



























          <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>
            
         
           




          <View style={{paddingHorizontal:scale(5), marginTop:scale(-5)}}>



            <View style={{ marginTop:scale(10), justifyContent:'center', alignItems:'center', gap:scale(5)}}>


                {Churches && Churches.map((item)=>(


         <View key={item.id} style={{paddingVertical:scale(4)}}>

                       <TouchableOpacity activeOpacity={0.6}  onPress={()=>navigation.navigate('MyChurchDetails', item)}>

                <View style={{borderWidth:0.3, width:scale(300),  borderRadius:15, borderColor:'gray', backgroundColor:'#E5E5FF',    height:scale(120)}}>

                    <View style={{ justifyContent:'center', alignItems:'center', textAlign:'center', marginTop:scale(15)  }}>
                        <Image source={item.image} style={{width:scale(30), height:scale(30), borderRadius:50}} />

                            <Text style={{color:'black', marginTop:scale(10), fontWeight:900, fontSize:scale(13)}}>{item.name}</Text>
                            <Text style={{color:'black', marginTop:scale(10), fontWeight:400, fontSize:scale(9)}}>{item.location}</Text>

                    </View>

                    
                </View>
                     </TouchableOpacity>
                     </View>

                ))}

                

             


{/* 
                     <TouchableOpacity activeOpacity={0.6}>
                  <View style={{borderWidth:0.3, width:scale(300), marginTop:scale(40),  borderRadius:15, borderColor:'gray', backgroundColor:'#D3F4EC',    height:scale(150)}}>

                    <View style={{ justifyContent:'center', alignItems:'center', textAlign:'center', marginBottom:'auto', marginTop:'auto'  }}>
                            <Text style={{textAlign:'center', borderWidth:1, padding:scale(15), borderRadius:50, backgroundColor:'#4CA5A2', borderColor:'#4CA5A2'}}><Icon name="calendar-search" color="white" size={scale(25)}/></Text>
                            <Text style={{color:'black', marginTop:scale(10), fontWeight:600, fontSize:scale(13)}}>Donation History</Text>

                    </View>

                    
                </View>
                           </TouchableOpacity> */}


                



            </View>













          </View>








          

























            </ScrollView>


      </View>


      <View style={{backgroundColor:'white', height:scale(45)}}>

      </View>


  
    
    

  

      </View>
    



      
    )
}







const styles = StyleSheet.create({



     focusedInput: {
        height: scale(40),
        padding: 10,
        width:scale(280),
        borderRadius:12,
        borderWidth: 0.6,
       
      },


   contentContainer: {
   // flex: 1,
   // padding: 14
   
    
  //  alignItems: 'center',
  },





      btn2:{
        height: scale(40),
        width:scale(230),
        backgroundColor: '#2B04DB',
        borderWidth:0.3,
        borderColor: 'gray',
        borderRadius:50,
        justifyContent:'center',
        textAlign:'center',
        alignItems:'center'
      //elevation:5
        

    },






 dropdownButtonStyle: {
      width: scale(280),
      height: scale(40),
     // backgroundColor: '#E9ECEF',
      marginTop:scale(20),
      borderRadius: 12,
      flexDirection: 'row',
      borderWidth:0.3,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 12,
    },



     dropdownButtonStyle2: {
      width: scale(120),
      height: scale(45),
     // backgroundColor: '#E9ECEF',
      marginTop:scale(40),
      borderRadius: 10,
      flexDirection: 'row',
      borderWidth:0.3,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 12,
    },



        dropdownButtonTxtStyle2: {
      flex: 1,
      fontSize: scale(8),
      fontWeight: '600',
      color: '#151E26',
    },



    dropdownButtonTxtStyle: {
      flex: 1,
      fontSize: scale(12),
      fontWeight: '400',
      color: '#151E26',
    },
    dropdownButtonArrowStyle: {
      fontSize: scale(20),
    },
    dropdownButtonIconStyle: {
      fontSize: 28,
      marginRight: 8,
    },
    dropdownMenuStyle: {
      backgroundColor: '#E9ECEF',
      borderRadius: 8,
    },
    dropdownItemStyle: {
      width: '100%',
      flexDirection: 'row',
      paddingHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 8,
    },
    dropdownItemTxtStyle: {
      flex: 1,
      fontSize: 18,
      fontWeight: '500',
      color: '#151E26',
    },


     dropdownItemTxtStyle2: {
      flex: 1,
      fontSize: 10,
      fontWeight: '500',
      color: '#151E26',
    },
    dropdownItemIconStyle: {
      fontSize: 28,
      marginRight: 8,
    },





















  


    input2: {
        height: scale(45),
        padding: 15,
        width:scale(300),
        borderRadius:50,
        borderWidth: 0.4,
      },



      
    input3: {
        height: scale(45),
        padding: 15,
        width:scale(300),
        borderRadius:10,
        borderWidth: 0.4,
      },



     input: {
    height: scale(40),
    margin: scale(12),
    borderWidth: 1,
    padding: scale(10),
    width:scale(140),
    borderRadius:50,
    borderColor:'gray',
    backgroundColor:'transparent'
    


  },


  video: {
    width: '100%',
    height:scale(245),
  },





    


    btn:{
       


        height: scale(30),
        width:scale(150),
        backgroundColor:'transparent',
     //   marginTop:scale(30),
        borderWidth:1,
        borderColor:'white',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row',
        elevation:15
        

    }, 




  headerContainer: {
    marginTop:scale(13),
   // marginHorizontal: scale(10),
    paddingHorizontal:scale(20)

   
  },



  animatedBox: {
     
    backgroundColor: "#100076",
    height:'150%',
    zIndex: 0,
  //  marginTop:40
   
  },












  container2: {
    flex: 1,
   // paddingTop: 200,
    
  },
 



  container1: {
    flex: 1,
  
  },



    container: {
         flex: 1,
      
      },
     
    


});


export default MyChurch