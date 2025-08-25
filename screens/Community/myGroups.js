// MyGroupScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from '@react-navigation/native';

const COLORS = {
  bg: "#F5F6F9",
  card: "#FFFFFF",
  text: "#1C1C1E",
  sub: "#6B7280",
  divider: "#EEF0F4",
  primary: "#6C63FF",
  primaryDark: "#4F46E5",
  chip: "#F1F2F6",
};

const group = {
  name: "Daystar Word Study Team",
  subtitle: "Daystar Bible Study Team",
  image: "https://plus.unsplash.com/premium_photo-1715588660901-f559d25356e7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJpYmxlJTIwc3R1ZHl8ZW58MHx8MHx8fDA%3D",
  description:
    "Worship is powered by people like you. Your donation helps stream services, build faith tools, and keep the app subsidized for churches worldwide.",
};

const avatars = [
  "https://randomuser.me/api/portraits/men/12.jpg",
  "https://randomuser.me/api/portraits/women/32.jpg",
  "https://randomuser.me/api/portraits/men/56.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/men/23.jpg",
];

const activities = [
  {
    id: "1",
    title: "Group Events",
    subtitle: "2 events upcoming",
    icon: "calendar-outline",
    bg: "#F3E8FF",
    moveTo:'GroupEvents'
  },
  {
    id: "2",
    title: "Group resources",
    subtitle: "Group guide and tools",
    icon: "folder-outline",
    bg: "#E0F2FE",
       moveTo:'MyGroups'
  },
  {
    id: "3",
    title: "Group Discussions",
    subtitle: "5 new posts",
    icon: "chatbubble-outline",
    bg: "#DCFCE7",
     moveTo:'MyGroups'
  },
  {
    id: "4",
    title: "Group Leadership",
    subtitle: "Admin and leaders",
    icon: "people-outline",
    bg: "#FEE2E2",
     moveTo:'MyGroups'
  },
];

const AvatarStack = ({ uris, extra }) => (
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    {uris.map((u, i) => (
      <Image
        key={u + i}
        source={{ uri: u }}
        style={[
          styles.avatar,
          { marginLeft: i === 0 ? 0 : -10, zIndex: uris.length - i },
        ]}
      />
    ))}
    <View style={styles.extraAvatar}>
      <Text style={styles.extraText}>{extra}</Text>
    </View>
  </View>
);









export default function MyGroups() {

        const navigation = useNavigation()











  return (
    <View style={styles.root}>



        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={()=>navigation.navigate('AllGroups')}>
            <Ionicons name="chevron-back" size={28} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Groups</Text>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="ellipsis-vertical" size={18} color={COLORS.text} />
          </TouchableOpacity>
        </View>


            


      <ScrollView contentContainerStyle={styles.container}>


        <View style={styles.communityRow}>
                  <Image source={{uri:'https://plus.unsplash.com/premium_photo-1715588659455-b8d873103e25?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJpYmxlJTIwc3R1ZHl8ZW58MHx8MHx8fDA%3D'}} style={styles.logo} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.communityName}>Daystar Word Study Team</Text>
                    <Text style={styles.communitySub}>Daystar Bible Study Team</Text>
                  </View>
               
                 
                </View>

     

        {/* Group Banner */}
        <View style={styles.bannerCard}>
          <Image source={{ uri: group.image }} style={styles.bannerImage} />
        </View>

        {/* About Section */}
        <Text style={styles.sectionTitle}>About this group</Text>
        <Text style={styles.aboutText}>{group.description}</Text>

        {/* Activities */}
        <Text style={styles.sectionTitle}>Group Activities</Text>
        <View style={styles.activityGrid}>
          {activities.map((a) => (
            <TouchableOpacity key={a.id} style={[styles.activityCard, { backgroundColor: a.bg }]} onPress={()=>navigation.navigate(a?.moveTo)}>
              <Ionicons name={a.icon} size={20} color={COLORS.primaryDark} />
              <Text style={styles.activityTitle}>{a.title}</Text>
              <Text style={styles.activitySub}>{a.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Members */}
        <Text style={styles.sectionTitle}>Members</Text>
        <AvatarStack uris={avatars} extra="+282" />

        {/* Leave Group */}
        <TouchableOpacity style={styles.leaveBtn}>
          <Text style={styles.leaveText}>Leave Group</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/* Styles */
const SHADOW =
  Platform.OS === "ios"
    ? {
        shadowColor: "#000000",
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      }
    : { elevation: 3 };

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg, marginTop:50 },
  container: { padding: 16, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 48,
  },
  headerBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },

  bannerCard: {
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.divider,
    marginBottom: 16,
    ...SHADOW,
    marginTop:20
  },
  bannerImage: { width: "100%", height: 140 },
  groupName: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  groupSub: { fontSize: 13, color: COLORS.sub, marginTop: 2 },

  sectionTitle: { marginTop: 18, marginBottom: 6, fontSize: 15, fontWeight: "700", color: COLORS.text },
  aboutText: { fontSize: 13, color: COLORS.sub, lineHeight: 18 },

  activityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },
  activityCard: {
    width: "48%",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  activityTitle: { fontSize: 14, fontWeight: "700", marginTop: 8, color: COLORS.text },
  activitySub: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

  avatar: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: COLORS.card },
  extraAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -10,
  },
  extraText: { color: "#fff", fontSize: 12, fontWeight: "700" },

  leaveBtn: {
    marginTop: 24,
    backgroundColor: COLORS.primaryDark,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    ...SHADOW,
  },
  leaveText: { color: "#fff", fontSize: 15, fontWeight: "700" },


    communityRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  logo: { width: 46, height: 46, borderRadius: 23, marginRight: 12 },
  communityName: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  communitySub: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

});
