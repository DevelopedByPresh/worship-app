import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Pressable,
  ScrollView,
  Image,
} from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { scale } from "react-native-size-matters";
import { useFocusEffect } from "@react-navigation/native";

import MCI from "react-native-vector-icons/MaterialCommunityIcons";
import MI from "react-native-vector-icons/MaterialIcons";
import FA6 from "react-native-vector-icons/FontAwesome6";
import Icon2 from "react-native-vector-icons/Octicons";
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get("window");






export default function VideoInfo({route}) {

  const item = route.params

  const  navigation = useNavigation()





  // 🎥 Local video
  const player = useVideoPlayer(require("../../assets/videos/praise.mp4"), (p) => {
    p.play();
    p.loop = true;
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


  // Slide-out menu
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerX = useRef(new Animated.Value(width)).current;

  const openMenu = () => {
    setMenuOpen(true);
    Animated.timing(drawerX, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(drawerX, {
      toValue: width,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => finished && setMenuOpen(false));
  };

  return (
    <View style={styles.root}>
        <StatusBar style='light' />






      {/* Video Section */}
      <View style={styles.videoContainer}>
        <VideoView
          style={{ width: "100%", height: "100%" }}
          player={player}
          contentFit="cover"
          nativeControls={false}
        />

        {/* Gradient Overlay */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.8)"]}
          style={styles.gradientOverlay}
        >
          <View style={{flexDirection:'row',justifyContent:'space-between'}}>
              <Text style={styles.titleOnVideo}>{item?.title}</Text>

                 <TouchableOpacity activeOpacity={0.8} onPress={openMenu}>
              <MCI name="dots-vertical" size={20} color="#fff" />
            </TouchableOpacity>

          </View>
        

          <TouchableOpacity style={styles.joinBtnVideo} onPress={()=>navigation.navigate('LiveStream')}>
            <Text style={styles.joinText}>Join Now</Text>
          </TouchableOpacity>

          {/* Chips on video */}
          <View style={styles.videoChipsRow}>
            {["HOTR", "Lagos", "English", "Worship"].map((chip) => (
              <View key={chip} style={styles.chipVideo}>
                <Text style={styles.chipTextVideo}>{chip}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Top HUD overlay */}
        <View style={styles.topRow}>


          
          <View style={styles.topRightGroup}>
         
         

            {/* Close button */}
            <TouchableOpacity activeOpacity={0.8} onPress={()=>navigation.navigate('Home')}>
              <MI name="arrow-back-ios" size={17} color="#fff" />
            </TouchableOpacity>
          </View>




          <View style={styles.topLeftGroup}>
            <View style={styles.livePill}>
              <Text style={styles.liveText}>Live</Text>
            </View>
            <View style={styles.viewersPill}>
              <MCI name="eye" size={14} color="#fff" />
              <Text style={styles.viewersText}>70</Text>
            </View>
          </View>

        </View>

        

        {/* Floating vertical icons (heart & calendar) */}
        <View style={styles.floatingIcons}>

       


          <TouchableOpacity style={styles.floatingBtn}>
            <MCI name="heart-outline" size={26} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.floatingBtn}>
            <MCI name="calendar-month-outline" size={26} color="#fff" />
          </TouchableOpacity>

          
        </View>
      </View>

      {/* Content below video */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Card */}
        <ChurchCard
          image={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU",
          }}
          title="HOTR, Lagos"
          subtitle="123,345,749 monthly Viewers"
          description="House on the Rock is an Evangelical Christian Church headquartered in Lagos, Nigeria. It is well known for its annual musical concert, The Experience (World's Largest Gospel Concert), which features both local and international gospel musicians."
        />

        {/* Popular */}
        <SectionHeader title="Popular" />
        {Array.from({ length: 3 }).map((_, i) => (
          <PopularItem key={i} />
        ))}

        {/* Similar Live Streams */}
        <SectionHeader title="Similar Live Streams" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {Array.from({ length: 5 }).map((_, i) => (
            <LiveStreamCard key={i} />
          ))}
        </ScrollView>

        {/* Similar Churches */}
        <SectionHeader title="Similar Churches" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {Array.from({ length: 6 }).map((_, i) => (
            <ChurchCircle key={i} />
          ))}
        </ScrollView>
      </ScrollView>

      {/* Slide-out Menu */}
      {menuOpen && <Pressable style={styles.backdrop} onPress={closeMenu} />}
      <Animated.View
        pointerEvents={menuOpen ? "auto" : "none"}
        style={[styles.drawer, { transform: [{ translateX: drawerX }] }]}
      >
        {/* <Text style={styles.drawerTitle}>Dropdown</Text> */}
        <View style={styles.drawerList}>
          <MenuItem icon={<MI name="share" size={20} color="#fff" />} label="Share" />
          <MenuItem
            icon={<Icon2 name="download" size={20} color="#fff" />}
            label="Save for later"
          />
          <MenuItem icon={<MCI name="volume-mute" size={20} color="#fff" />} label="Mute" />
          <MenuItem icon={<MCI name="flag-outline" size={20} color="#fff" />} label="Report" />
          <MenuItem icon={<MCI name="translate" size={20} color="#fff" />} label="Language" />
        </View>
      </Animated.View>



      <View style={{backgroundColor:'white', height:50}}></View>
    </View>
  );
}

/* ---------- Components ---------- */
function ChurchCard({ image, title, subtitle, description }) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.verified}>Verified</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
    </View>
  );
}

function SectionHeader({ title }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity>
        <Text style={styles.moreText}>More</Text>
      </TouchableOpacity>
    </View>
  );
}

function PopularItem() {
  return (
    <View style={styles.popularItem}>
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU",
        }}
        style={styles.popularImage}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.popularTitle}>House on the Rock</Text>
        <Text style={styles.popularSubtitle}>Sunday Service</Text>
      </View>
      <TouchableOpacity>
        <MCI name="dots-vertical" size={22} color="#000" />
      </TouchableOpacity>
    </View>
  );
}

function LiveStreamCard() {
  return (
    <View style={styles.liveCard}>
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU",
        }}
        style={styles.liveImage}
      />
      <Text style={styles.liveTitle}>Shiloh 2025</Text>
      <Text style={styles.liveSubtitle}>Living Faith Church</Text>
    </View>
  );
}

function ChurchCircle() {
  return (
    <View style={styles.churchCircle}>
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxQ3d0NGP_bRb6Fu8vDhBQWesoj2WIGSY8tiqZux1NAlMRHK6t9LMYc5eJwx1OZLqtzAE&usqp=CAU",
        }}
        style={styles.churchImage}
      />
      <Text style={styles.churchName}>Pastor Segun</Text>
    </View>
  );
}

function MenuItem({ icon, label, onPress }) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={styles.menuIconWrap}>{icon}</View>
      <Text style={styles.menuLabel}>{label}</Text>
      <MCI name="chevron-right" size={18} color="#9aa0a6" />
    </TouchableOpacity>
  );
}

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },

  /* Video */
  videoContainer: {
    width: "100%",
    height: height * 0.4,
    backgroundColor: "#000",
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  titleOnVideo: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 10,
  },
  joinBtnVideo: {
   backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  joinText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  videoChipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chipVideo: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  chipTextVideo: { color: "#fff", fontSize: 12 },

  /* HUD */
  topRow: {
    position: "absolute",
    top: scale(40),
    left: scale(16),
    right: scale(16),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 5,
  },
  topLeftGroup: { flexDirection: "row", alignItems: "center", gap: 8 },
  topRightGroup: { flexDirection: "row", alignItems: "center", gap: 14 },
  livePill: {
    backgroundColor: "#E11D48",
    paddingHorizontal: 10,
    height: 24,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  liveText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  viewersPill: {
    backgroundColor: "rgba(0,0,0,0.55)",
    height: 24,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  viewersText: { color: "#fff", fontSize: 12 },

  /* Floating icons */
  floatingIcons: {
    position: "absolute",
    right: 65,
    bottom: 50,
    alignItems: "center",
    flexDirection:'row',

    gap: 20,
  },
  floatingBtn: {
    backgroundColor: "rgba(0,0,0,0.4)",
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },

  /* Scroll */
  scrollArea: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },

  /* Card */
  card: {
    backgroundColor: "#f5f5f5",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 20,
  },
  cardImage: { width: "100%", height: 180, resizeMode: "cover" },
  cardContent: { padding: 14 },
  verified: { color: "#2563eb", fontSize: 12, marginBottom: 4 },
  cardTitle: { color: "#000", fontSize: 18, fontWeight: "700" },
  cardSubtitle: { color: "#555", fontSize: 13, marginVertical: 4 },
  cardDescription: { color: "#333", fontSize: 13, lineHeight: 18 },

  /* Section */
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 20,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#000" },
  moreText: { fontSize: 14, color: "#2563eb" },

  /* Popular */
  popularItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#ccc",
  },
  popularImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  popularTitle: { fontSize: 16, fontWeight: "600", color: "#000" },
  popularSubtitle: { fontSize: 13, color: "#555" },

  /* Live Stream */
  liveCard: {
    width: 140,
    marginRight: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 6,
    
  },
  liveImage: { width: "100%", height: 100, borderRadius: 8 },
  liveTitle: { fontSize: 14, fontWeight: "600", marginTop: 6 },
  liveSubtitle: { fontSize: 12, color: "#666" },

  /* Church Circle */
  churchCircle: { alignItems: "center", marginRight: 16 },
  churchImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 6 },
  churchName: { fontSize: 12, color: "#000" },

  /* Drawer */
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: Math.min(300, Math.round(width * 0.78)),
    backgroundColor: "#111316",
    paddingTop: scale(70),
    paddingHorizontal: 16,
    zIndex: 10,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: "rgba(255,255,255,0.08)",
  },
  drawerTitle: { color: "#9aa0a6", fontSize: 12, marginBottom: 8 },
  drawerList: {
    backgroundColor: "#0f1114",
    borderRadius: 10,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(255,255,255,0.06)",
    gap: 12,
  },
  menuIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { color: "#fff", fontSize: 15, flex: 1 },
});
