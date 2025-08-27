




import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from "@react-navigation/native";

import {
  View,
  Animated,
  FlatList,
  Switch,
  Platform,
  Alert,
  Button,
  ImageBackground,
  Modal,

  Easing,

  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
  SafeAreaView,
  StyleSheet
} from "react-native"

import { useEvent } from 'expo';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome'
import Icon6 from 'react-native-vector-icons/FontAwesome5'
import SelectDropdown from 'react-native-select-dropdown'
import Icon7 from 'react-native-vector-icons/Octicons'

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useVideoPlayer, VideoView } from 'expo-video';

import { LinearGradient } from "expo-linear-gradient";






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'




import { MoreOrLess } from "@rntext/more-or-less";
import { TrendingData } from "../data"

import CalendarPicker from "react-native-calendar-picker";


const { height, width } = Dimensions.get('window')





// --- dummy data (can be replaced with your real data) ---
const POPULAR_TAGS = [
  { id: 'Depression', selected: true },
  { id: 'Grief' },
  { id: 'Personal' },
  { id: 'Relationship issues' },
  { id: 'Family' },
  { id: 'Spiritual' },
]

const PASTORS = [
  {
    id: '1',
    name: 'Pastor Smith',
    title: 'Psychologist | Therapist | Pastor',
    exp: '7 years',
    langs: ['Igbo', 'English'],
    photo: 'https://randomuser.me/api/portraits/men/36.jpg',
    location: 'Lagos, Nigeria',
  },
  {
    id: '2',
    name: 'Pastor Ayodeji',
    title: 'Psychologist | Therapist | Pastor',
    exp: '7 years',
    langs: ['Yoruba', 'English'],
    photo: 'https://randomuser.me/api/portraits/men/44.jpg',
    location: 'Lagos, Nigeria',
  },
]











const MyChurchDetails = ({ route }) => {
  const item = route.params


  const navigation = useNavigation();

  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // modal & animation
  const [isOpen, setIsOpen] = useState(false)
  const translateY = useRef(new Animated.Value(height * 0.7)).current // start hidden (70% container height)
  const overlayOpacity = useRef(new Animated.Value(0)).current

  const openModal = () => {
    setIsOpen(true)
    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
        easing: Easing.out(Easing.quad),
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic),
      }),
    ]).start()
  }

  const closeModal = () => {
    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 160,
        useNativeDriver: true,
        easing: Easing.in(Easing.quad),
      }),
      Animated.timing(translateY, {
        toValue: height * 0.7,
        duration: 240,
        useNativeDriver: true,
        easing: Easing.in(Easing.cubic),
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setIsOpen(false)
        setCurrentStep(0)
      }
    })
  }

  // stepper state
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedTag, setSelectedTag] = useState('Depression')
  const [search, setSearch] = useState('')
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState('11:00 - 12:00pm') // default as in mock
  const [note, setNote] = useState('')
  const [selectedPastor, setSelectedPastor] = useState(null)
  const [addToCalendar, setAddToCalendar] = useState(true)


  const Go = () => {
    navigation.navigate('Calendar')
    setIsOpen(false)
  }


  const formatDate = (date) => {
    if (!date) return '';
    return date.toDateString(); // e.g. "Thu May 16 2025"
  };


  // time slots like the design (disabled, normal, selected)
  const timeSlots = useMemo(
    () => [
      { t: '9:00 - 10:00am', disabled: true },
      { t: '10:00 - 11:00am' },
      { t: '11:00 - 12:00pm', selected: true },
      { t: '12:00 - 01:00pm' },
      { t: '02:00 - 03:00pm', disabled: true },
      { t: '03:00 - 04:00pm' },
      { t: '04:00 - 05:00pm', disabled: true },
      { t: '05:00 - 06:00pm' },
      { t: '06:00 - 07:00pm' },
      { t: '07:00 - 08:00pm' },
    ],
    []
  )

  const onSelectTime = (t) => {
    const slot = timeSlots.find((s) => s.t === t)
    if (!slot || slot.disabled) return
    setSelectedTime(t)
  }

  const next = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }
  const back = () => {
    if (currentStep === 0) closeModal()
    else setCurrentStep(currentStep - 1)
  }

  // header title per step
  const headerTitle =
    currentStep === 0
      ? 'Book Counselling'
      : currentStep === 1
        ? 'Pick Date'
        : currentStep === 2
          ? 'Pick Time'
          : currentStep === 3
            ? 'Session Preference'
            : currentStep === 4
              ? 'Confirm Booking'
              : 'Counselling'

  // ---- RENDER ----


  const togglePlay = () => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    player.muted = !isMuted;
    setIsMuted(!isMuted);
  };


  // 🎥 Local video
  const player = useVideoPlayer(require("../../assets/videos/praise.mp4"), (p) => {
    p.play();
    p.loop = true;
    p.muted = true
  });




  useFocusEffect(
    useCallback(() => {
      // Screen comes into focus → play
      player.play();

      // Screen loses focus → pause/stop
      return () => {
        player.pause();   // or player.stop();
      };
    }, [player])
  );

















  const Trending = ({ item }) => {

    return (

      <View>


        <TouchableOpacity activeOpacity={0.7} >

          <View style={{ marginRight: scale(10) }} >
            <Image source={{ uri: item?.image }} style={{ width: scale(100), resizeMode: 'cover', borderRadius: 5, height: scale(100), }} />
          </View>
          <Text style={{ fontWeight: 900, marginTop: scale(5), fontSize: scale(9) }}>{item.title}</Text>
          <Text style={{ fontWeight: 400, fontSize: scale(8) }}>{item.name}</Text>
          <View style={{ position: 'absolute', bottom: scale(40), right: scale(17), borderRadius: 5, backgroundColor: '#2CA08E', width: scale(30), justifyContent: 'center', alignItems: 'center', height: scale(20) }}>
            <Text style={{ color: 'white', fontWeight: 600, fontSize: scale(7) }}>{item.time}</Text>
          </View>
        </TouchableOpacity>
      </View>





    )
  }





  return (




    <View style={{ flex: 1 }}>

      <StatusBar style="dark" />

      <View style={styles.container}>


        <View style={{ width: '100%', backgroundColor: 'whitesmoke', height: scale(170) }}>


          <View style={{ marginTop: scale(50), flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(25) }}>
            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('MyChurch')}>
              <View style={{}}>
                <Icon2 name="arrow-back-ios" color="black" size={scale(20)} />
              </View>
            </TouchableOpacity>



            <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, margin: 'auto', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontWeight: 700, fontSize: scale(15) }}>My Church</Text>


            </View>
          </View>



          <View style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: scale(40), flexDirection: 'row', paddingHorizontal: scale(20), }}>



            <View style={{ flexDirection: 'row', gap: scale(15) }}>

              <TouchableOpacity>
                <View>
                  <View style={{ backgroundColor: 'white', marginTop: moderateScale(-10), justifyContent: 'center', alignItems: 'center', borderWidth: 1, width: scale(45), height: scale(45), borderRadius: 50, borderColor: 'black' }}>
                    <Image source={item.image} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />
                  </View>



                </View>
              </TouchableOpacity>




              <View>
                <Text style={{ color: 'black', fontSize: scale(14), fontWeight: 900 }}>{item.name}</Text>
                <Text style={{ color: 'black', fontSize: scale(8), fontWeight: 400 }}>{item.location}</Text>
              </View>


            </View>


            <TouchableOpacity activeOpacity={0.7} >
              <Text><Icon name="dots-vertical" color="black" size={scale(23)} /></Text>

            </TouchableOpacity>





          </View>





        </View>


























        <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>








          {/* small cards start */}

          <View style={{ paddingHorizontal: scale(5), marginTop: scale(5) }}>



            <View style={{ marginTop: scale(10), flexDirection: 'row', gap: scale(5) }}>

              <TouchableOpacity onPress={openModal} activeOpacity={0.7}>

                <View style={{ borderWidth: 0.3, width: scale(150), borderRadius: 15, borderColor: 'gray', backgroundColor: '#F1F2FF', height: scale(70) }}>

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10), paddingVertical: scale(8) }}>
                    <Icon name="family-tree" size={scale(12)} />
                    <Icon name="arrow-top-right" size={scale(12)} />

                  </View>

                  <Text style={{ paddingHorizontal: scale(10), fontSize: scale(10) }}>Counselling</Text>

                </View>

              </TouchableOpacity>




              <View style={{ borderWidth: 0.3, width: scale(150), borderRadius: 15, borderColor: 'gray', backgroundColor: '#F2FBF9', height: scale(70) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10), paddingVertical: scale(8) }}>
                  <Icon name="hand-coin" size={scale(12)} />
                  <Icon name="arrow-top-right" size={scale(12)} />

                </View>

                <Text style={{ paddingHorizontal: scale(10), fontSize: scale(10) }}>My Donations</Text>

              </View>



            </View>












            <View style={{ marginTop: scale(12), flexDirection: 'row', gap: scale(5) }}>

              <View style={{ borderWidth: 0.3, width: scale(150), borderRadius: 15, borderColor: 'gray', backgroundColor: '#FFF1F1', height: scale(70) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10), paddingVertical: scale(8) }}>
                  <Icon4 name="box-open" size={scale(12)} />
                  <Icon name="arrow-top-right" size={scale(12)} />

                </View>

                <Text style={{ paddingHorizontal: scale(10), fontSize: scale(10) }}>Church Merchandize</Text>

              </View>


              <View style={{ borderWidth: 0.3, width: scale(150), borderRadius: 15, borderColor: 'gray', backgroundColor: '#FFF9EB', height: scale(70) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10), paddingVertical: scale(8) }}>
                  <Icon2 name="event-note" size={scale(12)} />
                  <Icon name="arrow-top-right" size={scale(12)} />

                </View>

                <Text style={{ paddingHorizontal: scale(10), fontSize: scale(10) }}>Church Events</Text>

              </View>



            </View>














            <View style={{ marginTop: scale(12), flexDirection: 'row', gap: scale(5) }}>

              <View style={{ borderWidth: 0.3, width: scale(150), borderRadius: 15, borderColor: 'gray', backgroundColor: '#F3FAF3', height: scale(70) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10), paddingVertical: scale(8) }}>
                  <Icon name="account-group" size={scale(12)} />
                  <Icon name="arrow-top-right" size={scale(12)} />

                </View>

                <Text style={{ paddingHorizontal: scale(10), fontSize: scale(10) }}>My Community</Text>

              </View>


              <View style={{ borderWidth: 0.3, width: scale(150), borderRadius: 15, borderColor: 'gray', backgroundColor: '#FAF5FF', height: scale(70) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10), paddingVertical: scale(8) }}>
                  <Icon4 name="book" size={scale(12)} />
                  <Icon name="arrow-top-right" size={scale(12)} />

                </View>

                <Text style={{ paddingHorizontal: scale(10), fontSize: scale(10) }}>Devotions</Text>

              </View>



            </View>





          </View>




          {/* small cards end */}











          {/* watch and worship start */}

          <View style={{ marginTop: scale(10), paddingHorizontal: scale(5) }}>

            <Text style={{ paddingVertical: scale(10), fontSize: scale(13), fontWeight: 600 }} >Watch and Worship</Text>


            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={TrendingData}
              renderItem={({ item }) => <Trending item={item}
                keyExtractor={(item) => item.id}
              />}
            />

          </View>

          {/* watch and worship end */}





          {/* Upcoming Events start */}






          <View style={{ marginTop: scale(1), paddingHorizontal: scale(5) }}>
            <Text style={{ fontSize: scale(13), fontWeight: 800, marginTop: scale(20) }} >Upcoming Events</Text>


            <View style={styles.videoContainer}>
              <View>


                <VideoView
                  style={{ width: "100%", height: "100%" }}
                  player={player}
                  contentFit="cover"
                  nativeControls={false}
                />


                <TouchableOpacity activeOpacity={0.4} onPress={togglePlay}>
                  <View style={{ position: 'absolute', bottom: 120, left: 10 }} >
                    <Icon name={isPlaying ? "pause-circle" : "play-circle"} size={scale(30)} color="white" />
                  </View>

                </TouchableOpacity>


                <TouchableOpacity activeOpacity={0.4} onPress={toggleMute}>
                  <View style={{ position: 'absolute', bottom: 10, right: 10 }}>
                    <Icon7 name={isMuted ? "unmute" : "mute"} size={scale(20)} color="white" />
                  </View>

                </TouchableOpacity>


              </View>

            </View>





            <View style={{ flexDirection: 'row', marginTop: scale(15), justifyContent: 'space-between' }}>

              <View>
                <Text style={{ fontWeight: 700, fontSize: scale(10) }}>Jazz Night at {item.name}</Text>
                <Text style={{ fontWeight: 300, marginTop: scale(3), fontSize: scale(9) }}>Inspirational Praise and Worship</Text>

              </View>


              <TouchableOpacity activeOpacity={0.7}>
                <Text><Icon name="dots-vertical" size={scale(25)} /></Text>

              </TouchableOpacity>


            </View>




            <View style={{ flexDirection: 'row', marginTop: scale(20), justifyContent: 'space-between' }}>




            </View>



          </View>



          {/* Upcoming Events end */}
























        </ScrollView>


      </View>










      {/* ===== Modal (70% height) ===== */}
      <Modal visible={isOpen} transparent animationType="none" onRequestClose={closeModal}>
        {/* dim overlay */}
        <Animated.View
          style={[styles.overlay, { opacity: overlayOpacity }]}
        // tap to close
        >
          <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={closeModal} />
        </Animated.View>

        {/* content */}
        <Animated.View
          style={[
            styles.sheet,
            {
              height: height * 0.7,
              transform: [{ translateY }],
            },
          ]}
        >
          {/* header */}
          <View style={styles.sheetHeader}>
            <TouchableOpacity onPress={back} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
              <Icon2 name="chevron-left" size={22} color="#111" />
            </TouchableOpacity>
            <Text style={styles.sheetTitle}>{headerTitle}</Text>
            <TouchableOpacity onPress={closeModal} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
              <Icon2 name="close" size={20} color="#111" />
            </TouchableOpacity>
          </View>

          {/* body */}
          <ScrollView style={{ paddingHorizontal: 18 }} contentContainerStyle={{ paddingBottom: 18 }}>
            {/* STEP 1 */}
            {currentStep === 0 && (
              <View>
                <Text style={styles.hi}>Hi Blessing!</Text>
                <Text style={styles.caption}>Need personal guidance?</Text>

                <Text style={styles.fieldLabel}>What do you need?</Text>

                <View style={styles.searchWrap}>
                  <Icon2 name="search" size={18} color="#8A8A8A" />
                  <TextInput
                    placeholder="Search"
                    placeholderTextColor="#9BA0A6"
                    value={search}
                    onChangeText={setSearch}
                    style={styles.searchInput}
                  />
                  <Icon2 name="tune" size={18} color="#8A8A8A" />
                </View>

                <Text style={[styles.fieldLabel, { marginTop: 14 }]}>Popular</Text>
                <View style={styles.tagsRow}>
                  {POPULAR_TAGS.map((tag) => {
                    const active = selectedTag === tag.id
                    return (
                      <TouchableOpacity
                        key={tag.id}
                        style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
                        onPress={() => setSelectedTag(tag.id)}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
                          {tag.id}
                        </Text>
                      </TouchableOpacity>
                    )
                  })}
                </View>

                <TouchableOpacity style={styles.primaryBtn} onPress={next} activeOpacity={0.85}>
                  <Text style={styles.primaryBtnText}>Next</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* STEP 2 - Calendar */}
            {currentStep === 1 && (
              <View>


                <View style={{ alignItems: 'center', paddingTop: 6 }}>
                  <CalendarPicker
                    onDateChange={(d) => setSelectedDate(d)}
                    allowRangeSelection={false}
                    width={width - 36}
                    selectedDayColor="#2B04DB"
                    selectedDayTextColor="#fff"
                    todayBackgroundColor="#EEE"
                    textStyle={{ color: '#111' }}
                    previousTitle={<Icon2 name="chevron-left" size={18} color="#111" />}
                    nextTitle={<Icon2 name="chevron-right" size={18} color="#111" />}
                  />
                  <View style={styles.calendarBar} />

                </View>
                <TouchableOpacity style={[styles.button, { marginTop: 16 }]} onPress={next} activeOpacity={0.85}>
                  <Text style={styles.primaryBtnText}>Next</Text>
                </TouchableOpacity>

              </View>
            )}

            {/* STEP 3 - Time slots */}
            {currentStep === 2 && (
              <View style={{ paddingTop: 6 }}>
                <View style={styles.inlineDateRow}>
                  <View style={styles.inlineDateLeft}>
                    <Icon2 name="event" size={16} color="#2B04DB" />
                    <Text style={styles.inlineDateText}>
                      {selectedDate ? formatDate(selectedDate) : 'Select a date'}

                    </Text>
                  </View>
                  <Icon2 name="chevron-right" size={20} color="#8A8A8A" />
                </View>

                <View style={styles.gridWrap}>
                  {timeSlots.map((s) => {
                    const isSelected = selectedTime === s.t
                    return (
                      <TouchableOpacity
                        key={s.t}
                        disabled={!!s.disabled}
                        onPress={() => onSelectTime(s.t)}
                        style={[
                          styles.slot,
                          s.disabled && styles.slotDisabled,
                          isSelected && styles.slotSelected,
                        ]}
                        activeOpacity={0.85}
                      >
                        <Text
                          style={[
                            styles.slotText,
                            s.disabled && styles.slotTextDisabled,
                            isSelected && styles.slotTextSelected,
                          ]}
                        >
                          {s.t}
                        </Text>
                      </TouchableOpacity>
                    )
                  })}
                </View>

                <TouchableOpacity style={[styles.primaryBtn, { marginTop: 12 }]} onPress={next} activeOpacity={0.85}>
                  <Text style={styles.primaryBtnText}>Confirm Slot</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* STEP 4 - Note + Pastor list */}
            {currentStep === 3 && (
              <View>
                <Text style={styles.fieldLabel}>Add note to Pastor <Text style={{ color: '#9BA0A6' }}>(optional)</Text></Text>
                <View style={styles.noteBox}>
                  <TextInput
                    value={note}
                    onChangeText={setNote}
                    placeholder="Write here |"
                    placeholderTextColor="#9BA0A6"
                    style={styles.noteInput}
                    multiline
                  />
                  <Icon3 name="paper-plane" size={16} color="#9BA0A6" />
                </View>

                <Text style={[styles.fieldLabel, { marginTop: 18 }]}>Available Pastor</Text>

                {PASTORS.map((p) => {
                  const active = selectedPastor?.id === p.id
                  return (
                    <TouchableOpacity
                      key={p.id}
                      activeOpacity={0.85}
                      style={[styles.pastorCard, active && { borderColor: '#2B04DB' }]}
                      onPress={() => {
                        setSelectedPastor(p)
                        // stay on this screen so user can compare; next is manual
                      }}
                    >
                      <Image source={{ uri: p.photo }} style={styles.pastorImg} />
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.pastorName}>{p.name}</Text>
                        <Text style={styles.pastorMeta}>{p.title}</Text>
                        <View style={{ flexDirection: 'row', marginTop: 6 }}>
                          <View style={styles.smallChip}>
                            <Text style={styles.smallChipText}>Exp: {p.exp}</Text>
                          </View>
                        </View>
                        <View style={{ flexDirection: 'row', marginTop: 6 }}>
                          {p.langs.map((l) => (
                            <View key={l} style={[styles.smallChip, { marginRight: 6 }]}>
                              <Text style={styles.smallChipText}>{l}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    </TouchableOpacity>
                  )
                })}

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 10 }]}
                  onPress={next}
                  disabled={!selectedPastor}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>{selectedPastor ? 'Next' : 'Select a Pastor'}</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* STEP 5 - Confirmation card */}
            {currentStep === 4 && (
              <View style={styles.step5Container}>
                <LinearGradient colors={["#573EFF", "#573EFF", "#100076"]} style={styles.gradientHeader}>
                  <Image
                    source={require('../../images/smith.png')}
                    style={styles.step5Image}
                  />
                  <Text style={styles.step5Name}>Pastor Smith</Text>
                  <Text style={styles.step5Location}>Lagos, Nigeria</Text>
                </LinearGradient>

                <View style={styles.step5Card}>
                  <Text style={styles.step5Role}>Psychologist | Therapist | Pastor</Text>
                  <Text style={styles.step5Exp}>Exp: 7 years</Text>
                  <View style={styles.tagRow}>

                    <View style={[styles.smallChip, { marginRight: 6 }]}>
                      <Text style={styles.smallChipText}>Igbo</Text>
                    </View>
                    <View style={[styles.smallChip, { marginRight: 6 }]}>
                      <Text style={styles.smallChipText}>English</Text>
                    </View>



                  </View>
                  {/* <View style={styles.divider} /> */}
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>


                    <View>
                      <Text>Date:</Text>
                      <Text>Time slot:</Text>
                      <Text>Name: </Text>
                      <Text>Phone number:</Text>
                      <Text>Email:</Text>
                    </View>

                    <View>
                      <Text>{selectedDate ? formatDate(selectedDate) : 'Select a date'}</Text>
                      <Text>{selectedTime || "11:00 - 12:00pm"}</Text>
                      <Text>Blessing Ola</Text>
                      <Text>07089654321</Text>
                      <Text>Blessingola@gmail.com</Text>
                    </View>

                  </View>

                </View>

                <TouchableOpacity style={styles.button} onPress={next}>
                  <Text style={styles.buttonText}>Book</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* STEP 6 - Success */}
            {currentStep === 5 && (
              <View>
                <Text style={styles.successTitle}>Session booked successfully</Text>
                <Text style={styles.successBig}>Session with {(selectedPastor || PASTORS[0]).name}</Text>
                <View style={styles.datePill}>
                  <Text style={styles.datePillText}>
                    {selectedDate ? formatDate(selectedDate) : 'Select a date'}

                  </Text>
                </View>

                <Text style={styles.mutedNote}>
                  You can always edit your event information{'\n'}from your personal events page
                </Text>

                <View style={styles.toggleRow}>
                  <Icon2 name="event" size={18} color="#2B04DB" />
                  <Text style={styles.toggleText}>Add to events calendar</Text>
                  <Switch value={addToCalendar} onValueChange={setAddToCalendar} trackColor={{ true: '#BFB5FF' }} />
                </View>

                <TouchableOpacity style={[styles.primaryBtn, { marginTop: 8 }]} activeOpacity={0.85} onPress={Go}>
                  <Text style={styles.primaryBtnText}>Go to events calendar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.secondaryBtn, { marginTop: 10 }]}
                  onPress={closeModal}
                  activeOpacity={0.85}
                >
                  <Text style={styles.secondaryBtnText}>View Session Details</Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </Modal>







      <View style={{ backgroundColor: 'whitesmoke', height: scale(45) }}>

      </View>


    </View>





  )
}







const styles = StyleSheet.create({



  videoContainer: {
    width: "100%",
    height: height * 0.2,
    backgroundColor: "#000",
    marginTop: 5
  },








  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    overflow: 'hidden',
  },
  sheetHeader: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8E8E8',
    justifyContent: 'space-between',
  },
  sheetTitle: { fontWeight: '700', fontSize: 16, color: '#101213' },

  // Step 1
  hi: { fontSize: 18, fontWeight: '700', color: '#101213', marginTop: 10 },
  caption: { color: '#7C8696', marginTop: 4, marginBottom: 12 },
  fieldLabel: { fontWeight: '700', color: '#101213', marginTop: 10 },
  searchWrap: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.6,
    borderColor: '#C9CDD2',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 40,
  },
  searchInput: { flex: 1, marginHorizontal: 8, color: '#101213', paddingVertical: Platform.OS === 'ios' ? 8 : 6 },

  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, borderWidth: 0.5, marginRight: 8, marginTop: 8 },
  chipInactive: { backgroundColor: '#F2F2F5', borderColor: '#E4E5EA' },
  chipActive: { backgroundColor: '#2B04DB', borderColor: '#2B04DB' },
  chipText: { fontSize: 12 },
  chipTextInactive: { color: '#384047' },
  chipTextActive: { color: 'white', fontWeight: '600' },

  primaryBtn: {
    height: 44,
    borderRadius: 24,
    backgroundColor: '#2B04DB',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  primaryBtnText: { color: '#fff', fontWeight: '700' },

  // Step 2
  calendarBar: {
    alignSelf: 'center',
    width: 90,
    height: 4,
    backgroundColor: '#D9D9DF',
    borderRadius: 2,
    marginTop: 10,
  },

  // Step 3
  inlineDateRow: {
    height: 40,
    borderRadius: 10,
    borderWidth: 0.6,
    borderColor: '#E0E2E6',
    paddingHorizontal: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  inlineDateLeft: { flexDirection: 'row', alignItems: 'center' },
  inlineDateText: { marginLeft: 8, fontWeight: '700', color: '#101213' },

  gridWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  slot: {
    width: (width - 36 - 12) / 2, // two per row with gap
    height: 42,
    borderRadius: 10,
    borderWidth: 0.8,
    borderColor: '#E0E2E6',
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotDisabled: { backgroundColor: '#F2F2F5' },
  slotSelected: { backgroundColor: '#2B04DB', borderColor: '#2B04DB' },
  slotText: { color: '#101213', fontWeight: '600' },
  slotTextDisabled: { color: '#A0A5AE', fontWeight: '500' },
  slotTextSelected: { color: '#fff', fontWeight: '700' },

  // Step 4
  noteBox: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 0.8,
    borderColor: '#D1D5DB',
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 8,
    height: 120,
  },
  noteInput: { flex: 1, color: '#101213', textAlignVertical: 'top' },
  pastorCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 0.8,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
    marginTop: 10,
  },
  pastorImg: { width: 54, height: 54, borderRadius: 10, backgroundColor: '#EEE' },
  pastorName: { fontWeight: '700', color: '#101213' },
  pastorMeta: { color: '#6B7280', marginTop: 2, fontSize: 12 },
  smallChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
    borderWidth: 0.5,
    borderColor: '#E5E7EB',
  },
  smallChipText: { fontSize: 11, color: '#374151' },

  // Step 5
  heroCard: {
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#4F46E5',
  },
  heroImg: { width: '100%', height: 160, resizeMode: 'cover' },
  heroBottom: { padding: 14, backgroundColor: '#4F46E5' },
  heroName: { color: 'white', fontWeight: '700', fontSize: 20 },
  heroLoc: { color: 'white', opacity: 0.9, marginTop: 2 },

  summaryCard: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 0.8,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  summaryLabel: { color: '#6B7280' },
  summaryValue: { color: '#111827', fontWeight: '600' },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: '#E5E7EB' },

  // Step 6
  successTitle: { textAlign: 'left', fontWeight: '700', color: '#111827', marginTop: 4 },
  successBig: { fontWeight: '700', fontSize: 18, color: '#111827', marginTop: 6 },
  datePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#E6FFF3',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginTop: 8,
  },
  datePillText: { color: '#10B981', fontWeight: '700' },
  mutedNote: { color: '#6B7280', marginTop: 12, lineHeight: 18 },
  toggleRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleText: { flex: 1, marginLeft: 8, color: '#111827', fontWeight: '600' },

  secondaryBtn: {
    height: 44,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { color: '#111827', fontWeight: '700' },


  step5Container: { flex: 1, justifyContent: "flex-start" },
  gradientHeader: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  step5Image: { width: '80%', height: '60%', marginBottom: 10 },
  step5Name: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  step5Location: { color: "#fff", fontSize: 14, marginBottom: 5 },
  step5Card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginTop: -20,
    marginHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  step5Role: { fontWeight: "600", fontSize: 14 },
  step5Exp: { fontSize: 12, color: "#666", marginBottom: 5 },
  tagRow: { flexDirection: "row", marginTop: 4 },

  button: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },























  focusedInput: {
    height: scale(40),
    padding: 10,
    width: scale(300),
    borderRadius: 12,
    borderWidth: 0.6,

  },


  contentContainer: {
    flex: 1,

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






  dropdownButtonStyle: {
    width: scale(300),
    height: scale(40),
    // backgroundColor: '#E9ECEF',
    marginTop: scale(10),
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


export default MyChurchDetails