




import {React, useState,  useRef, useEffect, useCallback, useMemo} from 'react'


import { useIsFocused } from '@react-navigation/native';

import { useNavigation} from '@react-navigation/native';

import {View, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import { useEvent } from 'expo';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome'
import { LinearGradient } from 'expo-linear-gradient';
import SelectDropdown from 'react-native-select-dropdown'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

    import { useVideoPlayer, VideoView } from 'expo-video';

    import {TrendingData, ClipsData, EmojiData} from "../data"


    import { MoreOrLess } from "@rntext/more-or-less";




    const CategoryCheckBox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
         <Text style={{fontSize:scale(7), fontWeight:700, color:isChecked ? 'white' :'black' }}>{label}</Text>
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

                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Donate</Text>

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>


<View style={{justifyContent:'center', alignItems:'center'}}>
              <View style={{width:scale(320), elevation:5, backgroundColor:'#2B04DB', borderColor:'gray', borderWidth:0.3,  borderRadius:20, marginTop:scale(50), height:scale(80),}}>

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

    

  <View style={{ flexDirection:'row', justifyContent:'space-between', flexWrap:'wrap', gap:scale(12),  alignSelf:'center', alignItems:'center'}}>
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
    
         

  <View style={{marginTop:scale(20),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(17)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Donate</Text>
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




       



  

                 <View style={{justifyContent:'center', marginTop:scale(80), alignItems:'center'}}>

                  <TouchableOpacity activeOpacity={0.7}  onPress={onNext}>
                                          <View style={styles.btn2} onPress={onNext}>
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Next</Text>
                                            </View>
                                            </TouchableOpacity>

                          </View>






                 




             



 
       </View>
            );







const Step3 = ({onPrevious, setShow, onNext, setModalVisible,  paymentMethodList, selectedPaymentMethod, handleCheckPaymentMethod, }) => (
    
         

  <View style={{marginTop:scale(20),}}>


   <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(15),  justifyContent:'space-between'}}>

 <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(2)}}>
              <Icon2 name="arrow-back-ios" color="black" size={scale(14)}/>
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Donate</Text>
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



                 <View style={{justifyContent:'center', marginTop:scale(70), alignItems:'center'}}>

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
                   <Text style={{fontWeight:700, fontSize:scale(14)}} >Donate</Text>
                     </View>
        </TouchableOpacity>

   

                   <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text>
                             <Icon4 name="x" size={scale(25)} />
                           </Text>

                   </TouchableOpacity>
            </View>







 
<View style={{justifyContent:'center', marginTop:scale(50), alignItems:'center'}}>




             <SelectDropdown
    data={CardList}
    onSelect={(selectedItem, index) => {
      console.log(selectedItem, index);
    }}
    renderButton={(selectedItem, isOpened) => {
      return (
        <View style={styles.dropdownButtonStyle}>
         
          <Text style={styles.dropdownButtonTxtStyle}>
            {(selectedItem && selectedItem) || 'Choose Card'}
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

    


 
     <View style={{marginTop:scale(30)}}>
     <TextInput
         type="text"
         placeholder= 'Name on Card'
         style={styles.focusedInput}
      
       
         />     
     </View>



     <View style={{marginTop:scale(30)}}>
     <TextInput
         type="text"
         placeholder= 'Card number'
         style={styles.focusedInput}
          // editable={false}
       
         />
       
         <Image source={require('../../images/Mastercard.png')} style={{position:'absolute', right:scale(10), top:scale(13)}}   />
     
     </View>

       <View style={{flexDirection:'row', marginTop:scale(30), gap:scale(15)}}> 


        <View>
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


        
        <View style={{alignItems:'center',  flexDirection:'row', gap:scale(15), paddingHorizontal:scale(10),marginTop:scale(50) }}>
        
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


       



                 <View style={{justifyContent:'center', marginTop:scale(80), alignItems:'center'}}>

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


            <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(40)}}>
              <Text>You have Successfully Transferred </Text>
              <Text style={{color:'red'}}>$100  <Text style={{color:'black'}}>to HOTR church!</Text></Text>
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



const Details = ({route})=>{
     const item = route.params
       const sheetRef = useRef(null);
        const isFocused = useIsFocused();

      

    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
    const [notification, setNotification] = useState(false)
  const [copiedText, setCopiedText] = useState('');
    const [choose, setChoose] = useState('')
    const [testimony, setTestimony] = useState('')
     const [currentStep, setCurrentStep] = useState(0);
     const CurrentStepComponent = steps[currentStep];
      const [text, onChangeText] = useState('');
      const [comment, showComment] = useState(false)
      const [donate, showDonate] = useState(false)
      const [liveStream, showEndLiveStream] = useState(false)
      const [show, setShow] = useState(false)

        const [selectedOption, setSelectedOption] = useState('');
        const [DownloadOption, setDownloadOption] = useState('');
        const [active, setActive] = useState('testimony')
        const [selectedCategory, setSelectedCategory] = useState("One-time");
        const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("Pay with Card");
        const [accept, setAccept] = useState(null)

        const [join, setJoin] = useState(false)
          const options = ['Sexual Video', 'Violent or Repulsive Video', 'Harmful or Dangerous Acts', 'Unhealthy Video', 'Spam or Misleading', 'Other'];
          const DownloadOptions = [ 
            'Medium (360p)       62mb', 
            'Low (114p)          31mb',
            'Full HD(1080p)      95mb'
            ];


            const dataa = ['RCCG', 'Lagos', 'Worship', 'English', 'Connect', 'Other', 'Watch']
            const category = ["One-time", "Weekly", "Monthly", ];
          const donationList = [ 'Tithes', 'General Mission', 'Seed Faith', 'Offering', 'Church Building'];
          const currencyList = [ 'VND (Viet Nam Dong)', 'USD (Dollar)', 'Naira', 'NT$ (Taiwan Dollar)', 'J$ (Jamaika Dollar)'];

          const paymentMethodList =['Pay with Card', 'Direct Deposit', 'Transfer', 'Pay with Crypto']
          const CardList =['Access Bank', 'First Bank', 'UBA', 'Fidelity Bank']
          const AcceptList = ['yes',]
           const [modalVisible, setModalVisible] = useState(false);


       const CommentDrawer = ()=>{
        setModalVisible(true)
        showComment(true)
        showDonate(false)
         showEndLiveStream(false)
       }

       const DonateDrawer = ()=>{

         setModalVisible(true)
         showDonate(true)
         showComment(false)
          showEndLiveStream(false)

       }



           const EndLiveStreamDrawer = ()=>{

         setModalVisible(true)
         showDonate(false)
         showComment(false)
         showEndLiveStream(true)

         setTimeout(()=>{
             setJoin(false)

         },1000)
     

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
  const snapPoints = useMemo(() => ["65%", "65%", "65%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {
   
  }, []);















 
    const handleCheck = (option) => {
      setSelectedOption(option === selectedOption ? null : option);
    };


       const handleCheckDownload = (option) => {
      setDownloadOption(option === DownloadOption ? null : option);
    };



    const ReportCheckbox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:scale(15) }}>
    
         <Icon2 name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
         <Text style={{fontSize:scale(8), fontWeight:400}}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );



        const DownloadCheckbox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
    
         <Icon2 name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} />
         <Text style={{fontSize:scale(8), fontWeight:400, whiteSpace:'nowrap'}}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );
    







       const copyToClipboard = async () => {
    await Clipboard.setStringAsync('https//.www.myworrship.praise_praise');
  };

  const fetchCopiedText = async () => {
    const text = await Clipboard.getStringAsync();
    setCopiedText(text);
  };









     const videoSource = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4';
     const videoSource1 = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp';




      const player = useVideoPlayer( isFocused ? videoSource : videoSource1, (player) => {
       player.loop = true  // Optional: enable looping
       player.play(); // Optional: start playing immediately
       player.showNowPlayingNotification = true
      //  player.muted = true
       
      });

      
      const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });




  


    const Trending = ({item})=>{
    
      return(
          
         <View>


          <TouchableOpacity activeOpacity={0.7} >

            <View style={{marginRight:scale(10)}} >
              <Image source={{uri:item.image}} style={{width:scale(120), resizeMode:'cover', height:scale(120),}} />
            </View>
             <Text style={{fontWeight:900,marginTop:scale(5), fontSize:scale(11)}}>{item.title}</Text>
             <Text style={{fontWeight:400, fontSize:scale(9)}}>{item.name}</Text>
                  <View  style={{ position:'absolute', bottom:scale(40) , right:scale(15),  borderRadius:5,  backgroundColor:'red', width:scale(30), justifyContent:'center', alignItems:'center', height:scale(20)}}>
                 <Text   style={{color:'white', fontWeight:600, fontSize:scale(9)}}>Live</Text>
               </View>
               </TouchableOpacity>
         </View>
    

            
      
  
      )
  }





  
    const Similar = ({item})=>{
    
      return(
          
         <View style={{marginBottom:scale(30)}}>


          <TouchableOpacity activeOpacity={0.7} >

            <View style={{paddingHorizontal:scale(10)}} >
              <Image source={{uri:item.image}} style={{width:scale(50), borderRadius:50, resizeMode:'cover', height:scale(50),}}/>
            </View>
             <Text style={{fontWeight:600,marginTop:scale(7), textAlign:'center', fontSize:scale(9)}}>{item.title}</Text>
                
               </TouchableOpacity>
         </View>
    

            
      
  
      )
  }

  



  

    const Emoji = ({item})=>{
    
      return(
          
         <View >


          <TouchableOpacity activeOpacity={0.7} >

            <View style={{marginRight:scale(10), justifyContent:'center', height:scale(30),  alignItems:'center', borderWidth:1, borderColor:'gray', backgroundColor:'black',  backgroundColor:'transparent', width:scale(50), borderRadius:50}} >
             <Text style={{color:'white', fontSize:scale(10)}}>{item.emoji}</Text>
            </View>
            
               </TouchableOpacity>
         </View>
    

            
      
  
      )
  }





  

    const Choose = ({item})=>{
    
      return(
          
         <View style={{paddingHorizontal:scale(10), marginTop:scale(13)}}>


          <TouchableOpacity activeOpacity={0.7} >

            <View style={{ justifyContent:'center', height:scale(30), borderWidth:1, borderColor:'white',  alignItems:'center',  backgroundColor:'transparent', width:scale(80), borderRadius:50}} >
             <Text style={{color:'white', fontSize:scale(9)}}>{item}</Text>
            </View>
            
               </TouchableOpacity>
         </View>
    

            
      
  
      )
  }








  











  

    






   

    return(




      <View style={{flex:1}}>

        <StatusBar style="light"/>

        <View style={styles.container}>
          <View style={{  position:'absolute', zIndex:999,  width:'100%', backgroundColor:'whitesmoke', height:!join ? scale(400) : scale(250)}}>



 



            <ImageBackground  style={{flex:1, backgroundColor:'black'}}>
                 <View>
            <VideoView style={styles.video} player={player} allowsFullscreen allowsPictureInPicture={false} nativeControls  />
    
          
          <View style={{  marginTop:scale(-200),  paddingHorizontal:scale(15), }}>


        <View style={{flexDirection:'row', justifyContent:'space-between'}}>



     <View style={{flexDirection:'row', gap:scale(10), justifyContent:'center', alignItems:'center'}}>

      {!join &&
             
             <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Home')}>
              <Icon2 name="arrow-back-ios" color="white" size={scale(17)}/>
             </TouchableOpacity>}

                {join &&
                  <View style={{flexDirection:'row', paddingHorizontal:scale(10), alignItems:'center', gap:scale(7)}}>
                        <Image source={{uri:item.image}} style={{width:scale(30), resizeMode:'cover', height:scale(30), borderRadius:50}}/>
                        <Text style={{fontWeight:600, fontSize:scale(10), color:'white'}}>{item?.name}</Text>

               </View>}
           
                
           </View>


           <View style={{flexDirection:'row', gap:scale(15), justifyContent:'center', alignItems:'center'}}>

                <View style={{backgroundColor:'gray', borderRadius:5, flexDirection:'row', gap:scale(3), width:scale(37), justifyContent:'center', alignItems:'center',  height:scale(25)}}>
            <Icon name="eye-circle" color="white"/>
            <Text style={{color:'white', fontSize:scale(13)}}>70</Text>
           </View>


              <TouchableOpacity onPress={()=>setJoin(!join)}>
                    <View  style={{    borderRadius:5,       backgroundColor:'red', width:scale(30), justifyContent:'center', alignItems:'center', height:scale(20)}}>
                   <Text style={{color:'white', fontWeight:600, fontSize:scale(9)}}>Live</Text>
                 </View>

             </TouchableOpacity>


{join &&
             <TouchableOpacity activeOpacity={0.8} onPress={EndLiveStreamDrawer}>
                      <Text>
                             <Icon4 name="x" size={scale(17)} color='white' />
                           </Text>

                   </TouchableOpacity>}

             
             {join &&
              <TouchableOpacity activeOpacity={0.7} >
                 <Text><Icon name="dots-vertical" color="white" size={scale(20)}/></Text>
        
             </TouchableOpacity>}




         

           </View>

</View>
       
        

       

               </View> 

    
    </View>



{!join &&

<View>




    <View style={{flexDirection:'row', marginTop:scale(170), paddingHorizontal:scale(10), justifyContent:'space-between',}}>

        <View  style={{paddingHorizontal:scale(10)}}>
            <Text style={{color:'white', fontWeight:800, fontSize:scale(15)}}>{item.title}</Text>

            <View style={{width:scale(200), marginTop:scale(5)}}>

       
          <MoreOrLess
      numberOfLines={2}
    //  textComponent={CustomText}
      textButtonStyle={{ color: 'lightblue' }}
      animated={true}
      moreText="Read More"
      lessText="  Less"
      textStyle={{color:'white', fontSize:scale(9),  }}
     
    >
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
    </MoreOrLess>
         </View>


        </View>

        
        <View style={{paddingHorizontal:scale(5)}}>

             <TouchableOpacity activeOpacity={0.7} onPress={()=>setNotification(!notification)}>
                 <Text><Icon name="dots-vertical" color="white" size={scale(20)}/></Text>
        
             </TouchableOpacity>

        </View>
        
          
    </View>


         <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(10), gap:scale(20),  display:'flex', justifyContent:'flex-start', alignItems:'center'}}>

                       <TouchableOpacity activeOpacity={0.7}  onPress={()=>setJoin(true)}>
                          <View style={styles.btn}>
                              <Text style={{fontSize:scale(11), fontWeight:'bold', color:'white'}}>Join Now</Text>
                            </View>
                            </TouchableOpacity>


                   <TouchableOpacity activeOpacity={0.7}>

                        <View style={{  backgroundColor:'white', borderRadius:50, width:scale(25), height:scale(25), justifyContent:'center', alignItems:'center'  }}>
                           <Icon name="calendar-blank-outline" size={scale(12)}  color='black' />
                           </View>

                   </TouchableOpacity>


                    <TouchableOpacity activeOpacity={0.7}>

                        <View style={{  backgroundColor:'white', borderRadius:50, width:scale(25), height:scale(25), justifyContent:'center', alignItems:'center'  }}>
                           <Icon5 name="heart-o" size={scale(12)}  color='black' />
                           </View>

                   </TouchableOpacity>
             




        </View>



        <View>

                            <FlatList 
                             horizontal
                             showsHorizontalScrollIndicator={false} 
                             data={dataa}
                              renderItem={({item})=> <Choose item={item}
                              keyExtractor={(item) => item}
                              />}
                              />

                              
        </View>


        </View>
}

            </ImageBackground>
          
        
          

            {/* put Video here */}





            
  



          
          {notification &&
          
               <View style={{ paddingVertical:scale(5), paddingHorizontal:scale(13),backgroundColor:'whitesmoke', position:'absolute', zIndex:1, right:scale(25), top:scale(270), width:scale(150), height:scale(230), elevation:10, borderWidth:0.2}}>
                
                <TouchableOpacity activeOpacity={0.7} onPress={()=>setChoose('share')}>
                <View style={{flexDirection:'row', marginTop:scale(17), alignItems:'center', gap:scale(13)}}>
                    <Icon name="share-variant" size={scale(12)}/>
                    <Text style={{fontWeight:500, fontSize:scale(12)}}>Share</Text>
                </View>
                </TouchableOpacity>





                    <TouchableOpacity activeOpacity={0.7} onPress={()=>setChoose('download')}>
                <View style={{flexDirection:'row', marginTop:scale(20), alignItems:'center', gap:scale(13)}}>
                    <Icon name="tray-arrow-down" size={scale(12)}/>
                    <Text style={{fontWeight:500, fontSize:scale(12)}}>Download</Text>
                </View>
                </TouchableOpacity>



                    <TouchableOpacity activeOpacity={0.7}>
                <View style={{flexDirection:'row', marginTop:scale(20), alignItems:'center', gap:scale(13)}}>
                    <Icon name="volume-variant-off" size={scale(12)}/>
                    <Text style={{fontWeight:500, fontSize:scale(12)}}>Mute</Text>
                </View>
                </TouchableOpacity>




                    <TouchableOpacity activeOpacity={0.7} onPress={()=>setChoose('report')}>
                <View style={{flexDirection:'row', marginTop:scale(20), alignItems:'center', gap:scale(13)}}>
                    <Icon2 name="report-off" size={scale(12)}/>
                    <Text style={{fontWeight:500, fontSize:scale(12)}}>Report</Text>
                </View>
                </TouchableOpacity>





                    <TouchableOpacity activeOpacity={0.7}>
                <View style={{flexDirection:'row', marginTop:scale(20), alignItems:'center', gap:scale(13)}}>
                    <Icon2 name="language" size={scale(12)}/>
                    <Text style={{fontWeight:500, fontSize:scale(12)}}>Language</Text>
                </View>
                </TouchableOpacity>


                </View>}
       
         
  



         
          </View>




   {choose ==='share' &&
 <View style={{ paddingHorizontal:scale(13),backgroundColor:'whitesmoke', zIndex:999, position:'absolute',  left:scale(20), top:scale(280), width:scale(310), height:scale(250), elevation:10, borderWidth:0.2}}>
                
            <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10), marginTop:scale(20), justifyContent:'space-between'}}>

                   <Text style={{fontWeight:500}} >Share Live Stream</Text>

                   <TouchableOpacity onPress={()=>setChoose('')}>
                      <Text>
                             <Icon4 name="x" size={scale(23)} />
                           </Text>

                   </TouchableOpacity>
            </View>


            <View style={{paddingHorizontal:scale(10), flexDirection:'row', gap:scale(10), marginTop:scale(40),}}>

                 
                 <TouchableOpacity activeOpacity={0.7}>
                     <View style={{borderWidth:0.5, borderRadius:50, borderColor:'gray', width:scale(40), height:scale(40), justifyContent:'center', alignItems:'center' }}>
                    <Image style={{width:scale(37), borderRadius:50, height:scale(37)}} source={{uri:'data:image/png;base64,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'}}/>
                    </View>
                 </TouchableOpacity>



                  <TouchableOpacity activeOpacity={0.7}>

                     <View style={{borderWidth:0.5, borderRadius:50, borderColor:'gray', width:scale(40), height:scale(40), justifyContent:'center', alignItems:'center' }}>
                    <Icon name='facebook-messenger' size={scale(20)}/>
                    </View>

                 </TouchableOpacity>


                <TouchableOpacity activeOpacity={0.7}>
                     <View style={{borderWidth:0.5, borderRadius:50, borderColor:'gray', width:scale(40), height:scale(40), justifyContent:'center', alignItems:'center' }}>
                    <Image style={{width:scale(25), borderRadius:50, height:scale(25)}} source={{uri:'data:image/png;base64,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'}}/>
                    </View>
                 </TouchableOpacity>


                  <TouchableOpacity activeOpacity={0.7}>
                     <View style={{borderWidth:0.5, borderRadius:50, borderColor:'gray', width:scale(40), height:scale(40), justifyContent:'center', alignItems:'center' }}>
                    <Image style={{width:scale(25), borderRadius:50, height:scale(25)}} source={{uri:'data:image/png;base64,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'}}/>
                    </View>
                 </TouchableOpacity>
               


            </View>

            <View style={{marginTop:scale(30), marginLeft:scale(10), borderColor:'gray', height:scale(30), alignItems:'center', paddingHorizontal:scale(15), borderWidth:1, flexDirection:'row', justifyContent:'space-between', width:scale(260)}}>

                <Text style={{color:'black', fontSize:scale(9)}}>https//.www.myworrship.praise_praise</Text>


                <TouchableOpacity activeOpacity={0.6} onPress={copyToClipboard}>
                <Text style={{color:'#2B04DB', fontWeight:700, fontSize:scale(10)}}>Copy</Text>
                   </TouchableOpacity>
                
          </View>



      
          


                </View>}


















                
   {choose ==='report' &&
 <View style={{ paddingHorizontal:scale(13),backgroundColor:'whitesmoke', zIndex:999, position:'absolute',  left:scale(20), top:scale(120), width:scale(300), height:scale(600), elevation:10, borderWidth:0.2}}>
                
            <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10), marginTop:scale(20), justifyContent:'space-between'}}>

                   <Text style={{fontWeight:700}} >Report</Text>

                   <TouchableOpacity onPress={()=>setChoose('')}>
                      <Text>
                             <Icon4 name="x" size={scale(20)} />
                           </Text>

                   </TouchableOpacity>
            </View>


            <Text style={{marginTop:scale(17), width:scale(250), paddingHorizontal:scale(10), fontSize:scale(8), color:'black', fontWeight:300}}>Tell us why you want to report the livestream. we want to protect our platform and make sure you are safe. Your feedback is anonymous and they won’t know that you’ve reported them.</Text>



<View style={{marginTop:scale(5), justifyContent:'center', alignItems:'center'}}>


             {options.map((option) => (
                <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheck(option)}  key={option}  >
                            <View key={option}
                            
                            style={{
                              height: scale(40),
                              width:scale(220),
                              backgroundColor: 'transparent',
                              marginTop:scale(20),
                              borderWidth:0.7,
                              borderColor: selectedOption ===option ? '#2B04DB' : 'gray',
                              borderRadius:10,
                              justifyContent:'center',
                              paddingLeft:scale(20),
                              textAlign:'center',
                            }}
                            
                            onPress={() => handleCheck(option)} >
                                  <ReportCheckbox 
                                    key={option}
                                    label={option}
                                    isChecked={selectedOption === option}
                                    onCheck={()=>handleCheck(option)}
                                    />   
                              </View>
                              
            
                              </TouchableOpacity>
                              
                               ))}


<View style={{alignSelf:'flex-end',}}>
<TouchableOpacity activeOpacity={0.7}>
        <Text style={{ marginTop:scale(40), paddingHorizontal:scale(10), fontWeight:700, fontSize:scale(14), color:selectedOption ? '#2B04DB' :'gray' }}>Report</Text>

    
</TouchableOpacity>


     </View>
     </View>


        



      
          


                </View>}













  {choose ==='download' &&
 <View style={{ paddingHorizontal:scale(13),backgroundColor:'whitesmoke', zIndex:999, position:'absolute',  left:scale(20), top:scale(280), width:scale(300), height:scale(360), elevation:10, borderWidth:0.2}}>
                
            <View style={{flexDirection:'row', alignItems:'center', paddingHorizontal:scale(10), marginTop:scale(20), justifyContent:'space-between'}}>

                   <Text style={{fontWeight:700}} >Download</Text>

                   <TouchableOpacity onPress={()=>setChoose('')}>
                      <Text>
                             <Icon4 name="x" size={scale(20)} />
                           </Text>

                   </TouchableOpacity>
            </View>


            <Text style={{marginTop:scale(17), textAlign:'center', fontSize:scale(9), fontWeight:300}}>Contact myworrship to be able to download livestream.</Text>



<View style={{ justifyContent:'center', alignItems:'center'}}>


             {DownloadOptions.map((option) => (
                <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheckDownload(option)}  key={option}  >
                            <View key={option}
                            
                            style={{
                              height: scale(40),
                              width:scale(220),
                              backgroundColor: 'transparent',
                              marginTop:scale(20),
                              borderWidth:0.7,
                              borderColor: DownloadOption===option ? '#2B04DB' : 'gray',
                              borderRadius:10,
                              justifyContent:'center',
                              paddingLeft:scale(20),
                              textAlign:'center',
                              
                            }}
                            
                            onPress={() => handleCheckDownload(option)} >
                                  <DownloadCheckbox
                                    key={option}
                                    label={option}
                                    isChecked={DownloadOption === option}
                                    onCheck={()=>handleCheckDownload(option)}
                                    />   
                              </View>
                              
            
                              </TouchableOpacity>
                              
                               ))}


<View style={{alignSelf:'flex-end',}}>
<TouchableOpacity activeOpacity={0.7}>
        <Text style={{ marginTop:scale(30), paddingHorizontal:scale(10), fontWeight:700, fontSize:scale(14), color:DownloadOption ? '#2B04DB' :'gray' }}>Download</Text>

    
</TouchableOpacity>


     </View>
     </View>


        



      
          


                </View>}



































            {join &&

<ImageBackground source={require('../../images/avatar.png')} style={{height:'100%', marginTop:scale(210), width:'100%', resizeMode:'contain'}}>





       <View style={{marginTop:scale(300), marginLeft:scale(20), borderRadius:50, width:scale(300), height:scale(40),  flexDirection:'row', alignItems:'center', gap:scale(10), paddingHorizontal:scale(10)}}>


        

               <View style={{flexDirection:'row', gap:scale(40), justifyContent:'space-between', alignItems:'center'}}>
               <View style={{flexDirection:'row', alignItems:'center', gap:scale(15)  }}>
               
               <Image source={require('../../images/avatar.png')} style={{width:scale(30), resizeMode:'cover', height:scale(30), borderRadius:50}}/>
                   <Text style={{fontWeight:600, color:'whitesmoke', fontSize:scale(10)}}>Blessing  Joined</Text>
               
               </View>
          

               
               </View>

      </View>


      
             <View style={{marginTop:scale(40), paddingHorizontal:scale(15) }}>

            
                       <FlatList 
                             horizontal
                             showsHorizontalScrollIndicator={false} 
                             data={EmojiData}
                              renderItem={({item})=> <Emoji item={item}
                              keyExtractor={(item) => item.id}
                              />}
                              />

                               </View>
            


     
      <View style={{flexDirection:'row', alignItems:'center', gap:scale(15), marginTop:scale(20)}}>
        
    <TouchableOpacity activeOpacity={0.7} >

    
      <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={text}
          placeholder='Comment...'
          editable={false}
          placeholderTextColor={'white'}
         
        />
        </TouchableOpacity>




        <TouchableOpacity activeOpacity={0.7}  onPress={CommentDrawer}> 
            <Icon name="bookmark-box-multiple-outline" color="white" size={scale(17)}/>
        </TouchableOpacity>


        
        <TouchableOpacity activeOpacity={0.7}> 
            <Icon2 name="share" color="white" size={scale(17)}/>
        </TouchableOpacity>


        
        <TouchableOpacity activeOpacity={0.7}> 
          <Icon2 name="emoji-emotions" size={scale(17)} color="white"/>
        </TouchableOpacity>


        
        <TouchableOpacity activeOpacity={0.7}> 
            <Icon name="bookmark-outline" color="white" size={scale(17)}/>
        </TouchableOpacity>


        
        <TouchableOpacity activeOpacity={0.3} onPress={DonateDrawer}> 
            <Icon name="hand-coin" color="white" size={scale(17)} onPress={DonateDrawer}/>
        </TouchableOpacity>


      </View> 

</ImageBackground>
}




          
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














   {comment &&
            <View>   
            <View  style={{ backgroundColor:'#218073', height:scale(100) }}>
              
                     <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text style={{position:'absolute', right:scale(20), top:scale(15)}}>
                             <Icon4 name="x" size={scale(25)} color='white' />
                           </Text>
                   </TouchableOpacity>


                   <View style={{marginTop:scale(70),flexDirection:'row', gap:scale(100), justifyContent:'center', alignItems:'center' }}>
                    <TouchableOpacity activeOpacity={0.5} onPress={()=>setActive('prayer')}>
                              <Text style={{color:active ==='prayer' ? 'white' :'black', fontSize:scale(13), fontWeight:600,  alignItems:'center', justifyContent:'center', textAlign:'center' }}>Prayer</Text>
                              {active === 'prayer' &&
                              <View style={{borderWidth:1, borderColor:active ==='prayer' ? 'white' :'black', width:scale(70),marginTop:scale(8) }}></View>} 
                      
                    </TouchableOpacity>


                       <TouchableOpacity activeOpacity={0.5} onPress={()=>setActive('testimony')}>
                              <Text style={{color:active ==='testimony' ? 'white' :'black', alignItems:'center', fontSize:scale(13), fontWeight:600, justifyContent:'center', textAlign:'center' }}>Testimony</Text>
                              {active === 'testimony' &&
                              <View style={{borderWidth:1, borderColor:active ==='testimony' ? 'white' :'black', width:scale(80),marginTop:scale(10) }}></View>} 
                      
                    </TouchableOpacity>
                  
                    </View>




            </View>



  {active === 'testimony' &&

            <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(50)}}>

              <Text style={{fontSize:scale(11),  fontWeight:500}}>DayStar can show your Testimony on their Live Stream.</Text>

              
              <View style={{marginTop:scale(40)}}>

                   <SafeAreaView  style={{borderBottomColor: '#000', borderColor:'gray',  width:scale(300), borderRadius:15, height:scale(150), borderWidth: 1,}}>
              
              <TextInput
                  type="text"
                   editable
                  multiline
                numberOfLines={10}
               maxLength={200}
                 style={{padding:scale(13), borderColor:'gray' }}
                    onChangeText={text => setTestimony(text)}
                    value={testimony}
                    placeholder='Write your Testimony...'
                  />
                  </SafeAreaView>
               
                  <Icon5 name="send"  style={{position:'absolute', right:scale(20),  bottom:scale(15)}} size={scale(17)}  />
              
              </View>

              




              <View style={{width:scale(300), elevation:5, backgroundColor:'whitesmoke', borderColor:'gray', borderWidth:0.3,  borderRadius:20, marginTop:scale(50), height:scale(80),}}>

                        <View style={{marginTop:scale(20), paddingHorizontal:scale(15), flexDirection:'row', justifyContent:'space-between',  alignItems:'center'}}>

                          <View style={{flexDirection:'row', gap:scale(10), justifyContent:'center', alignItems:'center'}}>
              <Image source={require('../../images/avatar.png')} style={{width:scale(40), resizeMode:'cover', height:scale(40), borderRadius:10}}/> 
              <View>
                <Text style={{fontSize:scale(9)}}>Testimony Coins</Text>
                <Text style={{fontSize:scale(9), marginTop:scale(5)}}>15</Text>
                </View>
                </View>


               <TouchableOpacity activeOpacity={0.7}>
                    <Text style={{fontSize:scale(10), color:'blue'}}>Buy More</Text>


               </TouchableOpacity>

               


                  </View>

                </View>


              
       <View style={{marginTop:scale(40),backgroundColor:'#218073',  borderRadius:50, width:scale(300), height:scale(40),  flexDirection:'row', alignItems:'center', gap:scale(10), paddingHorizontal:scale(10)}}>


        

               <View style={{flexDirection:'row', gap:scale(30), justifyContent:'space-between', alignItems:'center'}}>
               <View style={{flexDirection:'row', alignItems:'center', gap:10  }}>
               
                   <Text style={{fontWeight:600, paddingHorizontal:scale(10), color:'whitesmoke', fontSize:scale(9)}}>Do you want to Share your Testimony Live?</Text>
               
               </View>
          

              <View style={{flexDirection:'row', alignItems:'center'}}>

              <View style={{borderWidth:1, borderColor:'black', height:scale(40), width:scale(1)}}></View>

     
              </View>


               <TouchableOpacity activeOpacity={0.6}>
                <Text style={{color:'white', fontSize:scale(9)}}>Request</Text>
              </TouchableOpacity>

               
               </View>

      </View>
              </View>}






            {active === 'prayer' &&

           <View style={{paddingHorizontal:scale(20), justifyContent:'center', alignItems:'center', marginTop:scale(80)}}>

              <Text style={{fontSize:scale(10), paddingHorizontal:scale(15),  fontWeight:500}}>DayStar can show your Prayer Request on their Live Stream.</Text>

           
              
              <View style={{marginTop:scale(40)}}>

                   <SafeAreaView  style={{borderBottomColor: '#000',  width:scale(300), borderRadius:15, height:scale(150), borderWidth: 1,}}>
              
              <TextInput
                  type="text"
                   editable
                  multiline
                numberOfLines={6}
               maxLength={200}
                 style={{padding:scale(10), }}
                    onChangeText={text => setTestimony(text)}
                    value={testimony}
                    placeholder='Write your Prayer Request...'
                  />
                  </SafeAreaView>
               
                  <Icon5 name="send"  style={{position:'absolute', right:scale(20), bottom:scale(15)}} size={scale(17)}  />
              
              </View>





      
              </View>}




                </View> }













{liveStream &&

<View style={{backgroundColor: 'rgba(156, 153, 153, 0.9)', flex:1,   }}>

  <View style={{ backgroundColor:'white', zIndex:-1,}}>

  

  <View style={{ flexDirection:'row',flexWrap:'wrap', marginTop:scale(10),  width:scale(370), paddingHorizontal:scale(10)  }}>

    {TrendingData && TrendingData.map((item)=>(

        <View key={item?.id}  style={{display:'flex',  }}>

          <View style={{flexDirection:'row', paddingHorizontal:scale(5), paddingVertical:scale(5)}}>
           <Image source={{uri:item.image}}  style={{width:scale(100), borderRadius:5,   height:scale(70),}}/>
           </View>


      </View>


    ))}


    
    {TrendingData && TrendingData.map((item)=>(

        <View key={item?.id}  style={{display:'flex',  }}>

          <View style={{flexDirection:'row', paddingHorizontal:scale(5), paddingVertical:scale(5)}}>
           <Image source={{uri:item.image}} style={{width:scale(100),borderRadius:5,  height:scale(70),}}/>
           </View>


      </View>


    ))}

        
    {TrendingData && TrendingData.map((item)=>(

        <View key={item?.id}  style={{display:'flex',  }}>

          <View style={{flexDirection:'row', paddingHorizontal:scale(5), paddingVertical:scale(5)}}>
           <Image source={{uri:item.image}} style={{width:scale(100), borderRadius:5, height:scale(70),}}/>
           </View>


      </View>


    ))}



    
        
    {TrendingData && TrendingData.map((item)=>(

        <View key={item?.id}  style={{display:'flex',  }}>

          <View style={{flexDirection:'row', paddingHorizontal:scale(5), paddingVertical:scale(5)}}>
           <Image source={{uri:item.image}} style={{width:scale(100), borderRadius:5, height:scale(70),}}/>
           </View>


      </View>


    ))}





    
  

    </View>

    </View>



            <View style={{ marginTop:scale(30), position:'absolute', right:scale(10),  paddingHorizontal:scale(25),  alignItems:'center' }}>
                
                 <TouchableOpacity onPress={()=>setModalVisible(false)}>
                      <Text style={{}} >
                             <Icon4 name="x" size={scale(25)} color='black'/>
                           </Text>
                   </TouchableOpacity>

             </View> 


       

            <View style={{position:'absolute', top:scale(300), width:scale(350),   alignItems:'center' }}>

             <Text style={{fontWeight:800, color:'#2B04DB', alignItems:'center', textAlign:'center',  fontSize:scale(20)}}>End Of Live Stream</Text>
             <Text style={{fontWeight:800, color:'black',  fontSize:scale(15), marginTop:scale(5)}}>Thank you for Worshipping With Us!</Text>
             <Text style={{marginTop:scale(20), fontSize:scale(13), fontWeight:700}}>Stay connected, keep growing, and share the </Text>
             <Text style={{marginTop:scale(3), fontSize:scale(13), fontWeight:700}}>experience with others. </Text>



       <TouchableOpacity  activeOpacity={0.6}>
     <View style={{flexDirection:'row', marginTop:scale(30),  gap:scale(10),  alignItems:'center' }}>
                <Text style={{fontSize:scale(13), color:'#218073', fontWeight:600}}>Join other Live stream</Text>
                      <Text style={{}} >
                             <Icon2 name="arrow-forward-ios" size={scale(17)} color='#218073'/>
                           </Text>
             </View> 
              </TouchableOpacity>







               
      <View style={{justifyContent:'center', marginTop:scale(30), alignItems:'center'}}>

            <TouchableOpacity activeOpacity={0.7}  >
                    <View style={{   height: scale(45),width:scale(300),backgroundColor: '#2B04DB', borderWidth:1,borderColor: 'gray', borderRadius:50, justifyContent:'center',textAlign:'center', alignItems:'center'}} >
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Share a Testimony</Text>
                                            </View>
                                            </TouchableOpacity>




                                             <TouchableOpacity activeOpacity={0.7} >
                    <View style={{ marginTop:scale(20),  height: scale(45),width:scale(300),backgroundColor: 'transparent', borderWidth:1,borderColor: '#2B04DB', borderRadius:50, justifyContent:'center',textAlign:'center', alignItems:'center'}} >
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Support Worsship</Text>
                                            </View>
                                            </TouchableOpacity>




                                         </View> 


            </View> 
          


  

  
</View>


}

          
             
          
          </View>
          
        </Modal>
      
      </SafeAreaView>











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

       


     {comment &&
            <View>   
            <View >
              
                     <TouchableOpacity onPress={()=>setShow(false)}>
                      <Text style={{position:'absolute', right:scale(20), top:scale(10)}}>
                             <Icon4 name="x" size={scale(20)} color='black' />
                           </Text>
                   </TouchableOpacity>


                   <View style={{marginTop:scale(50),flexDirection:'row', gap:scale(100), justifyContent:'center', alignItems:'center' }}>
                    <TouchableOpacity activeOpacity={0.5} onPress={()=>setActive('prayer')}>
                              <Text style={{color:active ==='prayer' ? '#218073' :'black', fontSize:scale(13), fontWeight:600,  alignItems:'center', justifyContent:'center', textAlign:'center' }}>Prayer</Text>
                              {active === 'prayer' &&
                              <View style={{borderWidth:1, borderColor:active ==='prayer' ? '#218073' :'black', width:scale(70),marginTop:scale(8) }}></View>} 
                      
                    </TouchableOpacity>


                       <TouchableOpacity activeOpacity={0.5} onPress={()=>setActive('testimony')}>
                              <Text style={{color:active ==='testimony' ? '#218073' :'black', alignItems:'center', fontSize:scale(13), fontWeight:600, justifyContent:'center', textAlign:'center' }}>Testimony</Text>
                              {active === 'testimony' &&
                              <View style={{borderWidth:1, borderColor:active ==='testimony' ? '#218073' :'black', width:scale(80),marginTop:scale(8) }}></View>} 
                      
                    </TouchableOpacity>
                  
                    </View>




            </View>



  {active === 'testimony' &&

            <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(40)}}>

              <Text style={{fontSize:scale(10),  fontWeight:500}}>DayStar can show your Testimony on their Live Stream.</Text>

              
              <View style={{marginTop:scale(20)}}>
              
              <TextInput
                  type="text"
                  placeholder= 'Write your Testimony'
                  style={styles.input2}
                    onChangeText={text => setTestimony(text)}
                    value={testimony}
                  />
               
                  <Icon5 name="send"  style={{position:'absolute', right:scale(20), top:scale(13)}} size={scale(15)}  />
              
              </View>




              <View style={{width:scale(300), elevation:5, backgroundColor:'whitesmoke', borderColor:'gray', borderWidth:0.3,  borderRadius:20, marginTop:scale(20), height:scale(80),}}>

                        <View style={{marginTop:scale(20), paddingHorizontal:scale(15), flexDirection:'row', justifyContent:'space-between',  alignItems:'center'}}>

                          <View style={{flexDirection:'row', gap:scale(10), justifyContent:'center', alignItems:'center'}}>
              <Image source={require('../images/avatar.png')} style={{width:scale(40), resizeMode:'cover', height:scale(40), borderRadius:10}}/> 
              <View>
                <Text style={{fontSize:scale(9)}}>Testimony Coins</Text>
                <Text style={{fontSize:scale(9), marginTop:scale(5)}}>15</Text>
                </View>
                </View>


               <TouchableOpacity activeOpacity={0.7}>
                    <Text style={{fontSize:scale(10), color:'blue'}}>Buy More</Text>


               </TouchableOpacity>

               


                  </View>

                </View>


              
       <View style={{marginTop:scale(40),backgroundColor:'#218073',  borderRadius:50, width:scale(300), height:scale(40),  flexDirection:'row', alignItems:'center', gap:scale(10), paddingHorizontal:scale(10)}}>


        

               <View style={{flexDirection:'row', gap:scale(40), justifyContent:'space-between', alignItems:'center'}}>
               <View style={{flexDirection:'row', alignItems:'center', gap:10  }}>
               
                   <Text style={{fontWeight:600, paddingHorizontal:scale(10), color:'whitesmoke', fontSize:scale(9)}}>Do you want to Share your Testimony Live?</Text>
               
               </View>
          

              <View style={{flexDirection:'row', gap:scale(20), alignItems:'center'}}>

              <View style={{borderWidth:1, borderColor:'black', height:scale(40), width:scale(1)}}></View>

      <TouchableOpacity activeOpacity={0.6}>
                <Text style={{color:'white', fontSize:scale(9)}}>Request</Text>
              </TouchableOpacity>
              
              
              </View>

               
               </View>

      </View>
              </View>}






            {active === 'prayer' &&

           <View style={{paddingHorizontal:scale(20), justifyContent:'center', alignItems:'center', marginTop:scale(60)}}>

              <Text style={{fontSize:scale(10), paddingHorizontal:scale(15),  fontWeight:500}}>DayStar can show your Prayer Request on their Live Stream.</Text>

              
              <View style={{marginTop:scale(20)}}>
              
              <TextInput
                  type="text"
                  placeholder= 'Write your Prayer Request ...'
                  style={styles.input2}
                    onChangeText={text => setTestimony(text)}
                    value={testimony}
                  />
               
                  <Icon5 name="send"  style={{position:'absolute', right:scale(20), top:scale(13)}} size={scale(15)}  />
              
              </View>





      
              </View>}




                </View> }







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







{liveStream &&

<View>

               <View style={{flexDirection:'row', paddingHorizontal:scale(25), justifyContent:'space-between', alignItems:'center' }}>
                
                <Text style={{fontSize:scale(15), fontWeight:600}}>End Live Stream</Text>

                 <TouchableOpacity onPress={()=>setShow(false)}>
                      <Text style={{}} onPress={()=>setShow(false)}>
                             <Icon4 name="x" size={scale(20)} color='black' onPress={()=>setShow(false)} />
                           </Text>
                   </TouchableOpacity>

             </View>

            <View style={{ paddingHorizontal:scale(25),  marginTop:scale(70), alignItems:'center' }}>

             <Text style={{fontWeight:600, color:'#2B04DB'}}>Are you sure you want to leave the live stream?</Text>
             <Text style={{marginTop:scale(30), fontSize:scale(10), fontWeight:500}}>You’ll be able to rejoin it again even if you decide to leave it now.</Text>

            </View>






            
                 <View style={{justifyContent:'center', marginTop:scale(70), alignItems:'center'}}>

                                <TouchableOpacity activeOpacity={0.7} onPress={LeaveLiveStream} >
                                          <View style={{   height: scale(40),
                                                           width:scale(200),
                                                           backgroundColor: '#2B04DB',
                                                             borderWidth:1,
                                                           borderColor: 'gray',
                                                         borderRadius:50,
                                                         justifyContent:'center',
                                                          textAlign:'center',
                                                        alignItems:'center'}} >
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Leave</Text>
                                            </View>
                                            </TouchableOpacity>
                                         </View>









                          <View style={{justifyContent:'center', marginTop:scale(40), alignItems:'center'}}>

                                              <TouchableOpacity activeOpacity={0.7}   onPress={()=>setShow(false)}>
                                          <View style={{   height: scale(40),
                                                           width:scale(200),
                                                           backgroundColor: 'transparent',
                                                             borderWidth:0.3,
                                                           borderColor: '#2B04DB',
                                                         borderRadius:50,
                                                         justifyContent:'center',
                                                          textAlign:'center',
                                                        alignItems:'center'}} >
                                       
                                              <Text style={{fontSize:scale(13), fontWeight:'bold', color:'#2B04DB' }}>Cancel</Text>
                                            </View>
                                            </TouchableOpacity>
                        </View>
            







</View>


}











        </BottomSheetScrollView>
    



      </BottomSheet>

} */}




          <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>




{!join &&

<View>



            {/* image card start */}

            <View style={{justifyContent:'center', alignItems:'center'}}>


              <View style={{marginTop:scale(260), height:scale(330), width:scale(280),      backgroundColor:'#052645', justifyContent:'center',  }}>
   <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'}}  style={{height:scale(200), position:'absolute', top:0,   width:scale(280), justifyContent:'center', alignItems:'center', }}/>

      <View style={{marginTop:scale(200), paddingHorizontal:scale(10)}}>
        <Text style={{color:'whitesmoke', fontWeight:600}}>Verified</Text>
      </View>


         <View style={{ marginTop:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', paddingHorizontal:scale(10)}}>
          <View>
              <Text style={{color:'whitesmoke', fontSize:scale(14), fontWeight:600}}>{item.name} , Ibadan</Text>
              <Text style={{color:'whitesmoke', marginTop:scale(2), fontSize:scale(10), fontWeight:300}}>124,6789  viewers monthly</Text>

          </View>
      



           <TouchableOpacity activeOpacity={0.7}>

                        <View style={{  position:'absolute', top:scale(-70), right:scale(5),  backgroundColor:'white', borderRadius:50, width:scale(35), height:scale(35), justifyContent:'center', alignItems:'center'  }}>
                           <Icon2 name="arrow-forward-ios" size={scale(15)}  color='black' />
                           </View>

                   </TouchableOpacity>
      </View>

   

      <View style={{paddingHorizontal:scale(10), width:scale(250), marginTop:scale(10)}}>
        <Text style={{fontSize:scale(8), color:'white'}}>lzbxVlEkdEVX6KJV9EibaKu45QDDKzkKqlIdq1ixkiOtorEmiYtqWEURJ0JPKIl7e0pLVrCK4hPusad2aRU9qzbxVlEkdEVX6KJV9EibaKu45QDDKzkKqEURJ0JPKIl7e0pLVrCK4hPusad2aRU9qzbxVlEkdEVX6KJV9EibaKu45QDDKzkKq</Text>
      </View>

           

</View>

            </View>

            {/* image card end */}


          


            {/* popular start */}


            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:scale(20), paddingHorizontal:scale(5)}}>
              <Text style={{fontWeight:500, fontSize:scale(14)}}>Popular</Text>


         <TouchableOpacity activeOpacity={0.7}>
           <View style={{borderColor:'black', borderWidth:1, width:scale(70), height:scale(30), borderRadius:50, justifyContent:'center', alignItems:'center'}}>
                <Text style={{fontSize:scale(11)}}>More</Text>
              </View>

          </TouchableOpacity>
             
            </View>



  {/* each item start */}


            <View style={{paddingHorizontal:scale(5), alignItems:'center', flexDirection:'row', justifyContent:'space-between', marginTop:scale(15)}}>

              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(15)}}>
                <Image source={{uri:item.image}} style={{width:scale(50), borderRadius:10, height:scale(50)}}/>

                <View>
                  <Text style={{fontWeight:600, fontSize:scale(10)}}>{item.name}</Text>
                  <Text style={{marginTop:scale(3), fontWeight:600, fontSize:scale(10)}}>{item.title}</Text>

                </View>
              </View>



                <View >

             <TouchableOpacity activeOpacity={0.7} >
                 <Text><Icon name="dots-vertical" color="black" size={scale(22)}/></Text>
        
             </TouchableOpacity>

        </View>



            </View>




            
            <View style={{paddingHorizontal:scale(5), alignItems:'center', flexDirection:'row', justifyContent:'space-between', marginTop:scale(15)}}>

              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(15)}}>
                <Image source={{uri:item.image}} style={{width:scale(50), borderRadius:10, height:scale(50)}}/>

                <View>
                  <Text style={{fontWeight:600, fontSize:scale(10)}}>{item.name}</Text>
                  <Text style={{marginTop:scale(3), fontWeight:600, fontSize:scale(10)}}>{item.title}</Text>

                </View>
              </View>



                <View >

             <TouchableOpacity activeOpacity={0.7} >
                 <Text><Icon name="dots-vertical" color="black" size={scale(22)}/></Text>
        
             </TouchableOpacity>

        </View>



            </View>



            
            <View style={{paddingHorizontal:scale(5), alignItems:'center', flexDirection:'row', justifyContent:'space-between', marginTop:scale(15)}}>

              <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', gap:scale(15)}}>
                <Image source={{uri:item.image}} style={{width:scale(50), borderRadius:10, height:scale(50)}}/>

                <View>
                  <Text style={{fontWeight:600, fontSize:scale(10)}}>{item.name}</Text>
                  <Text style={{marginTop:scale(3), fontWeight:600, fontSize:scale(10)}}>{item.title}</Text>

                </View>
              </View>



                <View >

             <TouchableOpacity activeOpacity={0.7} >
                 <Text><Icon name="dots-vertical" color="black" size={scale(22)}/></Text>
        
             </TouchableOpacity>

        </View>



            </View>







    {/* each item stop */}







           {/* popular end */}





   {/* similar Live stream start */}

     <View style={{marginTop:scale(25), paddingHorizontal:scale(5)}}>
    
             <Text style={{fontWeight:700, fontSize:scale(14)}} >Similar Live Stream</Text>



             <View style={{marginTop:scale(10)}}>

            
                       <FlatList 
                             horizontal
                             showsHorizontalScrollIndicator={false} 
                             data={TrendingData}
                              renderItem={({item})=> <Trending item={item}
                              keyExtractor={(item) => item.id}
                              />}
                              />

                               </View>


      </View>


      {/* similar live stream end */}








         {/* similar churches start */}

     <View style={{marginTop:scale(25), paddingHorizontal:scale(5)}}>
    
             <Text style={{fontWeight:700, fontSize:scale(14)}} >Similar Churches</Text>



             <View style={{marginTop:scale(10)}}>

            
                       <FlatList 
                             horizontal
                             showsHorizontalScrollIndicator={false} 
                             data={TrendingData}
                              renderItem={({item})=> <Similar item={item}
                              keyExtractor={(item) => item.id}
                              />}
                              />

                               </View>


      </View>


      {/* similar churches end */}







</View>

}




            </ScrollView>


      </View>


      <View style={{backgroundColor:'whitesmoke', height:scale(45),}}>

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
        height: scale(35),
        padding: 10,
        width:scale(300),
        borderRadius:12,
        borderWidth: 0.6,
       
      },


   contentContainer: {
   // flex: 1,
   // padding: 14
   
    
  //  alignItems: 'center',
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
      fontSize: scale(10),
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
      marginRight: 8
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
    marginTop:scale(150),
    marginHorizontal: 10,
    paddingHorizontal:5

   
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


export default Details