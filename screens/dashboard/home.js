import React, { useRef, useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
    Dimensions,
    FlatList,
    Image,
    ScrollView,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation } from '@react-navigation/native';

import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/Octicons'
import Icon4 from 'react-native-vector-icons/SimpleLineIcons'
import Icon5 from 'react-native-vector-icons/FontAwesome6'
import Icon6 from 'react-native-vector-icons/FontAwesome'



const { width, height } = Dimensions.get("window");

import { scale, moderateScale } from 'react-native-size-matters'
import avatar from "../../images/avatar.png"




import { useVideoPlayer, VideoView } from 'expo-video';










const Home = () => {

    const navigation = useNavigation()
    const slideAnim = useRef(new Animated.Value(-width * 0.75)).current;
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("All");

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);




    const menuItems = [
        { icon: "book-cross", label: "Stream Library", moveTo:'Home' },
        { icon: "calendar-blank-outline", label: "Events Calendar", moveTo:'Home' },
        { icon: "book-open-variant", label: "Bible Study", moveTo:'Home' },
        { icon: "steering", label: "Preferences", moveTo:'Home' },
        { icon: "earth", label: "Language", moveTo:'Home' },
        { icon: "cog", label: "Settings", moveTo:'Home' },
        { icon: "logout", label: "Log Out",  moveTo:'Login' },
    ];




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



    const Clips = ({ item }) => {

        return (

            <View>
                <TouchableOpacity activeOpacity={0.7}>
                    <View style={{ marginRight: scale(10) }} >
                        <Image source={{ uri: item.img }} style={{ width: scale(135), resizeMode: 'cover', height: scale(270), }} />
                    </View>
                    <Text style={{ fontWeight: 600, marginTop: scale(5), fontSize: scale(11) }}>{item.title}</Text>
                    <Text style={{ fontWeight: 300, fontSize: scale(8) }}>{item.name}</Text>
                </TouchableOpacity>

                <Text style={{ position: 'absolute', top: scale(9), left: scale(10) }}>
                    <Icon name="play-circle" size={scale(30)} color="white" />

                </Text>
            </View>





        )
    }






    const toggleDrawer = () => {
        Animated.timing(slideAnim, {
            toValue: drawerOpen ? -width * 0.75 : 0,
            duration: 300,
            useNativeDriver: false,
        }).start();
        setDrawerOpen(!drawerOpen);
    };

    const categories = ["All", "Live", "Event", "Podcast"];

    const streams = [

        {
            id: "1",
            title: "Youth Conference",
            desc: 'living Faith Church',
            img: "https://images.unsplash.com/flagged/photo-1557896279-080cb03b9ca6?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGFzdG9ycyUyMHByZWFjaGluZ3xlbnwwfHwwfHx8MA%3D%3D",
            time: "3:05:10",
        },

        {
            id: "2",
            title: "Shiloh 2025",
            desc: 'House on the rock assembly',
            img: "https://plus.unsplash.com/premium_photo-1663047020313-3e6761f63502?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFzdG9ycyUyMHByZWFjaGluZ3xlbnwwfHwwfHx8MA%3D%3D",
            time: "2:30:45",
        },
        {
            id: "3",
            title: "Sunday Service",
            desc: 'Salvation ministries international',
            img: "https://media.istockphoto.com/id/1443625215/photo/black-congregation-attend-black-baptist-church-service.webp?a=1&b=1&s=612x612&w=0&k=20&c=Wr63qCdSUYSR3iEiZy15qXxr6d4azeIEqc5ElDsegZQ=",
            time: "1:15:20",
        },
        {
            id: "4",
            desc: 'living Faith Church',
            title: "Youth Conference",
            img: "https://images.unsplash.com/flagged/photo-1557896279-080cb03b9ca6?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGFzdG9ycyUyMHByZWFjaGluZ3xlbnwwfHwwfHx8MA%3D%3D",
            time: "3:05:10",
        },
    ];

    const quickAccess = [
        { id: "1", title: "My Church", color: "#f87171", icon: "home", moveTo: 'MyChurch' },
        { id: "2", title: "My Community", color: "#60a5fa", icon: "users", moveTo:'Community' },
        { id: "3", title: "Requests", color: "#7421CF", icon: "message-square", moveTo: 'Request' },
        { id: "4", title: "Merchandise", color: "#fbbf24", icon: "shopping-bag", moveTo: 'Merchandize' },
    ];




    // 🎥 Local video
    const player = useVideoPlayer(require("../../assets/videos/cece.mp4"), (p) => {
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


    return (
        <View style={styles.container}>
            {/* Overlay for Drawer */}
            {drawerOpen && (
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={toggleDrawer}
                />
            )}

            {/* Side Drawer */}
            <Animated.View style={[styles.drawer, { left: slideAnim }]}>
                {/* Drawer Header */}
                <View style={styles.drawerHeader}>
                    <View>
                        <Image
                            source={avatar}
                            style={styles.profileImage}
                        />

                        <Image source={require('../../images/verify.png')} style={{ position: 'absolute', right: 5, top: 2 }} />
                        

                    </View>

                    
                    <TouchableOpacity activeOpacity={0.4} onPress={() => navigation.navigate('Profile')}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.profileName}>Blessing Ola</Text>
                            <Text style={styles.profileSubtitle}>Worshipper since 2023</Text>
                        </View>

                    </TouchableOpacity>

                    {/* <TouchableOpacity onPress={toggleDrawer}>
                        <Feather name="x" size={25} color="#000" style={{position:'absolute', left:60}} />
                    </TouchableOpacity> */}
                </View>

                {/* Drawer Menu Items */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.menuItem} onPress={()=>navigation.navigate(item.moveTo)}>
                            <Icon name={item.icon} size={22} color="#fff" />
                            <Text style={styles.menuText}>{item.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Bottom Support Button */}
                <View style={styles.supportWrapper}>
                    <TouchableOpacity style={styles.supportButton}>
                        <Icon name="hand-coin" size={20} color="#fff" />
                        <Text style={styles.supportText}>Support Worsship</Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>

            {/* Sticky Header */}
            <View style={styles.headerWrapper}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={toggleDrawer}>
                        <Feather name="menu" size={24} color="#000" />
                    </TouchableOpacity>

                    <View style={styles.headerRight}>
                        <View style={styles.notificationContainer}>
                            <Feather name="bell" size={20} color="#4F46E5" />
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>5</Text>
                            </View>
                        </View>
                        <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Profile')}>
                            <Image
                                source={avatar}
                                style={styles.avatar}
                            />

                        </TouchableOpacity>

                    </View>
                </View>

                {/* Category Tabs */}
                <View style={styles.tabContainer}>
                    {categories.map((cat, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[styles.tab, activeTab === cat && styles.activeTab]}
                            onPress={() => setActiveTab(cat)}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    activeTab === cat && styles.activeTabText,
                                ]}
                            >
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity>
                        <Feather name="search" size={20} color="#000" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Scrollable Content */}
            <ScrollView style={styles.mainContent}>
                {/* Trending Live Streams */}
                <Text style={styles.sectionTitle}>Trending Live Streams</Text>
                <FlatList
                    data={streams}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={()=>navigation.navigate('VideoInfo', item)}>
                  
                        <View style={styles.streamCard}>
                            <Image source={{ uri: item.img }} style={styles.streamImage} />
                            {/* Time Overlay */}
                            <View style={styles.timeOverlay}>
                                <Text style={styles.timeText}>{item.time}</Text>
                            </View>
                            <Text style={styles.streamTitle}>{item.title}</Text>
                            <Text style={{ fontWeight: 300, fontSize: 12 }}>{item.desc}</Text>
                        </View>
                                  
                        </TouchableOpacity>
                    )}
                />

                {/* schedule services */}


                <View style={{ backgroundColor: '#e5e5ff', marginTop: scale(30), height: scale(130) }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(10) }}>

                        <View style={{ marginTop: scale(15) }}>
                            <Text style={{ fontWeight: 900, fontSize: scale(13) }}>Schedule Events</Text>
                            <Text style={{ marginTop: scale(5), fontSize: scale(10) }}>Living Faith Church (LFC)</Text>


                            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Dash')} >
                                <View style={styles.btn}>
                                    <Text style={{ fontSize: scale(10), color: 'white' }}>Join Live Stream</Text>
                                </View>
                            </TouchableOpacity>


                        </View>

                        <View>
                            <Image source={require('../../images/oy.png')} style={{ width: scale(130), height: scale(130) }} />
                        </View>
                    </View>

                </View>











                {/* Quick Access */}
                <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Quick Access</Text>
                <View style={styles.quickAccessContainer}>
                    {quickAccess.map((item) => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate(item.moveTo)}
                            key={item.id}
                            style={[styles.quickCard, { backgroundColor: item.color }]}
                        >
                            <Feather name={item.icon} size={22} color="#fff" />
                            <Text style={styles.quickText}>{item.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Weekly Stream */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                    <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Weekly Stream</Text>
                    <View style={{ flexDirection: 'row', gap: scale(5), alignItems: 'center', justifyContent: 'center' }} >
                        <Text style={{ fontWeight: '700', fontSize: scale(13), color: '#2B04DB' }}>More</Text>
                        <Icon2 name="arrow-forward-ios" size={scale(15)} color='#2B04DB' />

                    </View>
                </View>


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
                                <Icon3 name={isMuted ? "unmute" : "mute"} size={scale(20)} color="white" />
                            </View>

                        </TouchableOpacity>


                    </View>

                </View>




















                {/* Clips */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(10) }}>

                    <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Clips</Text>
                    <View style={{ flexDirection: 'row', gap: scale(5), alignItems: 'center', justifyContent: 'center' }} >
                        <Text style={{ fontWeight: '700', fontSize: scale(13), color: '#2B04DB' }}>More</Text>
                        <Icon2 name="arrow-forward-ios" size={scale(15)} color='#2B04DB' />

                    </View>
                </View>
                <View style={{ marginBottom: 40 }}>


                    <FlatList
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        data={streams}
                        renderItem={({ item }) => <Clips item={item}
                            keyExtractor={(item) => item.id}
                        />} />
                </View>

            </ScrollView>

            <View style={{ backgroundColor: 'white', height: 45 }}></View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },

    videoContainer: {
        width: "100%",
        height: height * 0.2,
        backgroundColor: "#000",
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


    /* Overlay */
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 5,
    },

    /* Drawer */
    drawer: {
        position: "absolute",
        top: 0,
        bottom: 0,
        width: width * 0.75,
        backgroundColor: "#0a0220",
        zIndex: 6,
    },
    drawerHeader: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        paddingHorizontal: 15,
        paddingVertical: 70,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        gap:10,
        
       
    },
    profileImage: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
    profileName: { color: "#000", fontSize: 16, fontWeight: "bold" },
    profileSubtitle: { color: "#666", fontSize: 12 },
    menuContainer: { marginTop: 40, paddingHorizontal: 15, },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
        paddingVertical: 10
    },
    menuText: { color: "#fff", marginLeft: 15, fontSize: 14 },
    supportWrapper: { marginTop: "auto", paddingHorizontal: 15, paddingBottom: 100 },
    supportButton: { flexDirection: "row", alignItems: "center" },
    supportText: { color: "#fff", marginLeft: 10, fontSize: 14 },

    /* Sticky Header */
    headerWrapper: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingHorizontal: 15,
        paddingTop: 10,
        zIndex: 3,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
        marginTop: 30
    },
    headerRight: { flexDirection: "row", alignItems: "center", gap: 15 },
    notificationContainer: { position: "relative" },
    badge: {
        position: "absolute",
        top: -6,
        right: -8,
        backgroundColor: "#4F46E5",
        borderRadius: 10,
        paddingHorizontal: 5,
        paddingVertical: 1,
    },
    badgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
    avatar: {
        width: 35,
        height: 35,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: "#4F46E5",
    },
    tabContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        gap: 10,
    },
    tab: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: "#f3f4f6",
    },
    activeTab: { backgroundColor: "#4F46E5" },
    tabText: { color: "#111827", fontSize: 14 },
    activeTabText: { color: "#fff", fontWeight: "bold" },

    /* Main Content */
    mainContent: {
        flex: 1,
        padding: 15,
        marginTop: 130, // space for sticky header
    },
    sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10, },
    streamCard: { marginRight: 15, width: 200, position: "relative" },
    streamImage: {
        width: "100%",
        height: 120,
        borderRadius: 10,
        marginBottom: 5,
    },
    /* Time Overlay */
    timeOverlay: {
        position: "absolute",
        bottom: 60,
        right: 8,
        backgroundColor: "#2CA08E",
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    timeText: { color: "#fff", fontSize: 12, fontWeight: "600" },

    streamTitle: { fontSize: 14, fontWeight: "600", marginTop: 2 },
    quickAccessContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
    quickCard: { flexBasis: "48%", padding: 15, borderRadius: 10 },
    quickText: { color: "#fff", fontWeight: "bold", marginTop: 8 },
    weeklyImage: {
        width: "100%",
        height: 160,
        borderRadius: 10,
        marginBottom: 15,
    },
    clipCard: { marginRight: 15, width: 140 },
    clipImage: {
        width: "100%",
        height: 100,
        borderRadius: 10,
        marginBottom: 5,
    },
    clipTitle: { fontSize: 12, fontWeight: "600" },
});

export default Home;
