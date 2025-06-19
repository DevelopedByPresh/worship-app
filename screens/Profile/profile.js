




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

  


    import { MoreOrLess } from "@rntext/more-or-less";







const Profile = ()=>{


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
 



    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>

          
          <View style={{   width:'100%', backgroundColor:'whitesmoke', height: scale(170)}}>


                 <View style={{marginTop:scale(50), gap:scale(90), flexDirection:'row', alignItems:'center', paddingHorizontal:scale(25)}}>
                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Home')}>
                          <View style={{}}>
                          <Icon2 name="arrow-back-ios" color="black" size={scale(25)}/>
                                 </View>
                    </TouchableOpacity>
                    <Text style={{fontWeight:700, fontSize:scale(15)}}>My Profile</Text>
                </View>



                       <View style={{  justifyContent:'space-between', alignItems:'center', marginTop:scale(40), flexDirection:'row', paddingHorizontal:scale(20),   }}>



                       <View style={{ flexDirection:'row', gap:scale(15)  }}>
                    
                        <TouchableOpacity> 
                              <View>      
                                 <View style={{backgroundColor:'white', marginTop:moderateScale(-10),  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(45), height:scale(45), borderRadius:50, borderColor:'black'}}>
                                     <Image source={require('../../images/avatar.png')} style={{width:scale(50), height:scale(50), borderRadius:50}}/>
                                 </View>
                    
                         <Text 
                         style={{
                              position:'absolute',
                              borderColor:'#100076',
                              borderWidth:1.5,
                               borderStyle:'dashed', 
                               fontSize:scale(10),
                               left:scale(33),
                               top:scale(-10),
                                backgroundColor:'white', 
                                width:scale(19),
                                height:scale(19),
                                color:'white',
                                 borderRadius:50,
                                 alignItems:'center',
                                 justifyContent:'center',
                                 textAlign:'center'
                               }}
                               > 
                               <Icon size={scale(17)} name="check-bold" style={{color:'#100076', textAlign:'center' }}/>
                    
                                   </Text>
                                   
                                 </View> 
                         </TouchableOpacity> 
                    
                    

                  
                                 <View>
                                 <Text style={{color:'black', fontSize:scale(14), fontWeight:900}}>Blessing Ola</Text>
                                 <Text style={{color:'black', fontSize:scale(8), fontWeight:400}}>Worsshipper since 2025</Text>
                                 </View>
                    

                                  </View>


                                 <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('EditProfile')}>
                                     <View style={{paddingHorizontal:scale(10)}}> 
                                    <View style={{borderWidth:1, width:scale(60), borderRadius:50, height:scale(25),  justifyContent:'center', alignItems:'center'}}>
                                     <Text style={{fontSize:scale(11), fontWeight:500}}>Edit</Text>
                                    </View>
                                   
                                  </View>

                                 </TouchableOpacity>
                                 




                                  </View>


             


          </View>



























          <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>
            
            <View>


        <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('GeneralSettings')}>

                <View style={{borderWidth:0.6,  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>


                     <TouchableOpacity >
                          <View style={{flexDirection:'row', gap:15,  alignItems:'center',}} >
                          <Icon3 name="settings" color="#1E675E"  size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>General settings</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9)}}>Manage account activities</Text>
                          </View>

                    </View>

                     </TouchableOpacity>
                  


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




     
         
        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6, marginTop:scale(20),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                          <Icon name="shield-key-outline" color="#1E675E"  size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Payments</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9)}}>Manage cards for in-app payments</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




            </View>
           




  {/* others start */}
          <View style={{paddingHorizontal:scale(5), marginTop:scale(20)}}>

            <Text style={{fontWeight:600, fontSize:scale(13)}}>Others</Text>


            <View style={{ marginTop:scale(10), flexDirection:'row', gap:scale(5)}}>

                <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#F1F2FF',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon name="account-group" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>My Groups</Text>
                    
                </View>


                  <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FAF5FF',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon2 name="group" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Referrals</Text>
                    
                </View>



            </View>












             <View style={{ marginTop:scale(12), flexDirection:'row', gap:scale(5)}}>

                <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FFF1F1',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon name="checkbox-multiple-blank-circle" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Faith Progress Tracker</Text>
                    
                </View>


                  <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FAF5FF',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon name="family-tree" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Communities</Text>
                    
                </View>



            </View>


          </View>








          

          {/* others end */}







{/* bottom part start */}


   <View style={{marginTop:scale(25), paddingHorizontal:scale(5)}}>


        <TouchableOpacity activeOpacity={0.5} >

                <View style={{borderWidth:0.6,  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(45)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                          <Icon name="message-question" color="#306532"  size={scale(13)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(9)}}>Help and Support</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




         
        <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('SupportWorrship')}>

                <View style={{borderWidth:0.6, marginTop:scale(10),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(45)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                          <Icon4 name="hands-holding-circle" color="#F83B3B" size={scale(12)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(9)}}>Support Worsship</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




     
         
        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6, marginTop:scale(10),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(45)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                          <Icon name="logout" color="#1E675E" size={scale(15)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(9)}}>Logout</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




            </View>


{/* bottom part end */}
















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


export default Profile