




import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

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




























const EventCalendar = () => {


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)

    const data = ['All', 'Events', 'Podcasts', 'Counselling', 'Other', 'Watch']

      const [selectedOption, setSelectedOption] = useState('Events')
    



    const items = [1, 2, 3, 4, 5, 6]




    
      const CheckBox = ({ label, isChecked, onCheck }) => (
        <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
    
            {/* <Icon name={ isChecked ? 'check-circle' : 'radio-button-unchecked'} color={isChecked ?"#2B04DB" : 'gray'} size={scale(20)} /> */}
            <Text style={{ fontSize: scale(9), fontWeight: 900, color: isChecked ? 'white' : '#747583' }}>{label}</Text>
          </View>
    
        </TouchableOpacity>
      );
    
    
    
      const handleCheck = (option) => {
        setSelectedOption(option === selectedOption ? null : option);
      };
    












    return (




        <View style={{ flex: 1 }}>

            <StatusBar style="dark" />

            <View style={styles.container}>


                <View style={{ width: '100%', backgroundColor: 'whitesmoke', height: scale(250) }}>


                    <View style={{ marginTop: scale(50), justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(20) }}>

                        <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Event')}>
                            <View >
                                <Icon2 name="arrow-back-ios" color="black" size={scale(20)} />
                            </View>
                        </TouchableOpacity>


                        <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, margin: 'auto', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontWeight: 700, fontSize: scale(15) }}>Calendar</Text>
                        </View>





                        <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }} >

                            <TouchableOpacity activeOpacity={0.7} >
                                <Icon name="calendar" color="black" size={scale(15)} />
                            </TouchableOpacity>




                            <TouchableOpacity activeOpacity={0.7} >
                                <Text><Icon name="dots-vertical" color="black" size={scale(15)} /></Text>
                            </TouchableOpacity>
                        </View>



                    </View>



                    <View style={{ alignItems: 'center', marginTop: scale(20), paddingHorizontal: scale(10), }}>





                        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} >
                            <View style={{ marginTop: scale(20), paddingHorizontal: scale(10) }}>




                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: scale(15), alignSelf: 'center', alignItems: 'center' }}>
                                    {data.map((option) => (
                                        <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheck(option)} key={option}>

                                            <View key={option}

                                                style={{
                                                    height: scale(30),
                                                    width: scale(85),
                                                    backgroundColor: selectedOption === option ? '#2B04DB' : '#EEEEF0',
                                                    marginTop: scale(15),
                                                    borderWidth: 0.7,
                                                    borderColor: selectedOption === option ? '#2B04DB' : '#747583',
                                                    borderRadius: 50,
                                                    justifyContent: 'center',
                                                    // paddingLeft:scale(20),
                                                    textAlign: 'center',
                                                    alignItems: 'center',
                                                    flexDirection: 'row',

                                                    // marginRight:scale(10)

                                                }}

                                                onPress={() => handleCheck(option)} >
                                                <CheckBox
                                                    key={option}
                                                    label={option}
                                                    isChecked={selectedOption === option}
                                                    onCheck={() => handleCheck(option)}
                                                />
                                            </View>

                                        </TouchableOpacity>


                                    ))}




                                </View>
















                            </View>
                        </ScrollView>



                        <View style={{ paddingHorizontal: scale(10), marginTop: scale(30) }}>

                            <TextInput

                                style={{ borderWidth: 0.3, width: scale(310), height: scale(40), borderRadius: 10, borderColor: 'gray', paddingHorizontal: scale(35) }}
                                placeholder='Search...'


                            />


                            <Icon2 name="search" size={scale(13)} style={{ position: 'absolute', color: 'gray', top: scale(14), left: scale(20) }} />
                            <Icon6 name="sliders-h" size={scale(13)} style={{ position: 'absolute', top: scale(15), right: scale(20) }} />

                        </View>



                    </View>





                </View>







                <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>

                 

                    {items && items.map((item) => (



                        <View style={{ marginTop: scale(10), marginBottom:scale(5) }} key={item}>



                            <TouchableOpacity activeOpacity={0.9}>

                                <View style={{ borderWidth: 0.6, borderRadius: 15, borderColor: 'gray', paddingHorizontal: scale(10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width:scale(310), height: scale(90) }}>


                                    <TouchableOpacity >
                                        <View style={{ flexDirection: 'row', gap: scale(10),  }} >
                                            <Image source={require('../../images/event.png')} style={{ width: scale(60), borderRadius: 10, height: scale(65) }} />
                                            <View>
                                                <Text style={{ fontWeight: 900, fontSize: scale(12), width:scale(170) }}>Pray for the World Special Conference - 2025</Text>
                                                <Text style={{ fontWeight: 400, marginTop: scale(3), fontSize: scale(9) }}>Thur 26 June, 9pm</Text>


                                                 <View style={{ flexDirection: 'row', alignItems:'center', justifyContent:'space-between', marginTop: scale(10), gap: scale(13) }}>


                                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(8), }}>
                                                    <Icon2 name="location-pin" style={{ color: 'gray' }} size={scale(12)} />
                                                    <Text style={{ fontWeight: 400, fontSize: scale(11) }}>Worsship</Text>
                                                </View>



                                                <View style={{ borderRadius: 50, backgroundColor: '#218073', width: scale(60), justifyContent: 'center', alignItems: 'center', height: scale(20) }}>
                                                    <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(9) }}>Going</Text>
                                                </View>

                                            </View>
                                            </View>



                                            
                                           

                                        </View>

                                    </TouchableOpacity>



                                    <TouchableOpacity activeOpacity={0.7} onPress={() => setShowCard(!showCard)}>
                                        <Text><Icon name="dots-vertical" color="black" size={scale(15)} /></Text>
                                    </TouchableOpacity>



                                </View>
                            </TouchableOpacity>


                        </View>


                    ))}




                </ScrollView>


            </View>










            <View style={{ backgroundColor: 'whitesmoke', height: scale(40) }}>

            </View>








        </View>





    )
}







const styles = StyleSheet.create({



    focusedInput: {
        height: scale(40),
        padding: 10,
        width: scale(280),
        borderRadius: 12,
        borderWidth: 0.6,

    },


    contentContainer: {
        // flex: 1,
        // padding: 14


        //  alignItems: 'center',
    },





    btn2: {
        height: scale(50),
        width: scale(270),
        backgroundColor: '#2B04DB',
        borderWidth: 0.3,
        borderColor: 'gray',
        borderRadius: 50,
        justifyContent: 'center',
        textAlign: 'center',
        alignItems: 'center'
        //elevation:5


    },






    dropdownButtonStyle: {
        width: scale(300),
        height: scale(40),
        // backgroundColor: '#E9ECEF',
        marginTop: scale(20),
        borderRadius: 12,
        flexDirection: 'row',
        borderWidth: 0.3,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
    },



    dropdownButtonStyle2: {
        width: scale(10),
        height: scale(45),
        // backgroundColor: '#E9ECEF',
        marginTop: scale(40),
        borderRadius: 10,
        flexDirection: 'row',
        borderWidth: 0.3,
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
        width: scale(300),
        borderRadius: 50,
        borderWidth: 0.4,
    },




    input3: {
        height: scale(45),
        padding: 15,
        width: scale(300),
        borderRadius: 10,
        borderWidth: 0.4,
    },



    input: {
        height: scale(40),
        margin: scale(12),
        borderWidth: 1,
        padding: scale(10),
        width: scale(140),
        borderRadius: 50,
        borderColor: 'gray',
        backgroundColor: 'transparent'



    },


    video: {
        width: '100%',
        height: scale(245),
    },








    btn: {



        height: scale(30),
        width: scale(150),
        backgroundColor: 'transparent',
        //   marginTop:scale(30),
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        elevation: 15


    },




    headerContainer: {
        marginTop: scale(15),
        // marginHorizontal: scale(10),
        paddingHorizontal: scale(20),
      


    },



    animatedBox: {

        backgroundColor: "#100076",
        height: '150%',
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


export default EventCalendar