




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




    const CategoryCheckBox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
         <Text style={{fontSize:scale(8), fontWeight:900, color:isChecked ? 'white' :'black' }}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );




      const PaymentMethodCheckBox = ({ label, isChecked, onCheck }) => (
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





const Step1 = ({onPrevious, setShow, onNext, showDonate,  setModalVisible,  category, donationList, selectedCategory, handleCheckCategory, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10),  justifyContent:'space-between'}}>

                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Give To Worrship</Text>

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>


<View style={{justifyContent:'center', alignItems:'center'}}>
              <View style={{width:scale(310), elevation:5, backgroundColor:'#2B04DB', borderColor:'gray', borderWidth:0.3,  borderRadius:20, marginTop:scale(70), height:scale(80),}}>

                <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', marginTop:'auto', marginBottom:'auto'  }}>
                     <Icon5 name="dollar" color="white" size={scale(8)} style={{marginBottom:scale(10)}} />
                <Text style={{color:'white', fontSize:scale(30)}}>0</Text>
             
            </View>


            </View>

            </View>




 
<View style={{justifyContent:'center', paddingHorizontal:scale(10), marginTop:scale(40), }}>

   <Text style={{paddingHorizontal:scale(5), fontSize:scale(11)}} >Select Donation</Text>
    
            <SelectDropdown
    data={donationList}
    onSelect={(selectedItem, index) => {
      console.log(selectedItem, index);
    }}
    renderButton={(selectedItem, isOpened) => {
      return (
        <View style={styles.dropdownButtonStyle}>
         
          <Text style={styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem) || 'Select Donation'}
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


       


    <Text style={{fontWeight:500, marginTop:scale(60), paddingHorizontal:scale(15),  fontSize:scale(10)}}>Category</Text>

   <View style={{paddingHorizontal:scale(10),}}>

    

  <View style={{ flexDirection:'row', justifyContent:'space-between', flexWrap:'wrap', gap:scale(15),  alignSelf:'center', alignItems:'center'}}>
  {category.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckCategory(option)} key={option}  >
  
              <View key={option}
              
              style={{
                height:scale(30),
                width:scale(90),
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









            
const Step2 = ({onPrevious, setShow, onNext, currencyList, setModalVisible, showDonate,  category, donationList, selectedCategory, handleCheckCategory, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Give To Worrship</Text>
                     </View>
        </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>


<View style={{justifyContent:'center', alignItems:'center'}}>
              <View style={{width:scale(300), elevation:5, backgroundColor:'#2B04DB', borderColor:'gray', borderWidth:0.3,  borderRadius:20, marginTop:scale(70), height:scale(80),}}>

                <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', marginTop:'auto', marginBottom:'auto'  }}>
                     <Icon5 name="dollar" color="white" size={scale(8)} style={{marginBottom:scale(10)}} />
                <Text style={{color:'white', fontSize:scale(30)}}>0</Text>
             
            </View>


            </View>

            </View>


<View style={{marginTop:scale(80)}}>

<TextInput
   // onFocus={handleFocus1}
    type="text"
    placeholder= 'Amount'
    style={styles.input3}
    //  onChangeText={text => setEmail(text)}
     // value={email}
    />
  
    
<View style={{position:'absolute', right:scale(0), top:scale(-40)}} size={scale(15)}>

            <SelectDropdown
    data={currencyList}
    onSelect={(selectedItem, index) => {
      console.log(selectedItem, index);
    }}
    renderButton={(selectedItem, isOpened) => {
      return (
        <View style={styles.dropdownButtonStyle2}>
         
          <Text style={styles.dropdownButtonTxtStyle2}>
            {(selectedItem && selectedItem) || 'Select Currency'}
          </Text>
          <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
        </View>
      );
    }}
    renderItem={(item, index, isSelected) => {
      return (
        <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
          <Text style={styles.dropdownItemTxtStyle2}>{item}</Text>
        </View>
      );
    }}
    showsVerticalScrollIndicator={false}
    dropdownStyle={styles.dropdownMenuStyle}
  />
    
        </View>


</View>




       



  

                 <View style={{justifyContent:'center', marginTop:scale(140), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Next</Text>
                                            </View>
                                            </TouchableOpacity>

                          </View>






                 




             



 
       </View>
            );







const Step3 = ({onPrevious, setShow, onNext, setModalVisible,  paymentMethodList, selectedPaymentMethod, handleCheckPaymentMethod, }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(15),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(14)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Give To Worrship</Text>
                     </View>
        </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)}  />
                           </Text>

                   </TouchableOpacity>
            </View>


<View style={{justifyContent:'center', alignItems:'center'}}>
              <View style={{width:scale(320), elevation:5, backgroundColor:'#2B04DB', borderColor:'gray', borderWidth:0.3,  borderRadius:20, marginTop:scale(60), height:scale(80),}}>

                <View style={{paddingHorizontal:scale(15), marginTop:scale(15),  }}>
                <Text style={{color:'whitesmoke', fontSize:scale(10), paddingVertical:scale(2)}}>$100</Text>
                <Text style={{color:'whitesmoke', fontSize:scale(10), paddingVertical:scale(2)}}>General Mission</Text>
                <Text style={{color:'whitesmoke', fontSize:scale(10), paddingVertical:scale(2)}}>One-Time Donation</Text>
             
            </View>


            </View>

            </View>







       


   <Text style={{fontWeight:600, marginTop:scale(90), fontSize:scale(10), paddingHorizontal:scale(10)}}>Select Payment Method</Text>

   <View>

  <View style={{ flexDirection:'row',  justifyContent:'space-between', gap:scale(3), flexWrap:'wrap', width:scale(310),  alignSelf:'center', alignItems:'center'}}>
  {paymentMethodList.map((option) => (
  <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckPaymentMethod(option)} key={option}>
  
              <View key={option}
              
              style={{
                height:scale(30),
                width:scale(100),
                backgroundColor: selectedPaymentMethod===option ? '#2B04DB' :  'transparent',
                marginTop:scale(15),
                borderWidth:0.7,
                borderColor: selectedPaymentMethod ===option ? '#2B04DB' : 'gray',
                borderRadius:50,
                justifyContent:'center',
               // paddingLeft:scale(20),
                textAlign:'center',
                alignItems:'center',
                flexDirection:'row',
               
               // marginRight:scale(10)
               
              }}
              
              onPress={() => PaymentMethodCheckBox(option)} >
                    <CategoryCheckBox 
                      key={option}
                      label={option}
                      isChecked={selectedPaymentMethod === option}
                      onCheck={()=>handleCheckPaymentMethod(option)}
                      />   
                </View>

                </TouchableOpacity>
                
                
                 ))}


                                

</View>



                 <View style={{justifyContent:'center', marginTop:scale(130), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Next</Text>
                                            </View>
                                            </TouchableOpacity>

                 </View>





</View>
                 




             



 
       </View>
            );







const Step4 = ({onPrevious, setShow, onNext, showDonate, setModalVisible, handleCheckAccept, AcceptList, accept, CardList,    }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Give To Worrship</Text>
                     </View>
        </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>







 
<View style={{justifyContent:'center', marginTop:scale(70), alignItems:'center'}}>

    


 
     <View style={{marginTop:scale(15)}}>
     <TextInput
         type="text"
         placeholder= 'Name on Card'
         style={styles.focusedInput}
      
       
         />     
     </View>



     <View style={{marginTop:scale(40)}}>
     <TextInput
         type="text"
         placeholder= 'Card number'
         style={styles.focusedInput}
          // editable={false}
       
         />
       
         <Image source={require('../../images/Mastercard.png')} style={{position:'absolute', right:scale(10), top:scale(13)}}   />
     
     </View>




       <View style={{flexDirection:'row', marginTop:scale(40), gap:scale(15)}}> 


        <View >
       <TextInput
       //  editable={false}
         type="text"
         placeholder= 'Expiry Date'
         style={{  
        height: scale(35),
         padding: 10,
        width:scale(140),
        borderRadius:12,
        borderWidth: 0.6,
      }}
       
         />     
     </View>


 <View >
       <TextInput
         type="text"
         placeholder= 'CVV'
         // editable={false}
         style={{  
        height: scale(35),
         padding: 10,
        width:scale(140),
        borderRadius:12,
        borderWidth: 0.6,

      }}
       
         />     
     </View>

            </View>

   


    
        </View>


        
        <View style={{alignItems:'center',  flexDirection:'row', gap:scale(15), paddingHorizontal:scale(10),marginTop:scale(60) }}>
        
            {AcceptList.map((option) => (
            <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckAccept(option)}  key={option}  >
                        <View key={option} onPress={() => handleCheckAccept(option)} >
                              <AcceptCheckbox 
                                key={option}
                                label={option}
                                isChecked={accept === option}
                                onCheck={()=>handleCheckAccept(option)}
                                />   
                            </View>
                          
        
                          </TouchableOpacity>
                          
                           ))}

                           <View>
                            <Text style={{fontSize:scale(10)}}>“Clicking” donate will charge your account.</Text>
                            <Text style={{fontSize:scale(10), marginTop:scale(2)}}>do you wish to continue?</Text>
                           </View>
        
        </View>


       



                 <View style={{justifyContent:'center', marginTop:scale(90), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Donate</Text>
                                            </View>
                                            </TouchableOpacity>
                        </View>






                 




             



 
       </View>
            );




















            const Step5 = ({onPrevious, setShow, onNext, showDonate, setModalVisible, handleCheckAccept, AcceptList, accept, CardList,    }) => (
    
         

  <View style={{marginTop:scale(30),}}>


   <View style={{flexDirection:'row', justifyContent:'space-between'  }}>



         <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row',  gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Donation Complete</Text>
                     </View>
           </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                         <Icon4 name="x" size={scale(25)} />
                           </Text>
                   </TouchableOpacity>
            </View>





            <Image source={require('../../images/Group.png')} style={{marginTop:scale(120), width:scale(280), height:scale(200)}}/>


            <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(60)}}>
              <Text>You have Successfully Transferred </Text>
              <Text style={{color:'red'}}>$100  <Text style={{color:'black'}}>to <Text style={{fontWeight:800}}>HOTR</Text> church!</Text></Text>
            </View>






        <View style={{alignItems:'center', flexDirection:'row', gap:scale(15), justifyContent:'center',marginTop:scale(50) }}>
        
            {AcceptList.map((option) => (
            <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckAccept(option)}  key={option}  >
                        <View key={option} onPress={() => handleCheckAccept(option)} >
                              <AcceptCheckbox 
                                key={option}
                                label={option}
                                isChecked={accept === option}
                                onCheck={()=>handleCheckAccept(option)}
                                />   
                            </View>
                          
        
                          </TouchableOpacity>
                          
                           ))}

                           <View>
                            <Text style={{fontSize:scale(10),}}>Save card information</Text>
                           </View>
        
        </View>


       






                 




             



 
       </View>
            );


















 const steps = [Step1, Step2, Step3, Step4, Step5  ];



const SupportWorrship = ({route})=>{
     const item = route.params
       const sheetRef = useRef(null);

    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
     const [currentStep, setCurrentStep] = useState(0);
     const CurrentStepComponent = steps[currentStep];
      const [text, onChangeText] = useState('');
      const [comment, showComment] = useState(false)
      const [donate, showDonate] = useState(false)
      const [liveStream, showEndLiveStream] = useState(false)
      const [show, setShow] = useState(false)


        const [selectedCategory, setSelectedCategory] = useState("One-time");
        const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("Pay with Card");
        const [accept, setAccept] = useState(null)

       

            const category = ["One-time", "Weekly", "Monthly", ];
          const donationList = [ 'Tithes', 'General Mission', 'Seed Faith', 'Offering', 'Church Building'];
          const currencyList = [ 'VND (Viet Nam Dong)', 'USD (Dollar)', 'Naira', 'NT$ (Taiwan Dollar)', 'J$ (Jamaika Dollar)'];

          const paymentMethodList =['Pay with Card', 'Direct Deposit', 'Transfer', 'Pay with Crypto']
          const CardList =['Access Bank', 'First Bank', 'UBA', 'Fidelity Bank']
          const AcceptList = ['yes',]
          const [modalVisible, setModalVisible] = useState(false);



     
       const DonateDrawer = ()=>{

         showDonate(true)
         setModalVisible(true)
       

       }



      


            

   

  

      const handleCheckCategory = (option) => {
      setSelectedCategory(option === selectedCategory ? null : option);
    };



      const handleCheckAccept = (option) => {
      setAccept(option === accept ? null : option);
    };



        const handleCheckPaymentMethod = (option) => {
      setSelectedPaymentMethod(option === selectedPaymentMethod ? null : option);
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


   

  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["75%", "75%", "75%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {
   
  }, []);














    



















  











  

    





   

    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>
            <View style={{  width:'100%', backgroundColor:'whitesmoke', height: scale(170)}}>
        
        
                         <View style={{marginTop:scale(50), gap:scale(70), flexDirection:'row', alignItems:'center', paddingHorizontal:scale(25)}}>
                            <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Profile')}>
                                  <View style={{}}>
                                  <Icon2 name="arrow-back-ios" color="black" size={scale(25)}/>
                                         </View>
                            </TouchableOpacity>
                            <Text style={{fontWeight:700, fontSize:scale(15)}}>Support Worrship</Text>
                        </View>
        
        
        
                               <View style={{  justifyContent:'space-between', alignItems:'center', marginTop:scale(45), flexDirection:'row', paddingHorizontal:scale(20),   }}>
        
        
        
                               <View style={{ flexDirection:'row', gap:scale(15)  }}>
                            
                                <TouchableOpacity> 
                                      <View>      
                                         <View style={{backgroundColor:'white', marginTop:moderateScale(-10),  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(45), height:scale(45), borderRadius:50, borderColor:'black'}}>
                                             <Image source={require('../../images/blueLogo.png')} style={{width:scale(50), height:scale(50), borderRadius:50}}/>
                                         </View>
                            
                              
                                           
                                         </View> 
                                 </TouchableOpacity> 
                            
                            
        
                          
                                         <View>
                                         <Text style={{color:'black', fontSize:scale(14), fontWeight:900}}>Give To Worrship</Text>
                                         <Text style={{color:'black', fontSize:scale(8), fontWeight:400}}>Help us bring worsship to the world</Text>
                                         </View>
                            
        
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

            
   {donate &&

   <View >

<View style={{justifyContent:'center', alignItems:'center'}}>

     <CurrentStepComponent
 
     onNext={handleNext} 
     onPrevious={handlePrevious}
     donationList={donationList}
      handleCheckCategory={handleCheckCategory}
     category={category}
     selectedCategory={selectedCategory}
     showDonate={showDonate}
     setShow={setShow}
     currencyList={currencyList}
     handleCheckPaymentMethod={handleCheckPaymentMethod}
     paymentMethodList={paymentMethodList}
     selectedPaymentMethod={selectedPaymentMethod}
     CardList = {CardList}
     handleCheckAccept={handleCheckAccept}
     AcceptList={AcceptList}
     accept={accept}
     setModalVisible={setModalVisible}
        /> 


        </View>


        </View>
}

          
             
          
          </View>
          
        </Modal>
      
      </SafeAreaView>







            <View style={{paddingHorizontal:scale(15)}}>

              <Image source={require('../../images/supportimg.jpg')} style={{width:scale(320), height:scale(100), borderRadius:scale(20)}}/>


            <View style={{paddingHorizontal:scale(10), marginTop:scale(30)}}>
              <Text style={{fontWeight:700, fontSize:scale(13)}}>Our Mission</Text>

              <View style={{width:scale(280), marginTop:scale(10)}}>
                <Text style={{fontSize:scale(9), fontWeight:400}}>Worsship is powered by people like you. Your donation helps stream services, build faith tools, and keep the app subsidized for churches worldwide.</Text>
              </View>


               <View style={{ marginTop:scale(30)}}>
              <Text style={{fontWeight:700, fontSize:scale(13)}}>Where your donation goes</Text>



                 <View style={{ marginTop:scale(10)}}>
              
                          <View style={{ marginTop:scale(10), flexDirection:'row', gap:scale(5)}}>
              
                              <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#F1F2FF',    height:scale(70)}}>
              
                                  <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                                           <Icon name="account-group" size={scale(12)}/>
                                           <Icon name="arrow-top-right" size={scale(12)}/>
              
                                  </View>
              
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Streaming Tools</Text>
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(8)}}>Storage Tools</Text>
                                  
                              </View>
              
              
                                <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FAF5FF',    height:scale(70)}}>
              
                                  <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                                           <Icon2 name="group" size={scale(12)}/>
                                           <Icon name="arrow-top-right" size={scale(12)}/>
              
                                  </View>
              
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Faith Resources</Text>
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(8)}}>Bible tools</Text>
                                  
                              </View>
              
              
              
                          </View>
              
              
              
              
              
              
              
              
              
              
              
              
                           <View style={{ marginTop:scale(12), flexDirection:'row', gap:scale(5)}}>
              
                              <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FFF1F1',    height:scale(70)}}>
              
                                  <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                                           <Icon name="checkbox-multiple-blank-circle" size={scale(12)}/>
                                           <Icon name="arrow-top-right" size={scale(12)}/>
              
                                  </View>
              
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Support And Outreach</Text>
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(8)}}>5 initiatives</Text>
                                  
                              </View>
              
              
                                <View style={{borderWidth:0.3, width:scale(150),  borderRadius:15, borderColor:'gray', backgroundColor:'#FAF5FF',    height:scale(70)}}>
              
                                  <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10), paddingVertical:scale(8)}}>
                                           <Icon name="family-tree" size={scale(12)}/>
                                           <Icon name="arrow-top-right" size={scale(12)}/>
              
                                  </View>
              
                                  <Text style={{paddingHorizontal:scale(10), fontSize:scale(10)}}>Developer Support</Text>
                                  
                              </View>
              
              
              
                          </View>
              
              
                        </View>

              </View>




            </View>





              <View style={{justifyContent:'center', marginTop:scale(40), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7} onPress={DonateDrawer} >
                                          <View style={{ height: scale(45),
                                                         width:scale(270),
                                                        backgroundColor: '#2B04DB',
                                                         borderWidth:0.3,
                                                          borderColor: 'gray',
                                                             borderRadius:50,
                                                          justifyContent:'center',
                                                          textAlign:'center',
                                                       alignItems:'center'
                                                       }}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Donate Now</Text>
                                            </View>
                                            </TouchableOpacity>

                 </View>

            </View>


           



            </ScrollView>


      </View>




















{/* 
{show &&



  <BottomSheet
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        onChange={handleSheetChange}    
      >


        <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>

       




   {donate &&

   <View >

<View style={{justifyContent:'center', alignItems:'center'}}>

     <CurrentStepComponent
 
     onNext={handleNext} 
     onPrevious={handlePrevious}
     donationList={donationList}
      handleCheckCategory={handleCheckCategory}
     category={category}
     selectedCategory={selectedCategory}
     showDonate={showDonate}
     setShow={setShow}
     currencyList={currencyList}
     handleCheckPaymentMethod={handleCheckPaymentMethod}
     paymentMethodList={paymentMethodList}
     selectedPaymentMethod={selectedPaymentMethod}
     CardList = {CardList}
     handleCheckAccept={handleCheckAccept}
     AcceptList={AcceptList}
     accept={accept}
        /> 


        </View>


        </View>
}







        </BottomSheetScrollView>
    



      </BottomSheet>


} */}





      <View style={{backgroundColor:'whitesmoke', height:scale(45)}}>


        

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
        height: scale(45),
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




  headerContainer: {
    marginTop:scale(20),
   // marginHorizontal: scale(10),
   // paddingHorizontal:5

   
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


export default SupportWorrship