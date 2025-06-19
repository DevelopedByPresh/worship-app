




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
import Icon6 from 'react-native-vector-icons/FontAwesome5'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

  


    import { MoreOrLess } from "@rntext/more-or-less";







const Session = ()=>{


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const data = ['All', 'Counselling', 'LiveStream', 'Podcast', 'Other', 'Watch']

    const [selectedOption, setSelectedOption] = useState('Counselling')

    const [showCard, setShowCard] = useState(false)

    const items = [1,2,3,4,5]






   const CheckBox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
         <Text style={{fontSize:scale(9), fontWeight:900, color:isChecked ? 'white' :'#747583' }}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );



        const handleCheck = (option) => {
      setSelectedOption(option === selectedOption ? null : option);
    };






 



    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>

          
          <View style={{   width:'100%', backgroundColor:'whitesmoke', height: scale(130)}}>


                 <View style={{marginTop:scale(60), justifyContent:'space-between',  flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20)}}>

                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Calendar')}>
                          <View >
                          <Icon2 name="arrow-back-ios" color="black" size={scale(20)}/>
                                 </View>
                    </TouchableOpacity>
                    <Text style={{fontWeight:700, fontSize:scale(15)}}> Join Session</Text>



                      <View style={{flexDirection:'row', gap:scale(10), alignItems:'center'}} >

                              <TouchableOpacity activeOpacity={0.7} >
                                 <Icon name="calendar" color="#2B04DB" size={scale(15)}/>
                        </TouchableOpacity>
                     
                      


                           <TouchableOpacity activeOpacity={0.7} >
                          <Text><Icon name="dots-vertical" color="black" size={scale(15)}/></Text>                      
                            </TouchableOpacity>
                                 </View>


                    
                </View>



                       <View style={{  alignItems:'center', marginTop:scale(20),  paddingHorizontal:scale(10),   }}>

























                                  </View>


             


          </View>



























          <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>
















            
            <View style={{marginTop:scale(20)}} >



        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6,  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>


                     <TouchableOpacity >
                          <View style={{flexDirection:'row', gap:15,  alignItems:'center',}} >
                         <Image source={require('../../images/smith.png')} style={{width:scale(40), borderRadius:50, height:scale(40)}}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(13)}}>Pastor Smith</Text>
                          </View>

                    </View>

                     </TouchableOpacity>
                  


                          <TouchableOpacity activeOpacity={0.7}  onPress={()=>setShowCard(!showCard)}>
                          <Text style={{borderWidth:0.3, fontSize:scale(8), paddingBottom:scale(5), paddingRight:scale(10), paddingLeft:scale(10), paddingTop:scale(4), borderRadius:50}}><Icon4 name="circle-dot" color="green" size={scale(9)} style={{color:'green'}}/>  Online</Text>                      
                            </TouchableOpacity>
                  


                </View>
         </TouchableOpacity>


            </View>
           





           <View style={{marginTop:scale(80), alignItems:'center'}}>

            <Image source={require('../../images/session.png')} style={{width:scale(170), height:scale(130)}}/>

            </View>



            <View style={{marginTop:scale(60), alignItems:'center'}}>

                <Text style={{fontSize:scale(14), fontWeight:700}}>Join Session</Text>


                <Text style={{fontSize:scale(12), marginTop:scale(15), fontWeight:300}}>Pastor Smith is online now. You can send</Text>

                <Text style={{fontSize:scale(12), marginTop:scale(5), fontWeight:300}}>a request to join the session for 1 hour</Text>



                </View>





                                 <View style={{flexDirection:'row', marginTop:scale(70), alignItems:'center', justifyContent:'center', gap:scale(15)}}>


                    
                                                <View style={{justifyContent:'center', alignItems:'center'}}>
                    
                                      <TouchableOpacity activeOpacity={0.7} >
                                                              <View 
                                                              style={{
                                                                        height: scale(40),
                                                                        width:scale(130),
                                                                       backgroundColor: 'transparent',
                                                                           borderWidth:0.3,
                                                                         borderColor: '#2B04DB',
                                                                         borderRadius:50,
                                                                        justifyContent:'center',
                                                                       textAlign:'center',
                                                                       alignItems:'center'
                                                                       }} 
                                                                  >
                                                           
                                                                  <Text style={{fontSize:scale(12), fontWeight:'bold', color:'#2B04DB' }}>Cancel</Text>
                                                                </View>
                                                                </TouchableOpacity>
                    
                                              </View>



                    
                                      <TouchableOpacity activeOpacity={0.7}  onPress={()=>navigation.navigate('JoinSession')}>
                                                              <View 
                                                              style={{
                                                                        height: scale(40),
                                                                        width:scale(130),
                                                                       backgroundColor: '#2B04DB',
                                                                           borderWidth:0.3,
                                                                         borderColor: '#2B04DB',
                                                                         borderRadius:50,
                                                                        justifyContent:'center',
                                                                       textAlign:'center',
                                                                       alignItems:'center'
                                                                       }} 
                                                                  >
                                                           
                                                                  <Text style={{fontSize:scale(12), fontWeight:'bold', color:'white' }}>Join Session</Text>
                                                                </View>
                                                                </TouchableOpacity>
                    








                                              
                    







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


export default Session