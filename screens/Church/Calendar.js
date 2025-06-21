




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




    
    const Step1 = ({onPrevious, CardList, DismissModal,  onNext, setModalVisible, list  }) => (
        
             
    
      <View style={{marginTop:scale(30),}}>
    
    
       <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20),  justifyContent:'space-between'}}>
    
     <TouchableOpacity activeOpacity={0.7} onPress={DismissModal}>
                  <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
                  <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                       <Text style={{fontWeight:700, fontSize:scale(14)}} >Cancel Session</Text>
                         </View>
            </TouchableOpacity>
    
    
                       <TouchableOpacity onPress={()=>setModalVisible(false)}>
                          <Text>
                                 <Icon4 name="x" size={scale(25)} />
                               </Text>
    
                       </TouchableOpacity>
                </View>






                <View style={{marginTop:scale(60)}}>
         <Text style={{paddingHorizontal:scale(30), fontWeight:600, fontSize:scale(11)}}>Choose a reason</Text>
  <View style={{alignItems:'center', marginTop:scale(-10) }}>



             <SelectDropdown
          data={list}
    onSelect={(selectedItem, index) => {
      console.log(selectedItem, index);
    }}
    renderButton={(selectedItem, isOpened) => {
      return (
        <View style={styles.dropdownButtonStyle}>
         
          <Text style={styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem) || 'Choose a reason'}
          </Text>
          <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
        </View>
      );
    }}
    renderItem={(item, index, isSelected) => {
      return (
        <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
          <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
        </View>
      );
    }}
    showsVerticalScrollIndicator={false}
    dropdownStyle={styles.dropdownMenuStyle}
  />
        </View>

          </View>





              
                          <View style={{marginTop:scale(30), justifyContent:'center' }}>
            
                            <Text style={{paddingVertical:scale(10), paddingHorizontal:scale(30), fontWeight:600, fontSize:scale(10)}}>Comment</Text>
                                 
            
                                 <View style={{alignItems:'center'}}>
            
                                
                               <SafeAreaView  style={{borderBottomColor: '#000',  width:scale(300), borderRadius:15, height:scale(130), borderWidth: 0.4,}}>
                          
                          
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
         




    
    
    
          
    
              
    
    
    
    
    
              
  
    
                     <View style={{justifyContent:'center', marginTop:scale(40), alignItems:'center'}}>
    
                      <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                              <View style={styles.btn2} >
                                           
                                                  <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Cancel Session</Text>
                                                </View>
                                                </TouchableOpacity>
    
                              </View>
    
    
    
    
    
    
    
    
    
                     
    
    
    
    
                 
    
    
    
     
           </View>
                );











                    const Step2 = ({onPrevious, CardList, DismissModal,  onNext, setModalVisible, list  }) => (
        
             
    
               <View style={{marginTop:scale(30),}}>
    
    
       <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20),  justifyContent:'space-between'}}>
    
     <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
                  <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
                  <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                       <Text style={{fontWeight:700, fontSize:scale(14)}} >Cancel Session</Text>
                         </View>
            </TouchableOpacity>
    
    
                       <TouchableOpacity onPress={DismissModal}>
                          <Text>
                                 <Icon4 name="x" size={scale(25)} />
                               </Text>
    
                       </TouchableOpacity>
                    </View>






                    <View style={{marginTop:scale(100), alignItems:'center'}}>
                      <Text style={{color:'gray'}}>Your session with <Text style={{color:'black', fontWeight:600}}> Pastor Smith </Text> on 17 May, </Text>
                      <Text style={{color:'gray', marginTop:scale(5)}}>12:00- 1:00 will be been cancelled once you </Text>
                      <Text style={{color:'gray', marginTop:scale(5)}}>click confirm </Text>


                    </View>






             




    
      
    
                     <View style={{justifyContent:'center', marginTop:scale(100), alignItems:'center'}}>
    
                      <TouchableOpacity activeOpacity={0.7}  onPress={DismissModal}>
                                              <View style={styles.btn2} >
                                           
                                                  <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Confirm Cancellation</Text>
                                                </View>
                                                </TouchableOpacity>
    
                              </View>
    
    
    
    
    
    
    
    
    
                     
    
    
    
    
                 
    
    
    
     
           </View>
                );











 const steps = [Step1, Step2  ];





const Calendar = ()=>{


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const data = ['All', 'Counselling', 'LiveStream', 'Podcast', 'Other', 'Watch']

    const [selectedOption, setSelectedOption] = useState('Counselling')

    const [showCard, setShowCard] = useState(false)

    const [cancel, showCancel] = useState(false)

    const items = [1,2,3,4,5]

        const list =['Other', 'Other', 'Other', 'Other', 'Other',]

     const [currentStep, setCurrentStep] = useState(0);
     const CurrentStepComponent = steps[currentStep];
      const [modalVisible, setModalVisible] = useState(false);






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



    const GoToSession = ()=>{
        setShowCard(!showCard)
        navigation.navigate('Session')
           showCancel(false)
    }



    
    const GoToChurchDetails = ()=>{
        setShowCard(!showCard)
        navigation.navigate('ChurchDetails')
           showCancel(false)
    }






     const DismissModal = ()=>{
      setModalVisible(false)
         showCancel(false)
     }

    const CancelSession =()=>{
      setModalVisible(true)
      setShowCard(false)
      showCancel(true)

    }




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






 



    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>

          
          <View style={{   width:'100%', backgroundColor:'whitesmoke', height: scale(250)}}>


                 <View style={{marginTop:scale(50), justifyContent:'space-between',  flexDirection:'row', alignItems:'center', paddingHorizontal:scale(20)}}>

                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('MyChurch')}>
                          <View >
                          <Icon2 name="arrow-back-ios" color="black" size={scale(20)}/>
                                 </View>
                    </TouchableOpacity>
                    <Text style={{fontWeight:700, fontSize:scale(15)}}>Calendar</Text>



                      <View style={{flexDirection:'row', gap:scale(10), alignItems:'center'}} >

                              <TouchableOpacity activeOpacity={0.7} >
                                 <Icon name="calendar" color="black" size={scale(15)}/>
                        </TouchableOpacity>
                     
                      


                           <TouchableOpacity activeOpacity={0.7} >
                          <Text><Icon name="dots-vertical" color="black" size={scale(15)}/></Text>                      
                            </TouchableOpacity>
                                 </View>


                    
                </View>



                       <View style={{  alignItems:'center', marginTop:scale(20),  paddingHorizontal:scale(10),   }}>





    <ScrollView horizontal={true}  showsHorizontalScrollIndicator={false} >
   <View style={{marginTop:scale(20), paddingHorizontal:scale(10)}}>


   

        <View style={{ flexDirection:'row',  justifyContent:'space-between', gap:scale(15),    alignSelf:'center', alignItems:'center'}}>
        {data.map((option) => (
          <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheck(option)} key={option}>
  
              <View key={option}
              
              style={{
                height:scale(30),
                width:scale(85),
                backgroundColor: selectedOption===option ? '#2B04DB' :  '#EEEEF0',
                marginTop:scale(15),
                borderWidth:0.7,
                borderColor: selectedOption ===option ? '#2B04DB' : '#747583',
                borderRadius:50,
                justifyContent:'center',
               // paddingLeft:scale(20),
                textAlign:'center',
                alignItems:'center',
                flexDirection:'row',
               
               // marginRight:scale(10)
               
              }}
              
              onPress={() => handleCheck(option)} >
                    <CheckBox 
                      key={option}
                      label={option}
                      isChecked={selectedOption === option}
                      onCheck={()=>handleCheck(option)}
                      />   
                </View>

                </TouchableOpacity>
                
                
                 ))}


                                

</View>
 





 



               





</View>
</ScrollView>



            <View style={{paddingHorizontal:scale(10), marginTop:scale(30)}}>

                <TextInput

                style={{borderWidth:0.3, width:scale(310), height:scale(40), borderRadius:10, borderColor:'gray', paddingHorizontal:scale(35)}}
                placeholder='Search...'
                
                
                />

                
                <Icon2 name="search" size={scale(13)} style={{position:'absolute', color:'gray', top:scale(14), left:scale(20)}}/>
                <Icon6 name="sliders-h" size={scale(13)} style={{position:'absolute',  top:scale(15), right:scale(20)}}/>

            </View>

















                                  </View>


             


          </View>



























          <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>







 <SafeAreaView style={styles.centeredView}>
        <Modal
          animationType="slide"
        //  transparent={true}
          visible={modalVisible}>
          <View style={styles.centeredView}>

            
{cancel &&

   <View >

<View style={{ }}>
     <CurrentStepComponent
     onNext={handleNext} 
     onPrevious={handlePrevious}
     setModalVisible={setModalVisible}
     list = {list}
     DismissModal={DismissModal}
  
     
    
        /> 


        </View>


        </View>
}

          
             
          
          </View>
          
        </Modal>
      
      </SafeAreaView>
















           {showCard &&
                   
                        <View style={{ alignItems:'center', justifyContent:'center', paddingVertical:scale(5), paddingHorizontal:scale(13),backgroundColor:'whitesmoke', position:'absolute', zIndex:1, right:scale(35), top:scale(50), width:scale(130), height:scale(140), elevation:10, borderWidth:0.2}}>
                         
                         <TouchableOpacity activeOpacity={0.6}  onPress={GoToChurchDetails}>
                             <Text style={{fontWeight:500, paddingHorizontal:scale(10), fontSize:scale(10)}}>View Details</Text>
                         </TouchableOpacity>
         
         
         
                         <TouchableOpacity activeOpacity={0.6} >
                             <Text style={{fontWeight:500, marginTop:scale(15), paddingHorizontal:scale(10), fontSize:scale(10)}}>Reschedule</Text>
                         </TouchableOpacity>
         
         
         
                             <TouchableOpacity activeOpacity={0.6} onPress={GoToSession} >
                             <Text style={{fontWeight:500, marginTop:scale(15), paddingHorizontal:scale(10), fontSize:scale(10)}}>Join Session</Text>
                         </TouchableOpacity>
         
         
         
         
                             <TouchableOpacity activeOpacity={0.6} onPress={CancelSession} >
                             <Text style={{fontWeight:500, marginTop:scale(15), paddingHorizontal:scale(10), fontSize:scale(10)}}>Cancel Session</Text>
                         </TouchableOpacity>
         
         
         
         
         
                
         
         
                         </View>}












{items && items.map((item)=>(


            
            <View style={{marginTop:scale(10), }} key={item}>



        <TouchableOpacity activeOpacity={0.9}>

                <View style={{borderWidth:0.6,  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>


                     <TouchableOpacity >
                          <View style={{flexDirection:'row', gap:15,  alignItems:'center',}} >
                         <Image source={require('../../images/smith.png')} style={{width:scale(40), borderRadius:50, height:scale(40)}}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Counselling with Pastor Smith</Text>
                            <Text style={{fontWeight:300, marginTop:scale(3), fontSize:scale(9)}}>11:00- 12:00pm · 17 May 2025</Text>
                          </View>

                    </View>

                     </TouchableOpacity>
                  


                          <TouchableOpacity activeOpacity={0.7}  onPress={()=>setShowCard(!showCard)}>
                          <Text><Icon name="dots-vertical" color="black" size={scale(15)}/></Text>                      
                            </TouchableOpacity>
                  


                </View>
         </TouchableOpacity>


            </View>
           

))}

























            </ScrollView>


      </View>


      <View style={{backgroundColor:'white', height:scale(40)}}>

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
        height: scale(50),
        width:scale(270),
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
      marginTop:scale(20),
      borderRadius: 12,
      flexDirection: 'row',
      borderWidth:0.3,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 12,
    },



     dropdownButtonStyle2: {
      width: scale(10),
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
      fontSize: scale(10),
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


export default Calendar