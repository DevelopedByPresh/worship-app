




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







const ChurchDetails = () => {


  const navigation = useNavigation();

  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)


  const [showing, setShowing] = useState('All streams')














  return (




    <View style={{ flex: 1 }}>

      <StatusBar style="dark" />

      <View style={styles.container}>


        <View style={{ backgroundColor: 'whitesmoke', height: scale(100) }}>


          <View style={{ marginTop: scale(50), justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(25) }}>

            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Calendar')}>
              <View >
                <Icon2 name="arrow-back-ios" color="black" size={scale(25)} />
              </View>
            </TouchableOpacity>

            <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, margin: 'auto', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontWeight: 700, fontSize: scale(15) }}>Church Details</Text>

            </View>





          </View>



          <View style={{ alignItems: 'center', marginTop: scale(20), paddingHorizontal: scale(10), }}>

























          </View>





        </View>





 {/* image card start */}

          <View style={{ justifyContent: 'center', alignItems: 'center', marginTop:scale(10) }}>


            <View style={{ marginTop: scale(-5), height: scale(330), width: scale(300), backgroundColor: '#052645', justifyContent: 'center', }}>
              <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU' }} style={{ height: scale(200), position: 'absolute', top: 0, width: scale(300), justifyContent: 'center', alignItems: 'center', }} />

              <View style={{ marginTop: scale(200), paddingHorizontal: scale(10) }}>
                <Text style={{ color: 'whitesmoke', fontWeight: 600 }}>Verified</Text>
              </View>


              <View style={{ marginTop: scale(10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: scale(10) }}>
                <View>
                  <Text style={{ color: 'whitesmoke', fontSize: scale(14), fontWeight: 600 }}>HOTR , Ibadan</Text>
                  <Text style={{ color: 'whitesmoke', marginTop: scale(2), fontSize: scale(10), fontWeight: 300 }}>124,6789  viewers monthly</Text>

                </View>




                <TouchableOpacity activeOpacity={0.7}>

                  <View style={{ position: 'absolute', top: scale(-75), right: scale(5), backgroundColor: 'gray', borderRadius: 50, width: scale(35), height: scale(35), justifyContent: 'center', alignItems: 'center' }}>
                    <Icon2 name="arrow-forward-ios" size={scale(15)} color='white' />
                  </View>

                </TouchableOpacity>
              </View>



              <View style={{ paddingHorizontal: scale(10), width: scale(250), marginTop: scale(10) }}>
                <Text style={{ fontSize: scale(8), color: 'white' }}>lzbxVlEkdEVX6KJV9EibaKu45QDDKzkKqlIdq1ixkiOtorEmiYtqWEURJ0JPKIl7e0pLVrCK4hPusad2aRU9qzbxVlEkdEVX6KJV9EibaKu45QDDKzkKqEURJ0JPKIl7e0pLVrCK4hPusad2aRU9qzbxVlEkdEVX6KJV9EibaKu45QDDKzkKq</Text>
              </View>



            </View>

          </View>

          {/* image card end */}









          <View style={{ marginTop: scale(20), flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(25) }}>


            <TouchableOpacity activeOpacity={0.6} onPress={() => setShowing('All streams')}>
              <Text style={{ color: showing === 'All streams' ? "#2B04DB" : 'gray', fontWeight: 600, fontSize: scale(12) }}>All Streams</Text>

              {showing === 'All streams' &&

                <View style={{ borderWidth: 1, position: 'absolute', borderColor: '#2B04DB', width: scale(75), left: scale(-12), top: scale(20) }}></View>}

            </TouchableOpacity>


            <TouchableOpacity activeOpacity={0.6} onPress={() => setShowing('details')}>
              <Text style={{ color: showing === 'details' ? "#2B04DB" : 'gray', fontWeight: 600, fontSize: scale(12) }}>Details</Text>

              {showing === 'details' &&
                <View style={{ borderWidth: 1, borderColor: '#2B04DB', position: 'absolute', width: scale(60), left: scale(-15), top: scale(20) }}></View>}

            </TouchableOpacity>


            <TouchableOpacity activeOpacity={0.6} onPress={() => setShowing('reviews')}>

              <Text style={{ color: showing === 'reviews' ? "#2B04DB" : 'gray', fontWeight: 600, fontSize: scale(12) }} >Reviews</Text>

              {showing === 'reviews' &&
                <View style={{ borderWidth: 1, borderColor: '#2B04DB', position: 'absolute', width: scale(60), left: scale(-13), top: scale(20) }}></View>}

            </TouchableOpacity>




          </View>
          <View style={{ borderWidth: 0.3, paddingHorizontal: scale(25), marginTop: scale(7), borderColor: 'gray' }}></View>













        <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>

         








          {showing === 'All streams' &&
 
 <ScrollView>

            <View>



              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: scale(5), paddingHorizontal: scale(10) }}>
                <Text style={{ fontWeight: 500, fontSize: scale(11) }}>Popular</Text>


                <TouchableOpacity activeOpacity={0.7}>
                  <View style={{ borderColor: 'black', borderWidth: 1, width: scale(50), height: scale(20), borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: scale(9) }}>More</Text>
                  </View>

                </TouchableOpacity>

              </View>





              {/* each item start */}




            <ScrollView>

       

              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 10, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>House on The Rock</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, fontSize: scale(10) }}>sunday service</Text>

                  </View>
                </View>



                <View >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon name="dots-vertical" color="black" size={scale(22)} /></Text>

                  </TouchableOpacity>

                </View>



              </View>





              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(15) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 10, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>House on The Rock</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, fontSize: scale(10) }}>sunday service</Text>

                  </View>
                </View>



                <View >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon name="dots-vertical" color="black" size={scale(22)} /></Text>

                  </TouchableOpacity>

                </View>



              </View>



              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(15) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 10, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>House on The Rock</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, fontSize: scale(10) }}>sunday service</Text>

                  </View>
                </View>



                <View >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon name="dots-vertical" color="black" size={scale(22)} /></Text>

                  </TouchableOpacity>

                </View>



              </View>







              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 10, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>House on The Rock</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, fontSize: scale(10) }}>sunday service</Text>

                  </View>
                </View>



                <View >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon name="dots-vertical" color="black" size={scale(22)} /></Text>

                  </TouchableOpacity>

                </View>



              </View>





              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(15) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 10, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>House on The Rock</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, fontSize: scale(10) }}>sunday service</Text>

                  </View>
                </View>



                <View >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon name="dots-vertical" color="black" size={scale(22)} /></Text>

                  </TouchableOpacity>

                </View>



              </View>



              <View style={{ paddingHorizontal: scale(10), marginBottom:scale(20), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(15) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 10, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>House on The Rock</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, fontSize: scale(10) }}>sunday service</Text>

                  </View>
                </View>



                <View >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon name="dots-vertical" color="black" size={scale(22)} /></Text>

                  </TouchableOpacity>

                </View>



              </View>




              



                   </ScrollView>













              {/* each item stop */}















            </View>

            </ScrollView>
          }








          {showing === 'details' &&

            <View style={{ marginTop: scale(15) }}>
              <View>
                <View style={{ borderWidth: 0.3, borderColor: 'gray', height: scale(50), borderRadius: 10 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10), marginTop: 'auto', marginBottom: 'auto', paddingHorizontal: scale(15), }}>
                    <Icon2 name="location-pin" size={scale(12)} />
                    <Text style={{ fontWeight: 900, fontSize: scale(11) }}>Get Directions</Text>
                  </View>

                </View>
                <View style={{ borderWidth: 0.3, borderColor: 'gray', height: scale(50), borderRadius: 10 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10), marginTop: 'auto', marginBottom: 'auto', paddingHorizontal: scale(15), }}>
                    <Icon2 name="phone" size={scale(12)} />
                    <Text style={{ fontWeight: 900, fontSize: scale(11) }}>07030876654</Text>
                  </View>

                </View>


                <View style={{ borderWidth: 0.3, borderColor: 'gray', height: scale(110), borderRadius: 10 }}>

                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10), marginTop: scale(20), paddingHorizontal: scale(15), }}>
                    <Icon4 name="earth-americas" size={scale(12)} />
                    <Text style={{ fontWeight: 900, fontSize: scale(11) }}>http://houseontherockchurch?</Text>
                  </View>



                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10), marginTop: scale(40), paddingHorizontal: scale(15), }}>

                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10) }}>
                      <Icon3 name="social-instagram" size={scale(12)} />
                      <Icon2 name="facebook" size={scale(12)} />
                      <Icon3 name="social-twitter" size={scale(12)} />

                    </View>

                    <Text style={{ fontWeight: 900, fontSize: scale(11) }}>houseontherockchurch</Text>
                  </View>

                </View>


              </View>



            </View>


          }










          {showing === 'reviews' &&


         <ScrollView>


            <View>



              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: scale(5), paddingHorizontal: scale(10) }}>
                <Text style={{ fontWeight: 500, fontSize: scale(12) }}>Reviews</Text>


                <TouchableOpacity activeOpacity={0.7}>
                  <View style={{ borderColor: 'black', borderWidth: 1, width: scale(50), height: scale(20), borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: scale(9) }}>More</Text>
                  </View>

                </TouchableOpacity>

              </View>





              {/* each item start */}



              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>



              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>
              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>

              
              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>


              
              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>



              
              <View style={{ paddingHorizontal: scale(10), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>


              
              <View style={{ paddingHorizontal: scale(10), marginBottom:scale(20), alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: scale(15) }}>
                  <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU'" }} style={{ width: scale(50), borderRadius: 50, height: scale(50) }} />

                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Tarun kumar</Text>
                    <Text style={{ marginTop: scale(3), fontWeight: 300, width: scale(150), fontSize: scale(9) }}>Amazing! Thanks for amazing worship experience!</Text>

                  </View>
                </View>



                <View style={{ flexDirection: 'row', gap: scale(5) }} >

                  <TouchableOpacity activeOpacity={0.7} >
                    <Text><Icon2 name="star" color="#FFAC20" size={scale(11)} /></Text>


                  </TouchableOpacity>
                  <Text style={{ fontSize: scale(9), }}>4.5</Text>

                </View>



              </View>

























              {/* each item stop */}















            </View>

            </ScrollView>
          }

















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
    height: scale(25),
    width: scale(50),
    backgroundColor: 'transparent',
    borderWidth: 0.3,
    borderColor: 'black',
    borderRadius: 50,
    justifyContent: 'center',
    textAlign: 'center',
    alignItems: 'center'
    //elevation:5


  },






  dropdownButtonStyle: {
    width: scale(280),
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
    width: scale(120),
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
    marginTop: scale(13),
    // marginHorizontal: scale(10),
    paddingHorizontal: scale(20)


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


export default ChurchDetails