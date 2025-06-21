




import {React, useState,  useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, FlatList, Switch, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import { useEvent } from 'expo';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome'
import Icon6 from 'react-native-vector-icons/FontAwesome5'
import SelectDropdown from 'react-native-select-dropdown'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useVideoPlayer, VideoView } from 'expo-video';






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

  


    import { MoreOrLess } from "@rntext/more-or-less";
    import {TrendingData} from "../data"

    import CalendarPicker from "react-native-calendar-picker";









    const CategoryCheckBox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
         <Text style={{fontSize:scale(8), fontWeight:900, color:isChecked ? 'white' :'black' }}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );




      const SlotCheckBox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
         <Text style={{fontSize:scale(8), fontWeight:900, color:isChecked ? 'white' :'black' }}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );




    const AcceptCheckbox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         <Icon2 name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
         {/* <Text style={styles.label}>{label}</Text> */}
        </View>
      
      </TouchableOpacity>
    );






const Step1 = ({onPrevious,  onNext, showCounselling,  setModalVisible,  category, donationList, selectedCategory, handleCheckCategory, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20),  justifyContent:'space-between'}}>

                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Book Counselling</Text>

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>


            <View style={{paddingHorizontal:scale(20),  marginTop:scale(50)}}>
                <Text style={{fontSize:scale(15), fontWeight:800}}>Hi Blessing!</Text>
                <Text style={{marginTop:scale(5), fontWeight:500, fontSize:scale(10)}}>Need Personal Guidance?</Text>
            </View>



            <View style={{paddingHorizontal:scale(20), marginTop:scale(40)}}>

                   <Text style={{fontSize:scale(13),  paddingVertical:scale(10), fontWeight:600}}>What do you need?</Text>



                <TextInput

                style={{borderWidth:0.3, width:scale(300), height:scale(40), borderRadius:10, borderColor:'gray', paddingHorizontal:scale(35)}}
                placeholder='Search...'
                
                
                />

                
                <Icon2 name="search" size={scale(13)} style={{position:'absolute', color:'gray', top:scale(50), left:scale(30)}}/>
                <Icon6 name="sliders-h" size={scale(13)} style={{position:'absolute', right:scale(0), top:scale(50), right:scale(45)}}/>

            </View>










       



   <View style={{ paddingHorizontal:scale(20), }}>
    
    <Text style={{fontWeight:700, marginTop:scale(60),   fontSize:scale(14)}}>Popular</Text>

    

  <View style={{ flexDirection:'row', justifyContent:'space-between',flexWrap:'wrap', gap:scale(3),  alignSelf:'center', alignItems:'center'}}>
  {category.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckCategory(option)} key={option}  >
  
              <View key={option}
              
              style={{
                height:scale(30),
                width:scale(97),
                backgroundColor: selectedCategory===option ? '#2B04DB' :  'transparent',
                marginTop:scale(10),
                borderWidth:0.7,
                borderColor: selectedCategory ===option ? '#2B04DB' : 'gray',
                borderRadius:50,
                justifyContent:'center',
               // paddingLeft:scale(20),
                textAlign:'center',
                alignItems:'center',
                flexDirection:'row',
               // marginRight:scale(10)
               
              }}
              
              onPress={() => handleCheckCategory(option)} >
                    <CategoryCheckBox 
                      key={option}
                      label={option}
                      isChecked={selectedCategory === option}
                      onCheck={()=>handleCheckCategory(option)}
                      />   
                </View>

                </TouchableOpacity>
                
                
                 ))}


                                

</View>



                 <View style={{justifyContent:'center', marginTop:scale(100), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Next</Text>
                                            </View>
                                            </TouchableOpacity>

                 </View>





</View>
                 




             



 
       </View>
            );









            
const Step2 = ({onPrevious,  onNext, setDate, selectedDate, OndateChange, currencyList, setModalVisible, showCounselling,  category, donationList, selectedCategory, handleCheckCategory, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Book Counselling</Text>
                     </View>
        </TouchableOpacity>


                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>

          





            <View style={{ marginTop:scale(100),}}>
            <CalendarPicker onDateChange={OndateChange}
             selectedDayColor='#2B04DB' 
             selectedDayTextColor='white'
             nextTitle={ <Icon2 name="arrow-forward-ios" color="black" size={scale(17)}/>}
             previousTitle={ <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>}
             previousTitleStyle={{paddingHorizontal:scale(20)}}
             nextTitleStyle={{paddingHorizontal:scale(20)}}
             width='320'

              />


            </View>








       



  

                 <View style={{justifyContent:'center', marginTop:scale(80), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Next</Text>
                                            </View>
                                            </TouchableOpacity>

                          </View>






                 




             



 
       </View>
            );







const Step3 = ({onPrevious,  onNext, setModalVisible, selectedDate, slotList, selectedSlot, handleCheckSlot, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(14)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Book Counselling</Text>
                     </View>
        </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)}  />
                           </Text>

                   </TouchableOpacity>
            </View>


  <View style={{justifyContent:'center', alignItems:'center'}}>




          <View style={{width:scale(310), flexDirection:'row',  alignItems:'center',  justifyContent:'space-between',  borderWidth:0.3,  marginTop:scale(80), height:scale(50), borderRadius:10}}>

            <View style={{flexDirection:'row',   gap:scale(20), paddingHorizontal:scale(10),  alignItems:'center'}}>
                  <TouchableOpacity >
                      <Text style={{backgroundColor:'#D3F4EC', padding:scale(8), borderRadius:30}}>
                             <Icon4 name="calendar" size={scale(11)}  />
                           </Text>

                   </TouchableOpacity>

        

                   <Text style={{fontSize:scale(9), fontWeight:600}}>{selectedDate}</Text>

            </View>

             <Text style={{paddingHorizontal:scale(10)}}>
                  <Icon2 name="arrow-forward-ios" color="black" size={scale(12)}/>

             </Text>
           


          </View>

  </View>

       



   <View style={{marginTop:scale(80)}}>

  <View style={{ flexDirection:'row',  justifyContent:'space-between', gap:scale(3), flexWrap:'wrap', width:scale(310),  alignSelf:'center', alignItems:'center'}}>
  {slotList.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckSlot(option)} key={option}>
  
              <View key={option}
              
              style={{
                height:scale(30),
                width:scale(100),
                backgroundColor: selectedSlot===option ? '#2B04DB' :  'transparent',
                marginTop:scale(15),
                borderWidth:0.7,
                borderColor: selectedSlot ===option ? '#2B04DB' : 'gray',
                borderRadius:10,
                justifyContent:'center',
               // paddingLeft:scale(20),
                textAlign:'center',
                alignItems:'center',
                flexDirection:'row',
               
               // marginRight:scale(10)
               
              }}
              
              onPress={() => SlotCheckBox(option)} >
                    <CategoryCheckBox 
                      key={option}
                      label={option}
                      isChecked={selectedSlot === option}
                      onCheck={()=>handleCheckSlot(option)}
                      />   
                </View>

                </TouchableOpacity>
                
                
                 ))}


                                

</View>



                 <View style={{justifyContent:'center', marginTop:scale(70), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Confirm Slot</Text>
                                            </View>
                                            </TouchableOpacity>

                 </View>





</View>
                 




             



 
       </View>
            );







const Step4 = ({onPrevious,  onNext, navigation, showCounselling, setModalVisible, handleCheckAccept, AcceptList, accept, CardList,    }) => (
    
         

  <View style={{marginTop:scale(30), }}>


   <View style={{flexDirection:'row', marginTop:scale(10), paddingHorizontal:scale(20), alignItems:'center',  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Session Preference</Text>
                     </View>
        </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>









    

              
              <View style={{marginTop:scale(30), justifyContent:'center' }}>

                <Text style={{paddingVertical:scale(10), paddingHorizontal:scale(30), fontWeight:600, fontSize:scale(10)}}>Add note to the Pastor (Optional)</Text>
                     

                     <View style={{alignItems:'center'}}>

                    
                   <SafeAreaView  style={{borderBottomColor: '#000',  width:scale(300), borderRadius:15, height:scale(150), borderWidth: 1,}}>
              
              
              <TextInput
                  type="text"
                   editable
                  multiline
                numberOfLines={6}
                 maxLength={200}
                 style={{padding:scale(10), }}
                   // onChangeText={text => setTestimony(text)}
                   // value={testimony}
                    placeholder='Write here...'
                  />
                  </SafeAreaView>
                   </View>
               
                  <Icon5 name="send"  style={{position:'absolute', right:scale(40), bottom:scale(15)}} size={scale(17)}  />
              
              </View>





              <View style={{ marginTop:scale(30),}}>
           <Text style={{paddingVertical:scale(10), paddingHorizontal:scale(30), fontWeight:600, fontSize:scale(10)}}>Available Pastors</Text>

           <View style={{alignItems:'center'}}>

      

<TouchableOpacity activeOpacity={0.7} onPress={onNext}> 


           <View style={{borderWidth:0.3, paddingVertical:scale(5), paddingHorizontal:scale(30), width:scale(300), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(120), borderRadius:10}}>

            <View>
                <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'}} style={{width:scale(70), borderRadius:50, resizeMode:'cover', height:scale(70)}}/>
            </View>


            <View>
                <Text style={{fontWeight:900, fontSize:scale(13), paddingVertical:scale(5)}}>Pastor Smith</Text>
                <Text style={{fontSize:scale(9), paddingVertical:scale(5)}}>Psychologist  |  Therapist  |  Pastor</Text>
                <Text style={{paddingVertical:scale(2), fontSize:scale(9),}}>Exp : 7 years</Text>

                <View style={{flexDirection:'row', marginTop:scale(10), gap:scale(10)}}>
                    <Text style={{fontSize:scale(8), borderWidth:0.5, paddingTop:scale(3), paddingBottom:scale(3), paddingRight:scale(12), paddingLeft:scale(12), alignItems:'center', textAlign:'center', justifyContent:'center', }}>Igbo</Text>
                    <Text style={{fontSize:scale(8), borderWidth:0.5, paddingTop:scale(3), paddingBottom:scale(3), paddingRight:scale(12), paddingLeft:scale(12), alignItems:'center', textAlign:'center', justifyContent:'center', }}>English</Text>


                </View>
            </View>

           </View>
           </TouchableOpacity>






           
<TouchableOpacity activeOpacity={0.7} onPress={onNext}> 


           <View style={{borderWidth:0.3, marginTop:scale(30),  paddingVertical:scale(5), paddingHorizontal:scale(30), width:scale(300), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(120), borderRadius:10}}>

            <View>
                <Image source={require("../../images/avatar.png")} style={{width:scale(70), borderRadius:50, height:scale(70)}}/>
            </View>


            <View>
                <Text style={{fontWeight:900, fontSize:scale(13), paddingVertical:scale(5)}}>Pastor Ayodeji</Text>
                <Text style={{fontSize:scale(9), paddingVertical:scale(5)}}>Psychologist  |  Therapist  |  Pastor</Text>
                <Text style={{paddingVertical:scale(2), fontSize:scale(9),}}>Exp : 7 years</Text>

                <View style={{flexDirection:'row', marginTop:scale(10), gap:scale(10)}}>
                    <Text style={{fontSize:scale(8), borderWidth:0.5, paddingTop:scale(3), paddingBottom:scale(3), paddingRight:scale(12), paddingLeft:scale(12), alignItems:'center', textAlign:'center', justifyContent:'center', }}>Youruba</Text>
                    <Text style={{fontSize:scale(8), borderWidth:0.5, paddingTop:scale(3), paddingBottom:scale(3), paddingRight:scale(12), paddingLeft:scale(12), alignItems:'center', textAlign:'center', justifyContent:'center', }}>English</Text>


                </View>
            </View>

           </View>
           </TouchableOpacity>
     </View>




              </View>

       



                






                 




             



 
       </View>
            );




















            const Step5 = ({onPrevious,  onNext, showCounselling, setModalVisible, handleCheckAccept, AcceptList, accept, CardList,    }) => (
    
         <View style={{   }}>

       

  <View >


   <View style={{ paddingHorizontal:scale(20), borderBottomRightRadius:70, borderBottomLeftRadius:70,  height:scale(220), width:scale(350), backgroundColor:'#2406AC'  }}>



         <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{marginTop:scale(20)}}>
              <Icon2 name="arrow-back-ios"  color="white" size={scale(17)}/>
                     </View>
           </TouchableOpacity>

   

               

                   <View style={{ }}>
                   <View style={{ alignItems:'center'}}>

                     <Image source={require('../../images/smith.png')} style={{ marginTop:scale(10), width:scale(230), height:scale(170)}}/>
                         </View>

                     <View style={{position:'absolute', bottom:scale(20), left:scale(50)}}>
                                <Text style={{color:'white', fontWeight:800, paddingVertical:scale(5), fontSize:scale(15)}}>Pastor Smith</Text>
                                <Text style={{color:'white', fontWeight:800, fontSize:scale(15)}}>Lagos, Nigeria</Text>
                         

                     </View>

             


                   </View>

            </View>

 <View style={{marginTop:scale(20), justifyContent:'center', alignItems:'center'}}>

 
              
       <TouchableOpacity activeOpacity={0.7} > 


           <View style={{borderWidth:0.3,  paddingVertical:scale(5), paddingHorizontal:scale(30), width:scale(320), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(110), borderRadius:10}}>

           


            <View>
                <Text style={{fontWeight:900, fontSize:scale(13), paddingVertical:scale(5)}}>Pastor Smith</Text>
                <Text style={{fontSize:scale(9), paddingVertical:scale(5)}}>Psychologist  |  Therapist  |  Pastor</Text>
                <Text style={{paddingVertical:scale(2), fontSize:scale(9),}}>Exp : 7 years</Text>

                <View style={{flexDirection:'row', marginTop:scale(10), gap:scale(10)}}>
                    <Text style={{fontSize:scale(8), borderWidth:0.5, paddingTop:scale(3), paddingBottom:scale(3), paddingRight:scale(12), paddingLeft:scale(12), alignItems:'center', textAlign:'center', justifyContent:'center', }}>Igbo</Text>
                    <Text style={{fontSize:scale(8), borderWidth:0.5, paddingTop:scale(3), paddingBottom:scale(3), paddingRight:scale(12), paddingLeft:scale(12), alignItems:'center', textAlign:'center', justifyContent:'center', }}>English</Text>


                </View>
            </View>

           </View>
           </TouchableOpacity>


</View>
 
  <View style={{paddingHorizontal:scale(20)}}>


 

       <View style={{flexDirection:'row', alignItems:'center',  justifyContent: "space-between", marginTop:scale(20)}}>

        <View>
            <Text style={{fontWeight:500, color:'gray', fontSize:scale(11)}}>Date</Text>
            <Text style={{fontWeight:500, marginTop:scale(5), color:'gray', fontSize:scale(11)}}>Time</Text>
        </View>


        <View>
           <Text style={{fontWeight:500, fontSize:scale(9)}}>May 17</Text>
            <Text style={{fontWeight:500, marginTop:scale(5), fontSize:scale(9)}}>11:00 - 12:00pm</Text>
        
        </View>


       </View>


       <View style={{borderWidth:0.3, borderColor:'gray', width:scale(310), marginTop:scale(20)}}></View>


         <View style={{flexDirection:'row', alignItems:'center',  justifyContent: "space-between", marginTop:scale(20)}}>

        <View>
            <Text style={{fontWeight:500, color:'gray',  fontSize:scale(10)}}>Name</Text>
            <Text style={{fontWeight:500, color:'gray', marginTop:scale(5), fontSize:scale(10)}}>Phone Number</Text>
            <Text style={{fontWeight:500, color:'gray',  marginTop:scale(5), fontSize:scale(10)}}>Email</Text>
        </View>


        <View >
           <Text style={{fontWeight:500, fontSize:scale(9)}}>Blessing Ola</Text>
            <Text style={{fontWeight:500, marginTop:scale(5), fontSize:scale(9)}}>07030684446</Text>
            <Text style={{fontWeight:500, marginTop:scale(5), fontSize:scale(9)}}>blessing@gmail.com</Text>
        
        </View>


       </View>

        <View style={{borderWidth:0.3, borderColor:'gray', width:scale(310), marginTop:scale(20)}}></View>


  </View>




   <View style={{justifyContent:'center', marginTop:scale(25), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Book</Text>
                                            </View>
                                            </TouchableOpacity>

                 </View>




          

            








       






                 




             



 
       </View>



  </View>


            );








            
const Step6 = ({onPrevious,  onNext, GoToCalendar, navigation, toggleSwitch, isEnabled, setDate, selectedDate, OndateChange, currencyList, setModalVisible, showCounselling,  category, donationList, selectedCategory, handleCheckCategory, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Counselling</Text>
                     </View>
        </TouchableOpacity>


                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>



            <View style={{alignItems:'center', marginTop:scale(50), justifyContent:'center'}}>

                <Text style={{color:'gray', fontWeight:800, fontSize:scale(14)}}>Session booked successfully</Text>
                <Text style={{ marginTop:scale(20), fontWeight:800, fontSize:scale(14)}}>Session with Pastor Smith</Text>
                <Text style={{ marginTop:scale(20), color:'#2CA08E', fontWeight:800, fontSize:scale(14)}}>17th may 2025</Text>
                <Text style={{ marginTop:scale(20), color:'gray', fontWeight:300, fontSize:scale(11)}}>You can always edit your event information</Text>
                <Text style={{ marginTop:scale(4), color:'gray', fontWeight:300, fontSize:scale(11)}}>from your personal events page.</Text>






                
                           
                        <TouchableOpacity activeOpacity={0.9}>
                
                                <View style={{borderWidth:0.3, width:scale(250), marginTop:scale(40),   borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>
                
                                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                                           <Icon name="calendar" color="black" size={scale(17)}/>
                                          <View>
                                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Add to events Calendar</Text>
                                          </View>
                
                                    </View>
                
                
                                      <View>
                                <Switch
                          trackColor={{false: 'gray', true: '#1E675E'}}
                          thumbColor={isEnabled ? '#2B04DB' : 'black'}
                          ios_backgroundColor="#3e3e3e"
                          onValueChange={toggleSwitch}
                          value={isEnabled}
                        />
                                    </View>
                                  
                
                
                                </View>
                         </TouchableOpacity>




            </View>

          





          







       



  

                 <View style={{justifyContent:'center', marginTop:scale(50),  alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={GoToCalendar}>
                                          <View style={styles.btn2} >
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Go to Events Calendar</Text>
                                            </View>
                                            </TouchableOpacity>












                                                <View style={{justifyContent:'center', marginTop:scale(30), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7} >
                                          <View 
                                          style={{
                                                    height: scale(45),
                                                    width:scale(280),
                                                   backgroundColor: 'transparent',
                                                       borderWidth:0.3,
                                                     borderColor: '#2B04DB',
                                                     borderRadius:50,
                                                    justifyContent:'center',
                                                   textAlign:'center',
                                                   alignItems:'center'
                                                   }} 
                                              >
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>View Session Details</Text>
                                            </View>
                                            </TouchableOpacity>

                          </View>







                          </View>




                        






                 




             



 
       </View>
            );

























 const steps = [Step1, Step2, Step3, Step4, Step5, Step6,   ];
















const MyChurchDetails = ({route})=>{
    const item = route.params


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)


       const [currentStep, setCurrentStep] = useState(0);
         const CurrentStepComponent = steps[currentStep];
          const [counselling, showCounselling] = useState(false)
                 const [isEnabled, setIsEnabled] = useState(false);
              const toggleSwitch = () => setIsEnabled(previousState => !previousState);
      
    
    
            const [selectedCategory, setSelectedCategory] = useState("Depression");
            const [selectedSlot, setSelectedSlot] = useState('11:00 - 12:00pm');
            const [accept, setAccept] = useState(null)
            const [date, setDate] = useState(null)
    
           
    
                const category = ["Depression", "Grief", "Personal", "RelationShip Issues", 'Family', 'Spiritual' ];
              const donationList = [ 'Tithes', 'General Mission', 'Seed Faith', 'Offering', 'Church Building'];
              const currencyList = [ 'VND (Viet Nam Dong)', 'USD (Dollar)', 'Naira', 'NT$ (Taiwan Dollar)', 'J$ (Jamaika Dollar)'];
              
    
              const slotList =[
                '9:00 - 10:00am',
                '10:00 - 11:00am',
                '11:00 - 12:00pm',
                '12:00 - 1:00pm',
                "2:00 - 3:00pm", 
                "3:00 - 4:00pm", 
                "4:00 - 5:00pm", 
                "5:00 - 6:00pm", 
                "6:00 - 7:00pm", 
                "7:00 - 8:00pm", 
                 ]
              const CardList =['Access Bank', 'First Bank', 'UBA', 'Fidelity Bank']
              const AcceptList = ['yes',]
              const [modalVisible, setModalVisible] = useState(false);

              const selectedDate = date ? date.toString() : "";

           


         const videoSource = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4';
        
        
        
        
              const player = useVideoPlayer(videoSource, (player) => {
                player.loop = true; // Optional: enable looping
              //  player.play(); // Optional: start playing immediately
              });
        
              
              const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });



              const GoToCalendar = ()=>{
                setModalVisible(false)
                navigation.navigate('Calendar')
              }



              const OndateChange = (pickedDate)=>{
             setDate(pickedDate)


              }
        
        
    
    
    
         
           const CounsellingDrawer = ()=>{
             setModalVisible(true)
             showCounselling(true)
            
           
    
           }



                 const handleCheckCategory = (option) => {
      setSelectedCategory(option === selectedCategory ? null : option);
    };



      const handleCheckAccept = (option) => {
      setAccept(option === accept ? null : option);
    };



        const handleCheckSlot = (option) => {
      setSelectedSlot(option === selectedSlot ? null : option);
    };



              
    const handleNext = () => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    };
  
      const handlePrevious = () => {
          if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
          }
      };





   



    
        const Trending = ({item})=>{
        
          return(
              
             <View>
    
    
              <TouchableOpacity activeOpacity={0.7} >
    
                <View style={{marginRight:scale(10)}} >
                  <Image source={{uri:item?.image}} style={{width:scale(100), resizeMode:'cover', borderRadius:5, height:scale(100),}} />
                </View>
                 <Text style={{fontWeight:900,marginTop:scale(5), fontSize:scale(9)}}>{item.title}</Text>
                 <Text style={{fontWeight:400, fontSize:scale(8)}}>{item.name}</Text>
                      <View  style={{ position:'absolute', bottom:scale(40) , right:scale(17),  borderRadius:5, backgroundColor:'#2CA08E', width:scale(30), justifyContent:'center', alignItems:'center', height:scale(20)}}>
                     <Text   style={{color:'white', fontWeight:600, fontSize:scale(7)}}>{item.time}</Text>
                   </View>
                   </TouchableOpacity>
             </View>
        
    
                
          
      
          )
      }
    
 



    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>

          
          <View style={{   width:'100%', backgroundColor:'whitesmoke', height: scale(170)}}>


                 <View style={{marginTop:scale(50), gap:scale(90), flexDirection:'row', alignItems:'center', paddingHorizontal:scale(25)}}>
                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('MyChurch')}>
                          <View style={{}}>
                          <Icon2 name="arrow-back-ios" color="black" size={scale(25)}/>
                                 </View>
                    </TouchableOpacity>
                    <Text style={{fontWeight:700, fontSize:scale(15)}}>My Church</Text>
                </View>



                       <View style={{  justifyContent:'space-between', alignItems:'center', marginTop:scale(40), flexDirection:'row', paddingHorizontal:scale(20),   }}>



                       <View style={{ flexDirection:'row', gap:scale(15)  }}>
                    
                        <TouchableOpacity> 
                              <View>      
                                 <View style={{backgroundColor:'white', marginTop:moderateScale(-10),  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(45), height:scale(45), borderRadius:50, borderColor:'black'}}>
                                     <Image source={item.image} style={{width:scale(50), height:scale(50), borderRadius:50}}/>
                                 </View>
                    
                       
                                   
                                 </View> 
                         </TouchableOpacity> 
                    
                    

                  
                                 <View>
                                 <Text style={{color:'black', fontSize:scale(14), fontWeight:900}}>{item.name}</Text>
                                 <Text style={{color:'black', fontSize:scale(8), fontWeight:400}}>{item.location}</Text>
                                 </View>
                    

                                  </View>


                                           <TouchableOpacity activeOpacity={0.7} >
                                                 <Text><Icon name="dots-vertical" color="black" size={scale(23)}/></Text>
                                        
                                             </TouchableOpacity>
                                 




                                  </View>


             


          </View>



























 <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>



 <SafeAreaView style={styles.centeredView}>
        <Modal
          animationType="slide"
        //  transparent={true}
          visible={modalVisible}>
          <View style={styles.centeredView}>

            
   {counselling &&

   <View >

<View style={{ }}>

     <CurrentStepComponent
 
     onNext={handleNext} 
     onPrevious={handlePrevious}
     donationList={donationList}
      handleCheckCategory={handleCheckCategory}
     category={category}
     selectedCategory={selectedCategory}
     showCounselling={showCounselling}
     currencyList={currencyList}
     handleCheckSlot={handleCheckSlot}
     slotList={slotList}
     selectedSlot={selectedSlot}
     CardList = {CardList}
     handleCheckAccept={handleCheckAccept}
     AcceptList={AcceptList}
     accept={accept}
     setModalVisible={setModalVisible}
    setDate={setDate}
     selectedDate={selectedDate}
     OndateChange={OndateChange}
     isEnabled={isEnabled}
     toggleSwitch={toggleSwitch}
     navigation={navigation}
     GoToCalendar={GoToCalendar}

     
    
        /> 


        </View>


        </View>
}

          
             
          
          </View>
          
        </Modal>
      
      </SafeAreaView>























            
           {/* small cards start */}
        
          <View style={{paddingHorizontal:scale(5), marginTop:scale(5)}}>



            <View style={{ marginTop:scale(10), flexDirection:'row', gap:scale(5)}}>

                <TouchableOpacity onPress={CounsellingDrawer} activeOpacity={0.7}>

                       <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#F1F2FF',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                            <Icon name="family-tree" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Counselling</Text>
                    
                </View>

                </TouchableOpacity>

             


                  <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#F2FBF9',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon name="hand-coin" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>My Donations</Text>
                    
                </View>



            </View>












             <View style={{ marginTop:scale(12), flexDirection:'row', gap:scale(5)}}>

                <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FFF1F1',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon4 name="clipboard-question" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>My Request</Text>
                    
                </View>


                  <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FFF9EB',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon2 name="event-note" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Church Events</Text>
                    
                </View>



            </View>














   <View style={{ marginTop:scale(12), flexDirection:'row', gap:scale(5)}}>

                <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#F3FAF3',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                            <Icon name="account-group" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>My Groups</Text>
                    
                </View>


                  <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FAF5FF',    height:scale(70)}}>

                    <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                             <Icon4 name="book" size={scale(12)}/>
                             <Icon name="arrow-top-right" size={scale(12)}/>

                    </View>

                    <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Devotions</Text>
                    
                </View>



            </View>





          </View>




          {/* small cards end */}









           

     {/* watch and worship start */}

             <View style={{marginTop:scale(10), paddingHorizontal:scale(5)}}>

                <Text style={{paddingVertical:scale(10), fontSize:scale(13), fontWeight:600}} >Watch and Worship</Text>

            
                       <FlatList 
                             horizontal
                             showsHorizontalScrollIndicator={false} 
                             data={TrendingData}
                              renderItem={({item})=> <Trending item={item}
                              keyExtractor={(item) => item.id}
                              />}
                              />

                               </View>

  {/* watch and worship end */}





      {/* Upcoming Events start */}





      
        <View style={{marginTop:scale(1), paddingHorizontal:scale(5)}}>
             <Text style={{ fontSize:scale(13), fontWeight:800, marginTop:scale(20)}} >Upcoming Events</Text>
                  <View style={{marginTop:scale(-25)}} >
                      <VideoView style={styles.video} player={player}   nativeControls={false} />
              
                        <View style={{position:'absolute', top:scale(45),  left:scale(10)}} >
                       <TouchableOpacity activeOpacity={0.9}     onPress={() => {
                      if (isPlaying) {
                        player.pause();
                      } else {
                        player.play();
                      }
                    }}>
                           <Text >
                          <Icon name={ isPlaying ? "pause-circle" : "play-circle"} size={scale(40)} color="white" />
                           </Text>
          
                       </TouchableOpacity>
                       
          
                </View>
      
              
          
                <View style={{ position:'absolute', zIndex:999, bottom:scale(50) , right:scale(15),  borderRadius:5,       backgroundColor:'black', width:scale(30), justifyContent:'center', alignItems:'center', height:scale(20)}}>
                  <Text style={{color:'white', fontWeight:600, fontSize:scale(9)}}>10:45</Text>
                </View>
              </View>
      
      
              
        <View style={{flexDirection:'row',  marginTop:scale(-15),  justifyContent:'space-between'}}>
      
           <View>
              <Text style={{fontWeight:700,  fontSize:scale(10)}}>Jazz Night at {item.name}</Text>
              <Text style={{fontWeight:300, marginTop:scale(3),  fontSize:scale(9)}}>Inspirational Praise and Worship</Text>

           </View>
         
      
           <TouchableOpacity activeOpacity={0.7}>
               <Text><Icon name="dots-vertical" size={scale(25)}/></Text>
      
           </TouchableOpacity>
        
      
        </View>



                 
        <View style={{flexDirection:'row', marginTop:scale(20),  justifyContent:'space-between'}}>
      
       
        
      
        </View>
      
      
      
        </View>



      {/* Upcoming Events end */}
























            </ScrollView>


      </View>


      <View style={{backgroundColor:'white', height:scale(45)}}>

      </View>


  
    
    

  

      </View>
    



      
    )
}







const styles = StyleSheet.create({










    

   centeredView: {
    flex: 1,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },








     focusedInput: {
        height: scale(40),
        padding: 10,
        width:scale(300),
        borderRadius:12,
        borderWidth: 0.6,
       
      },


   contentContainer: {
    flex: 1,

  },





      btn2:{
        height: scale(50),
        width:scale(280),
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
      width: scale(300),
      height: scale(40),
     // backgroundColor: '#E9ECEF',
      marginTop:scale(10),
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
      fontSize: scale(20),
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
      fontSize: scale(10),
      fontWeight: '500',
      color: '#151E26',
    },


     dropdownItemTxtStyle2: {
      flex: 1,
      fontSize: scale(10),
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


export default MyChurchDetails