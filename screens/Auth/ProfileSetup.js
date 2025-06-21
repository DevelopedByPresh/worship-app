

import { StatusBar } from 'expo-status-bar';

import {View, Alert, Pressable, TextInput, ScrollView,   Modal,  Button,  TouchableOpacity, StyleSheet, Text,  Dimensions, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import React, {useState, useEffect, useMemo, useCallback, useRef} from 'react'


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'
import CheckBox from 'react-native-check-box'



import Icon from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import Icon4 from 'react-native-vector-icons/FontAwesome'


import LottieView from 'lottie-react-native';

import finger from "../../images/finger.json"

import Biometrics from 'react-native-biometrics';

import ReactNativeBiometrics from 'react-native-biometrics';

import * as LocalAuthentication from 'expo-local-authentication'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";




const AgeCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
     <Text style={styles.label}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);



const JourneyCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
     <Text style={styles.label}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);




const ExperienceCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
     <Text style={styles.label}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);



const ChurchStyleCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
     <Text style={styles.label}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);




const DenominationCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
     <Text style={{fontSize:scale(8), fontWeight:900, color:isChecked ? 'white' :'black' }}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);



const OftenCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
     <Text style={styles.label}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);




const LanguageCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
     <Text style={{fontSize:scale(9), fontWeight:900, color:isChecked ? 'white' :'black' }}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);



const CommunityCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
     <Text style={{fontSize:scale(8), fontWeight:900, color:isChecked ? 'white' :'black' }}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);





const ReminderCheckbox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>

     <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
     <Text style={styles.label}>{label}</Text>
    </View>
  
  </TouchableOpacity>
);

















const Step1 = ({ onNext,  options, navigation, selectedOption, handleCheck, screenWidth }) => (
    
         

    <View style={{flex:1, marginTop:scale(60),  width:screenWidth -40,  }}>

      <Text onPress={()=>navigation.navigate('SignUp')} style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)}  onPress={()=>navigation.navigate('VerifyEmail')}/>
      </Text>
  

    <View style={{ paddingHorizontal:scale(20), marginTop:scale(15), width:screenWidth -40, }}>
    <Text style={{fontSize:scale(12), fontWeight:800}}>Tell us a little About you.</Text>
    <Text style={{fontSize:scale(12), fontWeight:800}}>What is your Age range?</Text>
    <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>We need this for better Personalization for Worsship </Text>
    <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-5)}}>content and Recommendation.</Text>
    </View>

<View style={{justifyContent:'center', marginTop:scale(10),   gap:scale(15), paddingHorizontal:scale(20), width:screenWidth -40,}}>

    {options.map((option) => (
    <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheck(option)}  key={option}  >
                <View key={option}
                
                style={{
                  height: scale(50),
                  width:scale(270),
                  backgroundColor: 'transparent',
                
                
                  borderWidth:0.7,
                  borderColor: selectedOption ===option ? '#2B04DB' : 'gray',
                  borderRadius:10,
                  justifyContent:'center',
                  paddingLeft:scale(20),
                  textAlign:'center',
                }}
                
                onPress={() => handleCheck(option)} >
                      <AgeCheckbox 
                        key={option}
                        label={option}
                        isChecked={selectedOption === option}
                        onCheck={()=>handleCheck(option)}
                        />   
                  </View>
                  

                  </TouchableOpacity>
                  
                   ))}

</View>



                   <View style={{marginTop:scale(20),  flexDirection:'row', gap:scale(35), justifyContent:'center', alignItems:'center'}}>
                        
                   
                                     <TouchableOpacity activeOpacity={0.7} >
                                   <View style={styles.btn4}>
                                       <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip </Text>
                                     </View>
                                     </TouchableOpacity>

                                      <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                   <View style={styles.btn2}  onPress={onNext}>
                                
                                       <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Next </Text>
                                     </View>
                                     </TouchableOpacity>
                   
                   
                   
                                    
                   </View>

               



   
         </View>
              );








              
const Step2 = ({onPrevious, onNext,  Journeyoptions, selectedJourney, handleCheckJourney, screenWidth }) => (
    
         

  <View style={{flex:1, marginTop:scale(60),   width:screenWidth -40, }}>

    <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>

   
  

                         <View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>

                         <TouchableOpacity activeOpacity={0.7}  >
                                 <View style={styles.btn3}>
                                     <Text style={{fontSize:scale(13), alignItems:'center', fontWeight:'bold', color:'#2B04DB' }}>1 of 8 </Text>
                                   </View>
                                   </TouchableOpacity>

                         </View>

                        


  <View style={{  paddingHorizontal:scale(20), marginTop:scale(10)}}>
  <Text style={{fontSize:scale(12), fontWeight:800}}>What Best Describes Your</Text>
  <Text style={{fontSize:scale(12), fontWeight:800}}>Faith Journey?</Text>
  <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Please Select one, we will use this to Personalize </Text>
  <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-7)}}>your Feed.</Text>
  </View>


  <View style={{justifyContent:'center', paddingHorizontal:scale(20), width:screenWidth -40,}}>

  {Journeyoptions.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckJourney(option)} key={option}  >
              <View key={option}
              
              style={{
                height: scale(50),
                width:scale(270),
                backgroundColor: 'transparent',
                marginTop:30,
                borderWidth:0.7,
                borderColor: selectedJourney ===option ? '#2B04DB' : 'gray',
                borderRadius:10,
                justifyContent:'center',
                paddingLeft:scale(20),
                textAlign:'center',
              }}
              
              onPress={() => handleCheckJourney(option)} >
                    <JourneyCheckbox 
                      key={option}
                      label={option}
                      isChecked={selectedJourney === option}
                      onCheck={()=>handleCheckJourney(option)}
                      />   
                </View>
                

                </TouchableOpacity>
                
                 ))}

                 </View>



                 <View style={{ marginTop:scale(40),  flexDirection:'row', gap: scale(35), justifyContent:'center', alignItems:'center'}}>
                       <TouchableOpacity activeOpacity={0.7}  >
                                 <View style={styles.btn4}>
                              
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip</Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                                   <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
                                 <View style={styles.btn2} onPress={onNext}>
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  >Next </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                 
                                  
                 </View>

             



 
       </View>
            );
  
    
    
    
             




            
const Step3 = ({onPrevious, onNext,  ExperienceOptions, selectedExperience, handleCheckExperience, screenWidth }) => (
    
         

  <View style={{flex:1, marginTop:scale(80),   width:screenWidth -40, }}>

    <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>


<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>
                          <TouchableOpacity activeOpacity={0.7}  >
                                 <View style={styles.btn3}>
                              
                                     <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 2 of 8 </Text>
                                   </View>
                                   </TouchableOpacity>
                                   </View>


  <View style={{ paddingHorizontal:scale(20),  marginTop:scale(10)}}>
  <Text style={{fontSize:scale(12), fontWeight:800}}>What is your Prefered Worship</Text>
  <Text style={{fontSize:scale(12), fontWeight:800}}>Experience?</Text>
  <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Please Select one, we will use this to Personalize </Text>
  <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-7)}}>your Feed.</Text>
  </View>


  <View style={{justifyContent:'center', paddingHorizontal:scale(20), width:screenWidth -40,}}>
  {ExperienceOptions.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckExperience(option)} key={option}  >
              <View key={option}
              
              style={{
                height: scale(50),
                width:scale(270),
                backgroundColor: 'transparent',
                marginTop:30,
                borderWidth:0.7,
                borderColor: selectedExperience ===option ? '#2B04DB' : 'gray',
                borderRadius:10,
                justifyContent:'center',
                paddingLeft:scale(20),
                textAlign:'center',
              }}
              
              onPress={() => handleCheckExperience(option)} >
                    <ExperienceCheckbox 
                      key={option}
                      label={option}
                      isChecked={selectedExperience === option}
                      onCheck={()=>handleCheckExperience(option)}
                      />   
                </View>
                

                </TouchableOpacity>
                
                 ))}
                 </View>



                 <View style={{ marginTop:scale(40),  flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                       <TouchableOpacity activeOpacity={0.7} >
                                 <View style={styles.btn4} >
                              
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                                   <TouchableOpacity activeOpacity={0.7} onPress={onNext} >
                                 <View style={styles.btn2} onPress={onNext}>
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }} onPress={onNext} >Next </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                 
                                  
                 </View>

             



 
       </View>
            );






            
const Step4 = ({onPrevious, onNext,  ChurchStyleOptions, selectedChurchStyle, handleCheckChurchStyle, screenWidth }) => (
    
         

  <View style={{flex:1, marginTop:scale(80), width:screenWidth -40, }}>

     <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>

<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>
                          <TouchableOpacity activeOpacity={0.7}  >
                                 <View style={styles.btn3}>
                              
                                     <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 3 of 8 </Text>
                                   </View>
                                   </TouchableOpacity>
                                   </View>


  <View style={{ paddingHorizontal:scale(20),  marginTop:scale(10)}}>
  <Text style={{fontSize:scale(12), fontWeight:800}}>What is your Prefered Church</Text>
  <Text style={{fontSize:scale(12), fontWeight:800}}>Style?</Text>
  <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:scale(10)}}>Please Select one, we will use this to Personalize </Text>
  <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-7)}}>your Feed.</Text>
  </View>



  <View style={{justifyContent:'center',  marginTop:scale(10), gap:scale(15), paddingHorizontal:scale(20), width:screenWidth -40,}}>
  {ChurchStyleOptions.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckChurchStyle(option)} key={option}  >
              <View key={option}
              
              style={{
                height: scale(50),
                width:scale(270),
                backgroundColor: 'transparent',
               
                borderWidth:0.7,
                borderColor: selectedChurchStyle ===option ? '#2B04DB' : 'gray',
                borderRadius:10,
                justifyContent:'center',
                paddingLeft:scale(20),
                textAlign:'center',
              }}
              
              onPress={() => handleCheckChurchStyle(option)} >
                    <ChurchStyleCheckbox 
                      key={option}
                      label={option}
                      isChecked={selectedChurchStyle === option}
                      onCheck={()=>handleCheckChurchStyle(option)}
                      />   
                </View>
                

                </TouchableOpacity>
                
                 ))}
                 </View>



                 <View style={{ marginTop:scale(30),  flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                       <TouchableOpacity activeOpacity={0.7} >
                                 <View style={styles.btn4}  >
                              
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }} >Skip </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                                   <TouchableOpacity activeOpacity={0.7}  onPress={onNext} >
                                 <View style={styles.btn2}  onPress={onNext}>
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  onPress={onNext}>Next </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                 
                                  
                 </View>

             



 
       </View>
            );










            
const Step5 = ({onPrevious, onNext,  DenominationOptions, selectedDenomination, handleCheckDenomination, screenWidth }) => (
    
         

  <View style={{flex:1, marginTop:scale(70),  width:screenWidth -40, }}>


      <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>


<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>
                          <TouchableOpacity activeOpacity={0.7}  >
                                 <View style={styles.btn3}>
                              
                                     <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 4 of 8 </Text>
                                   </View>
                                   </TouchableOpacity>
                                   </View>


  <View style={{  paddingHorizontal:scale(20), marginTop:scale(5)}}>
  <Text style={{fontSize:scale(12), fontWeight:800}}>What Denomination Do you</Text>
  <Text style={{fontSize:scale(12), fontWeight:800}}>Prefer?</Text>
  <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Please Select one, we will use this to Personalize </Text>
  <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-5)}}>your Feed.</Text>
  </View>


  
  <View style={{marginTop:scale(20),alignItems:'center', justifyContent:'center'}}>
  
  <TextInput
       placeholder= "Search.."
       type="text"
       style={styles.input}
      // editable={false}
     
      />
   
      <Icon  name= 'search' style={{position:'absolute', left:scale(10), top:scale(18)}} size={scale(12)}  />
      <Icon  name= 'cancel' style={{position:'absolute', right:scale(10), top:scale(17)}} size={scale(15)}  />
     
  </View>









  <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:scale(20), gap:scale(15), flexWrap:'wrap', width:screenWidth-40, alignSelf:'center', alignItems:'center'}}>
  {DenominationOptions.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckDenomination(option)} key={option}  >
  
 
    
              <View key={option}
              
              style={{
                height:scale(35),
                width:scale(90),
                backgroundColor: selectedDenomination===option ? '#2B04DB' :  'transparent',
            
                borderWidth:0.7,
                borderColor: selectedDenomination ===option ? '#2B04DB' : 'gray',
                borderRadius:50,
                justifyContent:'center',
               // paddingLeft:scale(20),
                textAlign:'center',
                alignItems:'center',
                flexDirection:'row'
              }}
              
              onPress={() => handleCheckDenomination(option)} >
                    <DenominationCheckbox 
                      key={option}
                      label={option}
                      isChecked={selectedDenomination === option}
                      onCheck={()=>handleCheckDenomination(option)}
                      />   
                </View>


              
                

                </TouchableOpacity>
                
                
                 ))}

</View>
                 



                 <View style={{ marginTop:scale(30), flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                       <TouchableOpacity activeOpacity={0.6} >
                                 <View style={styles.btn4}>
                              
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip</Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                                   <TouchableOpacity activeOpacity={0.6} onPress={onNext}>
                                 <View style={styles.btn2} onPress={onNext}>
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  onPress={onNext}>Next </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                 
                                  
                 </View>

             



 
       </View>
            );


         




            
const Step6 = ({onPrevious, onNext,  OftenOptions, selectedOften, handleCheckOften, screenWidth }) => (
    
         

  <View style={{flex:1, marginTop:scale(80),  width:screenWidth -40, }}>

       <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>

<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>

                          <TouchableOpacity activeOpacity={0.7}  >
                                 <View style={styles.btn3}>
                              
                                     <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 5 of 8 </Text>
                                   </View>
                                   </TouchableOpacity>
                                   </View>


  <View style={{  paddingHorizontal:scale(20), marginTop:scale(10)}}>
  <Text style={{fontSize:scale(12), fontWeight:800}}>How Often Do you Attend or Watch</Text>
  <Text style={{fontSize:scale(12), fontWeight:800}}>Church Services?</Text>
  <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Please Select one, we will use this to Personalize </Text>
  <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-5)}}>your Feed.</Text>
  </View>

  <View style={{justifyContent:'center', marginTop:scale(20), gap:scale(15), paddingHorizontal:scale(20), width:screenWidth -40,}}>
  {OftenOptions.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckOften(option)} key={option}  >
              <View key={option}
              
              style={{
                height: scale(50),
                width:scale(270),
                backgroundColor: 'transparent',
             
                borderWidth:0.7,
                borderColor: selectedOften ===option ? '#2B04DB' : 'gray',
                borderRadius:10,
                justifyContent:'center',
                paddingLeft:scale(20),
                textAlign:'center',
              }}
              
              onPress={() => handleCheckOften(option)} >
                    <OftenCheckbox 
                      key={option}
                      label={option}
                      isChecked={selectedOften === option}
                      onCheck={()=>handleCheckOften(option)}
                      />   
                </View>
                

                </TouchableOpacity>
                
                 ))}
                 </View>



                 <View style={{ marginTop:scale(50),  flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                       <TouchableOpacity >
                                 <View style={styles.btn4}>
                              
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip</Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                                   <TouchableOpacity activeOpacity={0.7} onPress={onNext} >
                                 <View style={styles.btn2} onPress={onNext}>
                                     <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  onPress={onNext}>Next </Text>
                                   </View>
                                   </TouchableOpacity>
                 
                 
                 
                                  
                 </View>

             



 
       </View>
            );




            const Step7 = ({onPrevious, onNext,  LanguageOptions, selectedLanguage, handleCheckLanguage, screenWidth }) => (
    
         

              <View style={{flex:1, marginTop:scale(70),  width:screenWidth -40, }}>


                
       <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>


<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>
            
                                      <TouchableOpacity activeOpacity={0.7}  >
                                             <View style={styles.btn3}>
                                          
                                                 <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 6 of 8 </Text>
                                               </View>
                                               </TouchableOpacity>
                                               </View>
            
            
              <View style={{  paddingHorizontal:scale(20), marginTop:scale(10)}}>
              <Text style={{fontSize:scale(12), fontWeight:800}}>What Language Do you</Text>
              <Text style={{fontSize:scale(12), fontWeight:800}}>Prefer?</Text>
              <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Please Select one, we will use this to Personalize </Text>
              <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-5)}}>your Feed.</Text>
              </View>
            
            
              
              <View style={{marginTop:scale(20), alignItems:'center'}}>
              
              <TextInput
                   placeholder= "Search.."
                   type="text"
                   style={styles.input}
                  // editable={false}
                 
                  />
               
               <Icon  name= 'search' style={{position:'absolute', left:scale(10), top:scale(18)}} size={scale(12)}  />
               <Icon  name= 'cancel' style={{position:'absolute', right:scale(10), top:scale(17)}} size={scale(15)}  />
              </View>
            
            
            
            
            
            
            
            
            
              <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:scale(15), gap:scale(15), flexWrap:'wrap', width:screenWidth-40, alignSelf:'center', alignItems:'center'}}>
              {LanguageOptions.map((option) => (
              <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckLanguage(option)} key={option}  >
              
             
                
                          <View key={option}
                          
                          style={{
                            height:scale(30),
                            width:scale(90),
                            backgroundColor: selectedLanguage===option ? '#2B04DB' :  'transparent',
                          
                            borderWidth:0.7,
                            borderColor: selectedLanguage ===option ? '#2B04DB' : 'gray',
                            borderRadius:50,
                            justifyContent:'center',
                           // paddingLeft:scale(20),
                            textAlign:'center',
                            alignItems:'center',
                            flexDirection:'row'
                          }}
                          
                          onPress={() => handleCheckLanguage(option)} >
                                <LanguageCheckbox 
                                  key={option}
                                  label={option}
                                  isChecked={selectedLanguage === option}
                                  onCheck={()=>handleCheckLanguage(option)}
                                  />   
                            </View>
            
            
                          
                            
            
                            </TouchableOpacity>
                            
                            
                             ))}
            
            </View>
                             
            
            
            
                             <View style={{ marginTop:scale(30), flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                                   <TouchableOpacity activeOpacity={0.7}  >
                                             <View style={styles.btn4} >
                                          
                                                 <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip </Text>
                                               </View>
                                               </TouchableOpacity>
                             
                             
                                               <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
                                             <View style={styles.btn2} onPress={onNext}>
                                                 <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  onPress={onNext}>Next </Text>
                                               </View>
                                               </TouchableOpacity>
                             
                             
                             
                                              
                             </View>
            
                         
            
            
            
             
                   </View>
                        );
            







                        const Step8 = ({onPrevious, onNext,  CommunityOptions, selectedCommunity, handleCheckCommunity, screenWidth }) => (
    
         

                          <View style={{flex:1, marginTop:scale(70),  width:screenWidth -40, }}>


                            
                
       <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>

<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>
                        
                                                  <TouchableOpacity activeOpacity={0.7}  >
                                                         <View style={styles.btn3}>
                                                      
                                                             <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 7 of 8 </Text>
                                                           </View>
                                                           </TouchableOpacity>
                                                           </View>
                        
                        
                          <View style={{   paddingHorizontal:scale(20), marginTop:scale(10)}}>
                          <Text style={{fontSize:scale(12), fontWeight:800}}>Would You Like to Join a Community</Text>
                          <Text style={{fontSize:scale(12), fontWeight:800}}>Group?</Text>
                          <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>Please Select one, we will use this to Personalize </Text>
                          <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-7)}}>your Feed.</Text>
                          </View>
                        
                        
                          
                          <View style={{alignItems:'center', marginTop:scale(20)}}>
                          
                          <TextInput
                               placeholder= "Search.."
                               type="text"
                               style={styles.input}
                              // editable={false}
                             
                              />
                           
                           <Icon  name= 'search' style={{position:'absolute', left:scale(10), top:scale(18)}} size={scale(12)}  />
                           <Icon  name= 'cancel' style={{position:'absolute', right:scale(10), top:scale(17)}} size={scale(15)}  />
                             
                          </View>
                        
                        
                        
                        
                        
                        
                        
                        
                        
                          <View style={{ flexDirection:'row', marginTop:scale(20), gap:scale(15), justifyContent:'space-between', flexWrap:'wrap', width:screenWidth-40, alignSelf:'center', alignItems:'center'}}>
                          {CommunityOptions.map((option) => (
                          <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckCommunity(option)} key={option}  >
                          
                         
                            
                                      <View key={option}
                                      
                                      style={{
                                        height:scale(30),
                                        width:scale(95),
                                        backgroundColor: selectedCommunity===option ? '#2B04DB' :  'transparent',
                                     
                                        borderWidth:0.7,
                                        borderColor: selectedCommunity ===option ? '#2B04DB' : 'gray',
                                        borderRadius:50,
                                        justifyContent:'center',
                                       // paddingLeft:scale(20),
                                        textAlign:'center',
                                        alignItems:'center',
                                        flexDirection:'row'
                                      }}
                                      
                                      onPress={() => handleCheckCommunity(option)} >
                                            <CommunityCheckbox 
                                              key={option}
                                              label={option}
                                              isChecked={selectedCommunity === option}
                                              onCheck={()=>handleCheckCommunity(option)}
                                              />   
                                        </View>
                        
                        
                                      
                                        
                        
                                        </TouchableOpacity>
                                        
                                        
                                         ))}
                        
                        </View>
                                         
                        
                        
                        
                                         <View style={{ marginTop:scale(50),  flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                                               <TouchableOpacity activeOpacity={0.7}  >
                                                         <View style={styles.btn4}>
                                                      
                                                             <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip </Text>
                                                           </View>
                                                           </TouchableOpacity>
                                         
                                         
                                                           <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
                                                         <View style={styles.btn2} onPress={onNext}>
                                                             <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  onPress={onNext}>Next </Text>
                                                           </View>
                                                           </TouchableOpacity>
                                         
                                         
                                         
                                                          
                                         </View>
                        
                                     
                        
                        
                        
                         
                               </View>
                                    );




                                  



                                    const Step9 = ({onPrevious, onNext,  ReminderOptions, selectedReminder, handleCheckReminder, screenWidth }) => (
    
         

                                      <View style={{flex:1, marginTop:scale(80), width:screenWidth -40, }}>


                                                   
       <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
        <Text  style={{paddingHorizontal:scale(20),}}>
          <Icon name="arrow-back-ios" size={scale(23)} />
      </Text>

    </TouchableOpacity>


<View style={{display:'flex', justifyContent:'center', alignItems:'flex-end', paddingHorizontal:scale(20) }}>
                                    
                                                              <TouchableOpacity activeOpacity={0.7}  >
                                                                     <View style={styles.btn3}>
                                                                  
                                                                         <Text style={{fontSize:scale(11), fontWeight:'bold', color:'#2B04DB' }}> 8 of 8 </Text>
                                                                       </View>
                                                                       </TouchableOpacity>
                                                                       </View>
                                    
                                    
                                      <View style={{   paddingHorizontal:scale(20) ,  marginTop:scale(10)}}>
                                      <Text style={{fontSize:scale(12), fontWeight:800}}>Would you Like to Receive Daily</Text>
                                      <Text style={{fontSize:scale(12), fontWeight:800}}>faith Reminders?</Text>
                                      <Text style={{fontSize:scale(9), fontWeight:300, paddingVertical:10}}>We will like to send you daily Verses and Inspirations </Text>
                                      <Text style={{fontSize:scale(9), fontWeight:300, marginTop:scale(-5)}}>to help grow your Faith.</Text>
                                      </View>
                                    
                                    <View style={{width:screenWidth -40, paddingHorizontal:scale(20)}}>

                                    {ReminderOptions.map((option) => (
                                      <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckReminder(option)} key={option}  >
                                                  <View key={option}
                                                  
                                                  style={{
                                                    height: scale(50),
                                                    width:scale(270),
                                                    backgroundColor: 'transparent',
                                                    marginTop:30,
                                                    borderWidth:0.7,
                                                    borderColor: selectedReminder ===option ? '#2B04DB' : 'gray',
                                                    borderRadius:10,
                                                    justifyContent:'center',
                                                    paddingLeft:scale(20),
                                                    textAlign:'center',
                                                  }}
                                                  
                                                  onPress={() => handleCheckReminder(option)} >
                                                        <ReminderCheckbox 
                                                          key={option}
                                                          label={option}
                                                          isChecked={selectedReminder === option}
                                                          onCheck={()=>handleCheckReminder(option)}
                                                          />   
                                                    </View>
                                                    
                                    
                                                    </TouchableOpacity>
                                                    
                                                     ))}

                                    </View>
                                    
                                    
                                    
                                    
                                    
                                                     <View style={{ marginTop:scale(50),  flexDirection:'row', gap:35, justifyContent:'center', alignItems:'center'}}>
                                                           <TouchableOpacity activeOpacity={0.7}  >
                                                                     <View style={styles.btn4} >
                                                                  
                                                                         <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Skip </Text>
                                                                       </View>
                                                                       </TouchableOpacity>
                                                     
                                                     
                                                                       <TouchableOpacity activeOpacity={0.7} onPress={onNext} >
                                                                     <View style={styles.btn2} onPress={onNext}>
                                                                         <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}  onPress={onNext}>Next</Text>
                                                                       </View>
                                                                       </TouchableOpacity>
                                                     
                                                     
                                                     
                                                                      
                                                     </View>
                                    
                                                 
                                    
                                    
                                    
                                     
                                           </View>
                                                );








 
                                    const Step10 = ({onPrevious, onNext, animation, authenticate,  screenWidth  }) => (
    
         

                                      <View style={{flex:1, marginTop:scale(80),  width:screenWidth -40, }}>


                                           <TouchableOpacity onPress={onPrevious} activeOpacity={0.6}>
                                              <Text  style={{paddingHorizontal:scale(20),}}>
                                                   <Icon name="arrow-back-ios" size={scale(23)} />
                                                          </Text>

                                                     </TouchableOpacity>
                                    
                                                             
                                    
                                    
                                      <View style={{ paddingHorizontal:scale(20),  marginTop:scale(30)}}>
                                      <Text style={{fontSize:scale(12), fontWeight:800}}>Make A Pledge to Your Faith</Text>
                                      <Text style={{fontSize:scale(12), fontWeight:800}}>Journey?</Text>
                                      <Text style={{fontSize:scale(9), fontWeight:400, marginTop:scale(12), marginTop:scale(10) }}>I, Blessing Pledge to grow in My Faith, Stay Committed to </Text>
                                      <Text style={{fontSize:scale(9), fontWeight:400, paddingVertical:scale(1) }}>My worship Community, and use <Text style={{color:'#2B04DB', fontWeight:700, fontSize:scale(11)}}>Worsship</Text> to seek</Text>
                                      <Text style={{fontSize:scale(9), fontWeight:400, paddingVertical:scale(1) }}>Share, and Strenghten my Relationship with God.</Text>
                                      </View>

                                       <TouchableOpacity onPress={authenticate}>

                                
                                      <View style={{marginTop:scale(40), alignItems:'center',  borderRadius:50}} >

                                      <LottieView
                                    //  onPress={authenticateUser}
                                       ref={animation}
                                       source={finger} 
                                       autoPlay
                                       loop={true}
                                       style={styles.animation}
                                        colorFilters={[
                                              {
                                                keypath: 'button',
                                                 color: '#2B04DB',
                                                                  },
                                             {
                                               keypath: 'Sending Loader',
                                               color: '#2B04DB',
                                                       },
                                               ]}
                                       
                                         />

                                         <View style={{ width:scale(70), zIndex:999,  alignItems:'center', justifyContent:'center', height:scale(70), position:'absolute',  backgroundColor:'#2B04DB',  borderRadius:50,  top:scale(40), left:'auto'}}>
                                          <Image  source={require('../../images/Frame.png')} style={{width:scale(30),  height:scale(30),}}/>


                                         </View>

                
              

                                      </View>
                                      </TouchableOpacity>

                                      <Text style={{fontSize:scale(11), alignItems:'center', textAlign:'center', fontWeight:350, marginTop:scale(13)}}> Kindly touch fingerprint to Pledge</Text>

                                    

                                     
                                    
                                  
                                    
                                    
                                    
                                                     <View style={{ marginTop:scale(110),   gap:35, justifyContent:'center', alignItems:'center'}}>
                                                           <TouchableOpacity activeOpacity={0.7}  >
                                                                     <View style={styles.btn} >
                                                                  
                                                                         <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }} >Let's Worrship </Text>
                                                                       </View>
                                                                       </TouchableOpacity>
                                                     
                                                     
                                                                  
                                                     
                                                     
                                                     
                                                                      
                                                     </View>
                                    
                                                 
                                    
                                    
                                    
                                     
                                           </View>
                                                );
                                               









  




              const steps = [Step1, Step2, Step3, Step4,Step5, Step6, Step7, Step8, Step9, Step10 ];
              

const ProfileSetUp = ()=>{
    
    const navigation = useNavigation()

    const animation = useRef(null);
     const sheetRef = useRef(null);



    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
  

    const [modalVisible, setModalVisible] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const CurrentStepComponent = steps[currentStep];
    const [selectedOption, setSelectedOption] = useState(null);
    const [selectedJourney, setSelectedJourney] = useState(null);
    const [selectedExperience, setSelectedExperience] = useState(null);
    const [selectedChurchStyle, setSelectedChurchStyle] = useState(null);
    const [selectedDenomination, setSelectedDenomination] = useState(null);
    const [selectedOften, setSelectedOften] = useState(null);
    const [selectedLanguage, setSelectedLanguage] = useState(null);
    const [selectedCommunity, setSelectedCommunity] = useState(null);
    const [selectedReminder, setSelectedReminder] = useState(null);
     const [show, setShow] = useState(false)

    const options = ['Under 18', '18 -34', '35 - 44', '45 - 64', '65+'];
    const Journeyoptions = [" I'm new to Faith", " I'm Growing in Faith", " I'm deeply Committed to Faith", ];
    const ExperienceOptions = ["Live Streaming Sermons", "Worship Music and Choir Sessions", "Bible Study and Devotionals", ];
    const ChurchStyleOptions = ["Contemporary Worship", "Traditional Worship", "Spirit Filled / Charismatic Worship", "Bible Based Teaching" ];
    const DenominationOptions = ["Celestial", "Methodist", "Baptist", "Catholic", "Pentecost", "C & S", "The Apostolic", "Lutheran", "Adventism", "Anglican", "CAC", "Presbyterian" ];
    const OftenOptions = ["Weekly", "Daily", "Bi-Weekly" ];
    const LanguageOptions = ["Igbo", "French", "Youruba", 'Hausa', 'English', "Pidgin", 'Russian', 'Swahili', 'Italian', 'Spanish' ];
    const CommunityOptions = ["Bible Study", "Prayer Group", "Worship Group", 'Not Now', "Word Study", 'Testimony Sharing' ];
    const ReminderOptions = ["Yes, send me Daily Verses and Inspiration", "No, I will check the App when i want",  ];








              // variables
              const data = useMemo(
                () =>
                  Array(50)
                    .fill(0)
                    .map((_, index) => `index-${index}`),
                []
              );
              const snapPoints = useMemo(() => ["65%", "65%", "65%"], []);
            
              // callbacks
              const handleSheetChange = useCallback((index) => {
               
              }, []);
            






    const checkAvailability = async () => {
      const isAvailable = await LocalAuthentication.hasHardwareAsync();
      if (!isAvailable) {
        console.error("Biometric authentication is not available on this device.");
        return false;
      }
    
      const supportedMethods = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (!supportedMethods.length) {
         console.error("No supported authentication methods found.");
         return false;
      }
      return true;
    };





    const authenticate = async () => {
      const isAvailable = await checkAvailability();
      if (!isAvailable) return;
    
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Pledge to continue",
        fallbackLabel: "Enter Passcode", // Optional, label for fallback button
        cancelLabel: "Cancel", // Optional, label for cancel button
      });
    
      if (result.success) {
        console.log("Authentication successful");
        setShow(true)
        // Proceed with the app logic
      } else {
        console.log("Authentication failed or cancelled", result.error);
        // Handle authentication failure
      }
    };




















    useEffect(() => {
      animation.current?.play();
  
      return () => {
        animation.current?.reset();
      };
    }, []);





    const handleCheck = (option) => {
      setSelectedOption(option === selectedOption ? null : option);
    };



    

    const handleCheckJourney = (option) => {
      setSelectedJourney(option === selectedJourney ? null : option);
    };


    const handleCheckExperience = (option) => {
      setSelectedExperience(option === selectedExperience ? null : option);
    };



    const handleCheckChurchStyle = (option) => {
      setSelectedChurchStyle(option === selectedChurchStyle ? null : option);
    };


    
    const handleCheckDenomination = (option) => {
      setSelectedDenomination(option === selectedDenomination ? null : option);
    };



      
    const handleCheckOften = (option) => {
      setSelectedOften(option === selectedOften ? null : option);
    };


    const handleCheckLanguage = (option) => {
      setSelectedLanguage(option === selectedLanguage ? null : option);
    };




    const handleCheckCommunity = (option) => {
      setSelectedCommunity(option === selectedCommunity ? null : option);
    };



    
    const handleCheckReminder = (option) => {
      setSelectedReminder(option === selectedReminder ? null : option);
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



      const Move = ()=>{
        setShow(false)
        navigation.navigate('Home')
      }

    
    
  












    

    return(


<View style={{flex:1, width:screenWidth-40, alignItems:'center', alignSelf:'center' }}>
   <StatusBar style="dark"/>

    <CurrentStepComponent
      screenWidth={screenWidth}
      navigation={navigation}
     onNext={handleNext} 
     onPrevious={handlePrevious}
     options={options}
     selectedOption={selectedOption}
     handleCheck={handleCheck}


     handleCheckJourney={handleCheckJourney}
     Journeyoptions={Journeyoptions}
     selectedJourney={selectedJourney}


     selectedExperience={selectedExperience}
     handleCheckExperience={handleCheckExperience}
     ExperienceOptions={ExperienceOptions}


     ChurchStyleOptions={ChurchStyleOptions}
     handleCheckChurchStyle={handleCheckChurchStyle}
     selectedChurchStyle={selectedChurchStyle}


     handleCheckDenomination={handleCheckDenomination}
     DenominationOptions={DenominationOptions}
     selectedDenomination={selectedDenomination}


     handleCheckOften={handleCheckOften}
     OftenOptions={OftenOptions}
     selectedOften={selectedOften}

     handleCheckLanguage={handleCheckLanguage}
     selectedLanguage={selectedLanguage}
     LanguageOptions={LanguageOptions}

     handleCheckCommunity={handleCheckCommunity}
     selectedCommunity={selectedCommunity}
     CommunityOptions={CommunityOptions}


     handleCheckReminder={handleCheckReminder}
     selectedReminder={selectedReminder}
     ReminderOptions={ReminderOptions}

     animation={animation}
   

     authenticate={authenticate}
    
   
     
        
        />





                      {show &&
  
    <BottomSheet
          ref={sheetRef}
          index={0}
          snapPoints={snapPoints}
          enableDynamicSizing={false}
          onChange={handleSheetChange}    
        >
  
  
          <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>
  
            <View style={{alignItems:'center', marginTop:scale(10)}}>
            <Image source={require('../../images/SuccessMsg.png')} style={{width:scale(250), height:scale(220)}}/>
  
  
            <Text style={{fontWeight:600, fontSize:scale(13)}}>Congrats!</Text>
  
            <View style={{alignItems:'center', justifyContent:'center'}}>
  
           
  
            <Text style={{marginTop:scale(10), fontSize:scale(11), fontWeight:300,  alignItems:'center', justifyContent:'center'}}>You have successfully Pledged!</Text>
         </View>
            </View>
  
  
  
  
  
            
           <View style={{marginTop:scale(40), justifyContent:'center', alignItems:'center' }}>
               <TouchableOpacity activeOpacity={0.7} onPress={Move} >
              <View style={styles.btn5}>
                  <Text style={{fontSize:scale(14), fontWeight:'bold', color:'white'}}>Let's Worrship</Text>
                </View>
                </TouchableOpacity>
  
                </View>
  
  
         
  
  
    
  
  
  
  
          </BottomSheetScrollView>
      
  
  
  
        </BottomSheet>
  
  } 
  





<View>










        {/* <Modal
          animationType="slide"
         // transparent={true}
          visible={modalVisible}>
          <View style={styles.centeredView}>
           

              <Image source={require('../../images/SuccessMsg.png')} style={{width:scale(200), height:scale(200)}}/>




              <Text style={{textAlign:'center',marginTop:scale(20), fontWeight:700}}>Congratulations!!</Text>
              <Text style={{textAlign:'center',marginTop:scale(5), fontWeight:500}}>You have Successfully Pledged!</Text>
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={Move}>
                <Text style={styles.textStyle}>Let's Worsship</Text>
              </Pressable>
           
          </View>
        </Modal> */}
        </View>
    
   

</View>

   
 


    
      
    )





}


export default ProfileSetUp


const styles = StyleSheet.create({




          btn5:{
         
  
  
          height: scale(45),
          width:scale(270),
          backgroundColor:'#573EFF',
         // marginTop:30,
          borderWidth:0.3,
          borderColor:'gray',
          borderRadius:50,
          justifyContent:'center',
          alignItems:'center',
          flexDirection:'row'
          
  
      }, 
  



  centeredView: {
  flex:1,

 justifyContent:'center',
 alignItems:'center',
    
  },



  modalView: {
    margin:scale( 40),
    backgroundColor: 'white',
    borderRadius: 20,
    padding: scale(15),
    alignItems: 'center',
    shadowColor: '#000',
    marginTop:scale(220),
    height:scale(185),
   // width:scale(250),
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 50,
    marginTop:scale(200),
   width:scale(290),
   height:scale(50),
   justifyContent:'center',
   alignItems:'center',
    elevation: 10,
  
  },
  buttonOpen: {
    backgroundColor: '#2B04DB',
  },
  buttonClose: {
    backgroundColor: '#2B04DB',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize:scale(14)
  },
  modalText: {
    marginTop: 20,
    textAlign: 'center',
    fontWeight:700
  },






  btn3:{
    height: scale(30),
    width:scale(50),
    backgroundColor: '#F1F2FF',
    marginTop:scale(10),
    borderRadius:50,
    justifyContent:'center',
   
    textAlign:'center',
    alignItems:'center'
  //elevation:5
    

},




       
    btn4:{
        height: scale(30),
        width:scale(120),
        backgroundColor: 'transparent',
        marginTop:30,
        borderWidth:0.3,
        borderColor: '#2B04DB',
        borderRadius:50,
        justifyContent:'center',
       
        textAlign:'center',
        alignItems:'center'
      //elevation:5
        

    },

       
    btn2:{
        height: scale(30),
        width:scale(120),
        backgroundColor: '#2B04DB',
        marginTop:30,
        borderWidth:0.3,
        borderColor: 'gray',
        borderRadius:50,
        justifyContent:'center',
       
        textAlign:'center',
        alignItems:'center'
      //elevation:5
        

    },





    input: {
        height: scale(48),
       // margin:scale(12),
        paddingLeft: 35,
        width:scale(320),
        borderRadius:10,
        borderWidth: 0.2,
        backgroundColor:'#F2F3F5',
        elevation:10,
        borderColor:'gray'
     

      },


    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    },





    btn:{
       


        height: scale(50),
        width:scale(270),
        backgroundColor:'#2B04DB',
       // marginTop:30,
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
        

    }, 









    label: {
      fontSize: scale(9),
      fontWeight:600
      
    },
  

  




    animation: {
      width: scale(150), // Adjust as needed
      height:scale(150), 
      alignItems: 'center',
      justifyContent: 'center',
    //  backgroundColor:'#2B04DB',
     // borderRadius:50,
      zIndex:999
    },








    
})
