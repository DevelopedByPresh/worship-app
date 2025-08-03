




import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'


import { useIsFocused } from '@react-navigation/native';

import { useNavigation } from '@react-navigation/native';

import { View, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import { useEvent } from 'expo';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome5'
import Icon5 from 'react-native-vector-icons/FontAwesome'
import Icon6 from 'react-native-vector-icons/FontAwesome6'
import { LinearGradient } from 'expo-linear-gradient';
import SelectDropdown from 'react-native-select-dropdown'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { useVideoPlayer, VideoView } from 'expo-video';

import { TrendingData, ClipsData, EmojiData } from "../data"


import { MoreOrLess } from "@rntext/more-or-less";

import CalendarPicker from "react-native-calendar-picker";






const CategoryCheckBox = ({ label, isChecked, onCheck }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>

      {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
      <Text style={{ fontSize: scale(8), fontWeight: 900, color: isChecked ? 'white' : 'black' }}>{label}</Text>
    </View>

  </TouchableOpacity>
);








const Step1 = ({ onPrevious, onNext, category, setDate, selectedCategory, handleCheckCategory, selectedDate, OndateChange,  setModalVisible,  }) => (



  <View style={{ marginTop: scale(30), }}>


    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(20), justifyContent: 'space-between' }}>

      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(2) }}>
          <Icon2 name="arrow-back-ios" color="black" size={scale(17)} />
          <Text style={{ fontWeight: 700, fontSize: scale(14) }} >RSVP</Text>
        </View>
      </TouchableOpacity>


      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon6 name="x" size={scale(25)} />
        </Text>

      </TouchableOpacity>
    </View>



      <View style={{ paddingHorizontal: scale(20), marginTop: scale(30) }}>
          <Text style={{ fontSize: scale(15), fontWeight: 800 }}>Hi Blessing!</Text>
          <Text style={{ marginTop: scale(5), fontWeight: 500, fontSize: scale(10) }}>Will you be going for the Event?</Text>
        </View>
    







    <View style={{ marginTop: scale(60), }}>
      <CalendarPicker onDateChange={OndateChange}
        selectedDayColor='#2B04DB'
        selectedDayTextColor='white'
        nextTitle={<Icon2 name="arrow-forward-ios" color="black" size={scale(17)} />}
        previousTitle={<Icon2 name="arrow-back-ios" color="black" size={scale(17)} />}
        previousTitleStyle={{ paddingHorizontal: scale(20) }}
        nextTitleStyle={{ paddingHorizontal: scale(20) }}
        width='320'

      />


    </View>










        <View style={{  marginTop: scale(20), paddingHorizontal:scale(20) }}>

            <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
                <View style={{
                    height: scale(35),
                    width: scale(120),
                    backgroundColor: '#126f64ff',
                    borderWidth: 0.3,
                    borderColor: 'gray',
                    borderRadius: 10,
                    justifyContent: 'center',
                    textAlign: 'center',
                    alignItems: 'center'
                }} onPress={onNext}>

                    <Text style={{ fontSize: scale(13), fontWeight: 'bold', color: 'white' }}>9:00 - 11:00 pm</Text>
                </View>
            </TouchableOpacity>

        </View>




        
        
        
              <View style={{ flexDirection: 'row', marginTop:scale(30), justifyContent: 'space-between', flexWrap: 'wrap', gap: scale(5), alignSelf: 'center', alignItems: 'center' }}>
                {category.map((option) => (
                  <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheckCategory(option)} key={option}  >
        
                    <View key={option}
        
                      style={{
                        height: scale(30),
                        width: scale(97),
                        backgroundColor: selectedCategory === option ? '#2B04DB' : 'transparent',
                        marginTop: scale(10),
                        borderWidth: 0.7,
                        borderColor: selectedCategory === option ? '#2B04DB' : 'gray',
                        borderRadius: 10,
                        justifyContent: 'center',
                        // paddingLeft:scale(20),
                        textAlign: 'center',
                        alignItems: 'center',
                        flexDirection: 'row',
                        // marginRight:scale(10)
        
                      }}
        
                      onPress={() => handleCheckCategory(option)} >
                      <CategoryCheckBox
                        key={option}
                        label={option}
                        isChecked={selectedCategory === option}
                        onCheck={() => handleCheckCategory(option)}
                      />
                    </View>
        
                  </TouchableOpacity>
        
        
                ))}
        
        
        
        
              </View>



{/* 

    <View style={{ justifyContent: 'center', marginTop: scale(80), alignItems: 'center' }}>

      <TouchableOpacity activeOpacity={0.7} onPress={onNext}>
        <View style={styles.btn2} onPress={onNext}>

          <Text style={{ fontSize: scale(13), fontWeight: 'bold', color: 'white' }}>Next</Text>
        </View>
      </TouchableOpacity>

    </View> */}



         
     















  </View>
);


















const Step2 = ({ onPrevious, onNext, category, setDate, selectedCategory, GoToEvent, handleCheckCategory, selectedDate, OndateChange,  setModalVisible,  }) => (



  <View style={{ marginTop: scale(30), }}>


    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(20), justifyContent: 'space-between' }}>

      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(2) }}>
          <Icon2 name="arrow-back-ios" color="black" size={scale(17)} />
          <Text style={{ fontWeight: 700, fontSize: scale(14) }} >RSVP Confirmed</Text>
        </View>
      </TouchableOpacity>


      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text>
          <Icon6 name="x" size={scale(25)} />
        </Text>

      </TouchableOpacity>
    </View>



      <View style={{ paddingHorizontal: scale(20), marginTop: scale(200), justifyContent:'center', alignItems:'center' }}>
          <Text style={{ marginTop: scale(5), width:scale(290), fontWeight: 500, fontSize: scale(13) }}>Your RSVP to the Pray for the World Special Conference has been confirmed and will be added to your calendar</Text>
        </View>
    









    <View style={{ justifyContent: 'center', marginTop: scale(80), alignItems: 'center' }}>

      <TouchableOpacity activeOpacity={0.7} onPress={GoToEvent}>
        <View style={styles.btn2} onPress={onNext}>

          <Text style={{ fontSize: scale(13), fontWeight: 'bold', color: 'white' }}>Okay</Text>
        </View>
      </TouchableOpacity>

    </View> 



         
     















  </View>
);





const steps = [Step1, Step2 ];





const EventDetails = ({ route }) => {
    const item = route.params
    const sheetRef = useRef(null);
    const isFocused = useIsFocused();



    const navigation = useNavigation();


  const [currentStep, setCurrentStep] = useState(0);
  const CurrentStepComponent = steps[currentStep];

 const [selectedCategory, setSelectedCategory] = useState("Going");

    const [modalVisible, setModalVisible] = useState(false);

      const [date, setDate] = useState(null)


        const selectedDate = date ? date.toString() : "";

        const category = ['Going', 'Maybe', 'Not Going'];



      



    const dataa = ['RCCG', 'Lagos', 'Worship', 'English', 'Connect', 'Other', 'Watch']


    
  const OndateChange = (pickedDate) => {
    setDate(pickedDate)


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



   const handleCheckCategory = (option) => {
    setSelectedCategory(option === selectedCategory ? null : option);

    setTimeout(()=>{
            handleNext()

    },300)


  };



  const GoToEvent=()=>{
    setModalVisible(false)
    navigation.navigate('EventCalendar')
  }





  






    const ShowDrawer = () => {
    setModalVisible(true)
   



  }











    const Clips = ({ item }) => {

        return (

            <View style={{ paddingHorizontal: scale(3) }}>




                <TouchableOpacity activeOpacity={0.7}>
                    <View style={{ height: scale(100), width: scale(270), flexDirection: 'row', borderRadius: scale(10), backgroundColor: 'white', }}>



                        <View style={{ marginRight: scale(10), paddingHorizontal: scale(10), paddingVertical: scale(10) }} >
                            <Image source={{ uri: item?.image }} style={{ width: scale(90), resizeMode: 'cover', borderRadius: 10, height: scale(80), }} />
                        </View>



                        <View>
                            <Text style={{ fontWeight: 900, marginTop: scale(10), fontSize: scale(10), width: scale(130) }}>Holyghost Dance party at the top of the town - 2025</Text>

                            <Text style={{ fontWeight: 400, fontSize: scale(11), marginTop: scale(5), }}>Thur 26 May, 10pm</Text>


                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: scale(10), gap: scale(13) }}>


                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(8), }}>
                                    <Icon2 name="location-pin" style={{ color: 'gray' }} size={scale(12)} />
                                    <Text style={{ fontWeight: 400, fontSize: scale(11) }}>Worsship</Text>
                                </View>

                                <TouchableOpacity onPress={ShowDrawer}>
                                      <View style={{ borderRadius: 50, backgroundColor: 'gray', width: scale(60), justifyContent: 'center', alignItems: 'center', height: scale(20) }}>
                                    <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(9) }}>RSVP</Text>
                                </View>

                                </TouchableOpacity>

                              

                            </View>




                        </View>



                    </View>
                </TouchableOpacity>



            </View>





        )
    }























    const Choose = ({ item }) => {

        return (

            <View style={{ paddingHorizontal: scale(10), marginTop: scale(13) }}>


                <TouchableOpacity activeOpacity={0.7} >

                    <View style={{ justifyContent: 'center', height: scale(30), borderWidth: 1, borderColor: '#8e8c8cff', alignItems: 'center', backgroundColor: '#FFFFFF14', width: scale(80), borderRadius: 50 }} >
                        <Text style={{ color: 'white', fontWeight: 800, fontSize: scale(9) }}>{item}</Text>
                    </View>

                </TouchableOpacity>
            </View>





        )
    }































    return (




        <View style={{ flex: 1 }}>

            <StatusBar style="light" />

            <View style={styles.container}>



                <ImageBackground source={item?.image} style={{ height: scale(350), zIndex: 999 }}>

                    <View style={{ marginTop: scale(40) }}>


                        <View style={{ flexDirection: 'row', paddingHorizontal: scale(20), gap: scale(10), alignItems: 'center' }}>



                            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Event')}>
                                <Icon2 name="arrow-back-ios" color="white" size={scale(20)} />
                            </TouchableOpacity>


                            <View style={{ flexDirection: 'row', paddingHorizontal: scale(10), alignItems: 'center', gap: scale(7) }}>
                                <Text style={{ fontWeight: 800, fontSize: scale(13), color: 'white' }}>Vertical Card | Church</Text>

                            </View>


                        </View>




                    </View>




                    <View style={{ backgroundColor: 'rgba(149, 4, 111, 0.5)', height: scale(150), position: 'absolute', bottom: scale(0) }}>



                        <View style={{ flexDirection: 'row', paddingHorizontal: scale(10), marginTop: scale(5), justifyContent: 'space-between', }}>

                            <View style={{ paddingHorizontal: scale(10) }}>
                                <Text style={{ color: 'white', fontWeight: 800, fontSize: scale(14) }}>{item?.name}</Text>
                                <Text style={{ color: 'white', fontWeight: 800, marginTop: scale(3), fontSize: scale(10) }}>{item?.time}</Text>
                            </View>


                            <View style={{ paddingHorizontal: scale(5) }}>
                                <TouchableOpacity activeOpacity={0.7} >
                                    <Text><Icon name="dots-vertical" color="white" size={scale(20)} /></Text>
                                </TouchableOpacity>
                            </View>


                        </View>


                        <View style={{ zIndex: 999, flexDirection: 'row', marginTop: scale(10), paddingHorizontal: scale(10), gap: scale(20), display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>

                            <TouchableOpacity activeOpacity={0.7} onPress={ShowDrawer} >
                                <View style={styles.btn}>
                                    <Text style={{ fontSize: scale(11), fontWeight: 'bold', color: 'white' }}>RSVP</Text>
                                </View>
                            </TouchableOpacity>


                            <TouchableOpacity activeOpacity={0.7}>

                                <View style={{ backgroundColor: '#FFFFFF14', borderColor: 'white', borderWidth: 0.7, borderRadius: 50, width: scale(35), height: scale(35), justifyContent: 'center', alignItems: 'center' }}>
                                    <Icon name="calendar-blank-outline" size={scale(15)} color='white' />
                                </View>

                            </TouchableOpacity>


                            <TouchableOpacity activeOpacity={0.7}>

                                <View style={{ backgroundColor: 'white', borderRadius: 50, width: scale(35), height: scale(35), justifyContent: 'center', alignItems: 'center' }}>
                                    <Icon5 name="heart" size={scale(15)} color='#2B04DB' />
                                </View>

                            </TouchableOpacity>





                        </View>



                        <View style={{ zIndex: 999, marginTop: scale(5) }}>

                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                data={dataa}
                                renderItem={({ item }) => <Choose item={item}
                                    keyExtractor={(item) => item}
                                />}
                            />


                        </View>
                    </View>




                </ImageBackground>


            </View>





        
            <Modal
              animationType="slide"
              //  transparent={true}
              visible={modalVisible}>
              <View style={styles.centeredView}>


           

                  <View >

                    <View style={{}}>

                      <CurrentStepComponent

                        onNext={handleNext}
                        onPrevious={handlePrevious}

                               date = {date}
                              setDate = {date}
                              OndateChange ={OndateChange}
                              selectedDate={selectedDate}
                              modalVisible={modalVisible}
                              setModalVisible={setModalVisible}
                              category={category}
                              handleCheckCategory={handleCheckCategory}
                              selectedCategory={selectedCategory}
                             GoToEvent={GoToEvent}

                       



                      />


                    </View>


                  </View>
                




              </View>

            </Modal>

 


        




















            <ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>




         


                <View style={{ marginTop: scale(100), paddingHorizontal: scale(20) }}>


                    {/* image card start */}

                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>


                        <View style={{ paddingHorizontal: scale(8), marginTop: scale(260), height: scale(430), width: scale(300), backgroundColor: '#052645', }}>


                            <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU' }} style={{ height: scale(200), position: 'absolute', top: 0, width: scale(300), justifyContent: 'center', alignItems: 'center', }} />

                            <View style={{ position: 'absolute', top: scale(190), paddingHorizontal: scale(10) }}>

                                <Text style={{ color: 'gray', fontSize: scale(13), fontWeight: 600 }}>Verified</Text>





                                <View style={{ marginTop: scale(10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10) }}>


                                        <TouchableOpacity activeOpacity={0.7}>

                                            <View style={{ backgroundColor: 'black', borderRadius: 10, width: scale(35), height: scale(35), justifyContent: 'center', alignItems: 'center' }}>
                                                <Icon4 name="crutch" size={scale(15)} color='white' />
                                            </View>

                                        </TouchableOpacity>

                                        <View>

                                            <Text style={{ color: 'gray', fontSize: scale(12), fontWeight: 600 }}>Powered/Hosted by</Text>
                                            <Text style={{ color: 'whitesmoke', marginTop: scale(2), fontSize: scale(13), fontWeight: 800 }}>HOTR, Lagos</Text>

                                        </View>

                                    </View>


                                    <TouchableOpacity activeOpacity={0.7}>

                                        <View style={{ backgroundColor: '#FFFFFF29', borderRadius: 50, width: scale(45), height: scale(45), justifyContent: 'center', alignItems: 'center' }}>
                                            <Icon2 name="arrow-forward-ios" size={scale(15)} color='white' />
                                        </View>

                                    </TouchableOpacity>
                                </View>


                                <View style={{ flexDirection: 'row', paddingHorizontal: scale(5), gap: scale(120), alignItems: 'center', marginTop: scale(10), }}>

                                    <View style={{}}>
                                        <Image
                                            source={require("../../images/event.png")}
                                            style={[styles.image, styles.image1]}
                                        />
                                        <Image
                                            source={require("../../images/image6.jpg")}
                                            style={[styles.image, styles.image2]}
                                        />
                                        <Image
                                            source={require("../../images/image3.png")}
                                            style={[styles.image, styles.image3]}
                                        />

                                        <Image
                                            source={require("../../images/event.png")}
                                            style={[styles.image, styles.image4]}
                                        />

                                        <View style={[styles.image, styles.image5]}>
                                            <Text>+ 93</Text>
                                        </View>






                                    </View>


                                    <Text style={{ color: 'white', marginTop: scale(30) }}>Attendees</Text>





                                </View>



                                <View style={{ width: scale(280), marginTop: scale(40) }}>
                                    <Text style={{ fontSize: scale(10), color: 'white' }}>Pray for the world special conference is an interdenominational  prayer conference  in Lagos, Nigeria.
                                        It is well known for its annual musical concert, The Experience (World's Largest Gospel Concert), which features both local and international gospel musicians</Text>
                                </View>

                            </View>











                        </View>



                    </View>

                    {/* image card end */}










                    {/* Clips start */}

                    <View style={{ marginTop: scale(25), }}>
                        <View style={{ flexDirection: 'row', paddingHorizontal: scale(5), justifyContent: 'space-between' }}>
                            <Text style={{ fontWeight: 900, fontSize: scale(14) }}>Based on your interest</Text>

                            <View style={{ flexDirection: 'row', gap: scale(5), alignItems: 'center', justifyContent: 'center' }} >
                                <Text style={{ fontWeight: 700, color: '#2B04DB', fontSize: scale(13) }}>More</Text>
                                <Icon2 name="arrow-forward-ios" style={{ color: '#2B04DB' }} size={scale(15)} />

                            </View>


                        </View>


                        <View style={{ marginTop: scale(13) }}>


                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                data={ClipsData}
                                renderItem={({ item }) => <Clips item={item}
                                    keyExtractor={(item) => item.id}
                                />} />
                        </View>



                        <Text></Text>
                        <Text></Text>




                    </View>





                    <View style={{ marginTop: scale(-10), marginBottom: scale(20) }}>


                        <FlatList
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            data={ClipsData}
                            renderItem={({ item }) => <Clips item={item}
                                keyExtractor={(item) => item.id}
                            />} />









                    </View>

                    {/* clips end */}





                </View>






            </ScrollView>





            <View style={{ backgroundColor: 'whitesmoke', height: scale(40), }}>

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




    
    
      btn2: {
        height: scale(50),
        width: scale(280),
        backgroundColor: '#2B04DB',
        borderWidth: 0.3,
        borderColor: 'gray',
        borderRadius: 50,
        justifyContent: 'center',
        textAlign: 'center',
        alignItems: 'center'
        //elevation:5
    
    
      },
    



    image: {
        width: 40,
        height: 40,
        borderRadius: 25, // For circular images
        position: 'absolute',
        borderWidth: 2,
        borderColor: 'white',
    },
    image1: {
        zIndex: 1, // Appears on top
    },
    image2: {
        left: 20, // Overlaps image1
        zIndex: 2,
    },
    image3: {
        left: 40, // Overlaps image2
        zIndex: 3,
    },


    image4: {
        left: 60, // Overlaps image2
        zIndex: 4,
    },



    image5: {
        left: 80, // Overlaps image2
        zIndex: 5,
        backgroundColor: 'white',
        borderRadius: 50,
        width: scale(35),
        height: scale(35),
        justifyContent: 'center',
        alignItems: 'center'
    },



















    btn: {



        height: scale(30),
        width: scale(150),
        backgroundColor: '#FFFFFF14',
        //   marginTop:scale(30),
        borderWidth: 1,
        borderColor: '#8e8c8cff',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        //  elevation: 15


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


export default EventDetails