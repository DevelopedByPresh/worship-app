// GroupDiscussionsScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Platform,
} from "react-native";
import { Ionicons, Entypo } from "@expo/vector-icons";

import { useNavigation } from '@react-navigation/native';

const COLORS = {
  bg: "#F5F6F9",
  card: "#FFFFFF",
  text: "#1C1C1E",
  sub: "#6B7280",
  divider: "#EEF0F4",
  primary: "#3D35FF",
};

const FEED_POSTS = [
  {
    id: "1",
    category: "live testimony",
    user: "Blessing John",
    time: "Posted 4:15pm",
    body:
      "I’ve been struggling with anxiety for months, and last week’s study on Philippians 4:6-7 really struck me...",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    id: "2",
    category: "live testimony",
    user: "Blessing John",
    time: "Posted 4:15pm",
    body:
      "I’ve been struggling with anxiety for months, and last week’s study on Philippians 4:6-7 really struck me...",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },

  {
    id: "3",
    category: "live testimony",
    user: "Blessing John",
    time: "Posted 4:15pm",
    body:
      "I’ve been struggling with anxiety for months, and last week’s study on Philippians 4:6-7 really struck me...",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },


   {
    id: "4",
    category: "live testimony",
    user: "Blessing John",
    time: "Posted 4:15pm",
    body:
      "I’ve been struggling with anxiety for months, and last week’s study on Philippians 4:6-7 really struck me...",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },


];

const DISCUSSIONS = [
  {
    id: "a",
    title: "Pinned Announcements",
    rating: 4.8,
    topics: "329+ topics",
    desc:
      "Welcome to our community, this is where we get to know about each other",
  },
  {
    id: "b",
    title: "Live Testimony",
    rating: 4.8,
    topics: "329+ topics",
    desc:
      "Welcome to our community, this is where we get to know about each other",
  },
  {
    id: "c",
    title: "Questions",
    rating: 4.8,
    topics: "329+ topics",
    desc:
      "Welcome to our community, this is where we get to know about each other",
  },
  {
    id: "d",
    title: "Wordstudy Manual",
    rating: 4.8,
    topics: "329+ topics",
    desc:
      "Welcome to our community, this is where we get to know about each other",
  },



    {
    id: "e",
    title: "Wordstudy Manual",
    rating: 4.8,
    topics: "329+ topics",
    desc:
      "Welcome to our community, this is where we get to know about each other",
  },
];

const StarRow = ({ rating = 0 }) => {
  const whole = Math.floor(rating);
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Ionicons
          key={i}
          name={i < whole ? "star" : "star-outline"}
          size={12}
          color="#F59E0B"
          style={{ marginRight: 2 }}
        />
      ))}
      <Text style={[styles.meta, { marginLeft: 6 }]}>{rating.toFixed(1)}</Text>
    </View>
  );
};

export default function GroupDiscussions() {

    const navigation = useNavigation()

  const [filter] = useState("Trending"); 
  const [tab, setTab] = useState("Feed"); 






  return (
    <View style={styles.root}>

           {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={()=>navigation.navigate('GroupEvents')}>
            <Ionicons name="chevron-back" size={28} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Group Discussions</Text>
          <TouchableOpacity style={styles.headerBtn}>
            <Entypo name="dots-three-vertical" size={16} color={COLORS.text} />
          </TouchableOpacity>
        </View>






      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
     

        {/* Top pills: All / Trending / My Activity */}
        <View style={styles.pillsRow}>
          {["All", "Trending", "My Activity"].map((p) => {
            const active = p === filter;
            return (
              <View
                key={p}
                style={[
                  styles.pill,
                  active && { backgroundColor: COLORS.primary },
                ]}
              >
                <Text
                  style={[
                    styles.pillText,
                    active && { color: "#fff", fontWeight: "700" },
                  ]}
                >
                  {p}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Sub tabs: Feed / Discussion */}
        <View style={styles.subTabs}>
          {["Feed", "Discussion"].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setTab(t)}
              style={[
                styles.subTab,
                tab === t && { borderBottomColor: COLORS.primary },
              ]}
            >
              <Text
                style={[styles.subTabText, tab === t && { color: COLORS.primary }]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        {tab === "Feed" ? (
          <>
            {/* Composer */}
            <View style={styles.composer}>
              <Image
                source={{ uri: "https://randomuser.me/api/portraits/women/65.jpg" }}
                style={styles.avatar}
              />
              <TextInput
                placeholder="Write your post"
                placeholderTextColor={COLORS.sub}
                style={styles.input}
              />
              <Ionicons name="send" size={18} color={COLORS.primary} />
            </View>

            {/* Feed posts */}
            {FEED_POSTS.map((p) => (
                <TouchableOpacity onPress={()=>navigation.navigate('GroupLeadership')} activeOpacity={0.9} key={p.id} >

              
              <View key={p.id} style={styles.postCard}>
                <Text style={styles.postedIn}>
                  Posted in{" "}
                  <Text style={{ color: COLORS.primary, fontWeight: "700" }}>
                    {p.category}
                  </Text>
                </Text>

                <View style={styles.postHeader}>
                  <Image source={{ uri: p.avatar }} style={styles.avatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.userName}>{p.user}</Text>
                    <Text style={styles.meta}>{p.time}</Text>
                  </View>
                  <Ionicons name="ellipsis-vertical" size={16} color={COLORS.sub} />
                </View>

                <Text style={styles.body}>{p.body}</Text>
              </View>
                </TouchableOpacity>
            ))}
          </>
        ) : (
          <>
            {DISCUSSIONS.map((d) => (
                 <TouchableOpacity onPress={()=>navigation.navigate('GroupLeadership')} activeOpacity={0.9} key={d.id}>
              <View key={d.id} style={styles.topicCard}>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={styles.topicTitle}>{d.title}</Text>
                  <TouchableOpacity>
                    <Text style={styles.joinLink}>Join Discussion</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.topicMetaRow}>
                  <StarRow rating={d.rating} />
                  <Text style={styles.dot}>•</Text>
                  <Text style={styles.meta}>{d.topics}</Text>
                </View>

                <Text style={styles.topicDesc}>{d.desc}</Text>
              </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

/* ---------- styles ---------- */
const SHADOW =
  Platform.OS === "ios"
    ? {
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      }
    : { elevation: 2 };

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg, marginTop:40 },
  container: { padding: 16 },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal:5
  },
  headerBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  headerTitle: {
    position: "absolute",
    left: 0, right: 0, textAlign: "center",
    fontSize: 18, fontWeight: "700", color: COLORS.text,
    
  },

  pillsRow: { flexDirection: "row", marginTop: 6, marginBottom: 8, marginTop:10 },
  pill: {
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
    backgroundColor: "#E5E7EB", marginRight: 10,
  },
  pillText: { fontSize: 13, color: COLORS.text },

  subTabs: {
    flexDirection: "row",
    borderBottomWidth: 1, borderBottomColor: COLORS.divider,
    marginBottom: 10,
    marginTop:15
  },
  subTab: {
    paddingBottom: 8, marginRight: 20,
    borderBottomWidth: 2, borderBottomColor: "transparent",
  },
  subTabText: { fontSize: 14, fontWeight: "700", color: "#9CA3AF" },

  /* Feed */
  composer: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#F8FAFC", padding: 10,
    borderRadius: 12, marginBottom: 14, borderWidth: 1, borderColor: COLORS.divider,
  },
  avatar: { width: 34, height: 34, borderRadius: 17 },
  input: { flex: 1, marginHorizontal: 10, fontSize: 14, color: COLORS.text },

  postCard: {
    backgroundColor: COLORS.card, borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: COLORS.divider, marginBottom: 12, ...SHADOW,
  },
  postedIn: { fontSize: 13, color: COLORS.text, marginBottom: 8 },
  postHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8, gap: 10 },
  userName: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  meta: { fontSize: 12, color: COLORS.sub },
  body: { fontSize: 14, color: COLORS.text },

  /* Discussion */
  topicCard: {
    backgroundColor: COLORS.card, borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: COLORS.divider, marginBottom: 12, ...SHADOW,
  },
  topicTitle: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  joinLink: { color: COLORS.primary, fontSize: 13, fontWeight: "700" },
  topicMetaRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  dot: { marginHorizontal: 6, color: COLORS.sub },
  topicDesc: { marginTop: 6, fontSize: 13, color: COLORS.sub, lineHeight: 18 },
});
