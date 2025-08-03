


import MenuDrawer from 'react-native-side-drawer'

import { useEvent } from 'expo';

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome'




import { StatusBar } from 'expo-status-bar';



import { scale, moderateScale } from 'react-native-size-matters'

import placeholderImage from "../../images/image2.png"
import avatar from "../../images/avatar.png"


import { useVideoPlayer, VideoView } from 'expo-video';

import { TrendingData, ClipsData, LatestData } from "../data"












const Event = () => {

    const navigation = useNavigation();

    const videoRef = useRef(null);


    const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)


    const [selectedOption, setSelectedOption] = useState('All');
    const [selectedOption2, setSelectedOption2] = useState('Virtual');

    const options = ['All', 'Virtual', 'Physical'];



    const videoSource = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4';




    const player = useVideoPlayer(videoSource, (player) => {
        player.loop = true; // Optional: enable looping
        //  player.play(); // Optional: start playing immediately
    });


    const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });






    const handleCheck = (option) => {
        setSelectedOption(option === selectedOption ? null : option);
    };


       const handleCheck2 = (option) => {
        setSelectedOption2(option === selectedOption2 ? null : option);
    };

















    const Latest = ({ item }) => {

        return (

            <View  style={{paddingHorizontal:scale(3)}} >

                

                 <View style={{ height:scale(330), width:scale(220),   borderRadius:scale(10), backgroundColor:'white',   }}>
                <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('EventDetails', item)}>

                    <View style={{  }} >
                        <Image source={ item?.image} style={{ width: scale(220), resizeMode: 'cover', borderRadius:10, height: scale(190), }} />
                    </View>
                    <Text style={{ fontWeight: 900, fontSize: scale(13), width:scale(160), marginTop:scale(10), paddingHorizontal:scale(10) }}>{item?.name}</Text>
                    <Text style={{ fontWeight: 400, fontSize: scale(11), marginTop:scale(5), paddingHorizontal:scale(10) }}>{item?.time}</Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop:scale(10), gap: scale(8), paddingHorizontal:scale(10)   }}>
                                       <Icon2 name="location-pin" style={{color:'gray'}} size={scale(12)} />
                                       <Text style={{ fontWeight: 400, fontSize: scale(11) }}>Worsship</Text>
                                     </View>







                                   <View style={{ position: 'absolute', left:scale(7),  top: scale(5), right: scale(15), borderRadius: 5, backgroundColor: 'black', width: scale(40), justifyContent: 'center', alignItems: 'center', height: scale(40) }}>
                                    <Text style={{ color: 'white', fontWeight: 900, fontSize: scale(13) }}>29</Text>
                                    <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(9) }}>June</Text>
                                </View>

                                <View style={{ position: 'absolute', borderRadius:50,   top: scale(5),  right: scale(7),  backgroundColor: 'white', width: scale(35), justifyContent: 'center', alignItems: 'center', height: scale(35) }}>
                                   <Icon3 name="heart" size={scale(17)} style={{color:'#2B04DB'}}/>
                                </View>


                                

                              
                                     
                             




                                     
                <View style={{ paddingHorizontal:scale(10), flexDirection: 'row', marginTop:scale(10), justifyContent: 'flex-start', gap: scale(10),  alignItems: 'center' }}>
                    {item?.options2.map((option) => (
                        <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheck2(option)} key={option}  >



                            <View key={option}
                                style={{
                                    height: scale(25),
                                    width: scale(60),
                                    backgroundColor: selectedOption2 === option ? '#218073' : 'transparent',
                                    marginTop: scale(8),
                                    borderWidth: 0.7,
                                    borderColor: selectedOption2 === option ? '#218073' : 'gray',
                                    borderRadius: 50,
                                    justifyContent: 'center',
                                    // paddingLeft:scale(20),
                                    textAlign: 'center',
                                    alignItems: 'center',
                                    flexDirection: 'row'
                                }}

                                onPress={() => handleCheck2(option)} >
                                <OptionCheckbox
                                    key={option}
                                    label={option}
                                    isChecked={selectedOption2 === option}
                                    onCheck={() => handleCheck2(option)}
                                />
                            </View>
                        </TouchableOpacity>


                    ))}

               

                </View>



                </TouchableOpacity>

                    </View>

            </View>





        )
    }





    const Clips = ({ item }) => {

        return (

            <View style={{paddingHorizontal:scale(3)}}>




      <TouchableOpacity activeOpacity={0.7}>
      <View style={{ height:scale(100), width:scale(270), flexDirection:'row',  borderRadius:scale(10), backgroundColor:'white', }}>


         
                    <View style={{ marginRight: scale(10), paddingHorizontal:scale(10), paddingVertical:scale(10) }} >
                        <Image source={{ uri: item?.image }} style={{ width: scale(90), resizeMode: 'cover', borderRadius:10, height: scale(80), }} />
                    </View>

              

                  <View>
                    <Text style={{ fontWeight: 900, marginTop:scale(10), fontSize: scale(10), width:scale(130) }}>Holyghost Dance party at the top of the town - 2025</Text>

                     <Text style={{ fontWeight: 400, fontSize: scale(11), marginTop:scale(5),  }}>Thur 26 May, 10pm</Text>


                   <View style={{flexDirection:'row', alignItems:'center', justifyContent:'center', marginTop:scale(10), gap:scale(13)}}>


                               <View style={{ flexDirection: 'row', alignItems: 'center',  gap: scale(8),   }}>
                                       <Icon2 name="location-pin" style={{color:'gray'}} size={scale(12)} />
                                       <Text style={{ fontWeight: 400, fontSize: scale(11) }}>Worsship</Text>
                                     </View>


                                     
                                 <View style={{  borderRadius: 50, backgroundColor: 'gray', width: scale(60), justifyContent: 'center', alignItems: 'center', height: scale(20) }}>
                                    <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(9) }}>RSVP</Text>
                                </View>

                   </View>

                   
                    

                  </View>
                   


      </View>
        </TouchableOpacity>
               

              
            </View>





        )
    }










    const ListCheckbox = ({ label, isChecked, onCheck }) => (
        <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ color: isChecked ? 'white' : 'black', fontSize: scale(9), fontWeight: 600 }}>{label}</Text>
            </View>

        </TouchableOpacity>
    );



    
    const OptionCheckbox = ({ label, isChecked, onCheck }) => (
        <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ color: isChecked ? 'white' : 'black', fontSize: scale(9), fontWeight: 600 }}>{label}</Text>
            </View>

        </TouchableOpacity>
    );


















    return (




        <View style={{ flex: 1 }}>

            <StatusBar style="dark" />


            <View style={{ height: scale(90), paddingHorizontal:scale(20) }}>

                <View style={{ marginTop: scale(50), justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Home')}>
                        <Icon2 name="arrow-back-ios" color="black" size={scale(20)} />
                    </TouchableOpacity>


                    <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, margin: 'auto', alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontWeight: 700, fontSize: scale(15) }}>Events</Text>
                    </View>




                    <TouchableOpacity activeOpacity={0.7} >
                        <Text><Icon name="dots-vertical" color="black" size={scale(15)} /></Text>
                    </TouchableOpacity>










                </View>




                <View style={{ flexDirection: 'row', marginTop:scale(10), justifyContent: 'flex-start', gap: scale(10),  alignItems: 'center' }}>
                    {options.map((option) => (
                        <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheck(option)} key={option}  >



                            <View key={option}
                                style={{
                                    height: scale(25),
                                    width: scale(60),
                                    backgroundColor: selectedOption === option ? '#2B04DB' : 'transparent',
                                    marginTop: scale(12),
                                    borderWidth: 0.7,
                                    borderColor: selectedOption === option ? '#2B04DB' : 'gray',
                                    borderRadius: 50,
                                    justifyContent: 'center',
                                    // paddingLeft:scale(20),
                                    textAlign: 'center',
                                    alignItems: 'center',
                                    flexDirection: 'row'
                                }}

                                onPress={() => handleCheck(option)} >
                                <ListCheckbox
                                    key={option}
                                    label={option}
                                    isChecked={selectedOption === option}
                                    onCheck={() => handleCheck(option)}
                                />
                            </View>
                        </TouchableOpacity>


                    ))}

                    <Text style={{ marginTop: scale(15) }}>
                        <Icon2 name="search" size={scale(26)} />
                    </Text>

                </View>






            </View>




















            <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>

                <View>

                    <View style={{flexDirection:'row', paddingHorizontal:scale(5), justifyContent:'space-between'}}>
                    <Text style={{ color: 'black', fontWeight: 700, fontSize: scale(15) }}>Latest Event</Text>


                       <TouchableOpacity activeOpacity={0.6}> 
                     
                       <View style={{ flexDirection: 'row', gap: scale(5), alignItems: 'center', justifyContent: 'center' }} >
                                <Text style={{ fontWeight: 700, color:'#2B04DB', fontSize: scale(13) }}>More</Text>
                                <Icon2 name="arrow-forward-ios" style={{color:'#2B04DB'}} size={scale(15)} />

                            </View>
                              </TouchableOpacity>


                    </View>






                    <View style={{ marginTop: scale(10) }}>


                        <FlatList
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            data={LatestData}
                            renderItem={({ item }) => <Latest item={item}
                                keyExtractor={(item) => item.id}
                            />} />




                    </View>















                    {/* Weekly stream start */}
                    <View style={{  paddingHorizontal: scale(5), marginTop: scale(30) }}>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={{ fontWeight: 900, fontSize: scale(14) }}>Upcoming</Text>

                            <View style={{ flexDirection: 'row', gap: scale(5), alignItems: 'center', justifyContent: 'center' }} >
                                <Text style={{ fontWeight: 700, color:'#2B04DB', fontSize: scale(13) }}>More</Text>
                                <Icon2 name="arrow-forward-ios" style={{color:'#2B04DB'}} size={scale(15)} />

                            </View>


                        </View>




                        <View style={{marginTop:scale(-25)}}>
                            <View >
                                <VideoView style={styles.video} player={player} allowsFullscreen allowsPictureInPicture={false} nativeControls={false} />

                                <View style={{ position: 'absolute', top: scale(45), left: scale(10) }} >
                                    <TouchableOpacity activeOpacity={0.5} onPress={() => {
                                        if (isPlaying) {
                                            player.pause();
                                        } else {
                                            player.play();
                                        }
                                    }}>
                                        <Text >
                                            <Icon name={isPlaying ? "pause-circle" : "play-circle"} size={scale(40)} color="white" />
                                        </Text>

                                    </TouchableOpacity>


                                </View>

                                  

                                <View style={{ position: 'absolute', zIndex: 999, bottom: scale(50), right: scale(15), borderRadius: 50, backgroundColor: '#218073', width: scale(60), justifyContent: 'center', alignItems: 'center', height: scale(25) }}>
                                    <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(9) }}>Going</Text>
                                </View>


                                 <View style={{ position: 'absolute', zIndex: 999, bottom: scale(50), right: scale(90), borderRadius: 50, backgroundColor: 'black', width: scale(60), justifyContent: 'center', alignItems: 'center', height: scale(25) }}>
                                    <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(9) }}>Virtual</Text>
                                </View>


                            </View>



                            <View style={{ flexDirection: 'row', marginTop: scale(-30), justifyContent: 'space-between' }}>

                                <View>
                                     <Text style={{ fontWeight: 800, fontSize: scale(10) }}>Jazz Night at Daystar</Text>
                                <Text style={{ fontWeight: 500, fontSize: scale(10) }}>Thur 1 June, 09:00 pm</Text>

                                </View>

                               
                                <TouchableOpacity activeOpacity={0.7}>
                                    <Text><Icon name="dots-vertical" size={scale(25)} /></Text>

                                </TouchableOpacity>


                            </View>



                        </View>

                    </View>
                    {/* weekly stream end */}






                    {/* Clips start */}

                    <View style={{ marginTop: scale(25),  }}>
                         <View style={{ flexDirection: 'row', paddingHorizontal:scale(5), justifyContent: 'space-between' }}>
                            <Text style={{ fontWeight: 900, fontSize: scale(14) }}>Based on your interest</Text>

                            <View style={{ flexDirection: 'row', gap: scale(5), alignItems: 'center', justifyContent: 'center' }} >
                                <Text style={{ fontWeight: 700, color:'#2B04DB', fontSize: scale(13) }}>More</Text>
                                <Icon2 name="arrow-forward-ios" style={{color:'#2B04DB'}} size={scale(15)} />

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

                    {/* clips end */}







                </View>






            </ScrollView>



















            <View style={{ backgroundColor: 'whitesmoke', height: scale(45) }}>


            </View>




        </View>










    )
}







const styles = StyleSheet.create({


    video: {
        width: '100%',
        height: scale(245),
    },



    btn: {



        height: scale(25),
        width: scale(130),
        backgroundColor: '#573EFF',
        marginTop: scale(30),
        borderWidth: 0.3,
        borderColor: 'gray',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        elevation: 15


    },





    headerContainer: {
        marginTop: scale(60),

        paddingHorizontal: scale(20)


    },













  





});


export default Event