// CommunityScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get("window");
const COLORS = {
  bg: "#F5F6F9",
  card: "#FFFFFF",
  text: "#1C1C1E",
  sub: "#6B7280",
  divider: "#EEF0F4",
  primary: "#6C63FF",
  primaryDark: "#4F46E5",
  lavender: "#EFEAFF",
  chip: "#F1F2F6",
  success: "#22C55E",
};

const IMAGES = {
  logo:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Antu_kthememgr.svg/240px-Antu_kthememgr.svg.png",
  preacher:
    "https://images.unsplash.com/photo-1520975571570-ee0e76b6a8bb?q=80&w=1080&auto=format&fit=crop",
  groupThumb:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1080&auto=format&fit=crop",
  post1:
    "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1080&auto=format&fit=crop",
  post2:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1080&auto=format&fit=crop",
  post3:
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1080&auto=format&fit=crop",
  devo:
    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uY2VydHxlbnwwfHwwfHx8MA%3D%3D",
  avatars: [
    "https://randomuser.me/api/portraits/men/5.jpg",
    "https://randomuser.me/api/portraits/men/3.jpg",
    "https://randomuser.me/api/portraits/men/5.jpg",
    "https://randomuser.me/api/portraits/men/3.jpg",
    "https://randomuser.me/api/portraits/men/70.jpg",
  ],
};

const posts = [
  {
    id: "1",
    image: require('../../images/event.png'),
    title: "Excited for our upcoming fellowship night",
    when: "Thu 29 June, 05:00 pm",
    tags: ["Community", "Fellowship"],
    day: "29",
    month: "June",
    liked: false,
  },
  {
    id: "2",
    image: require('../../images/event.png'),
    title: "Join us for the Sunday worship experience",
    when: "Sun 2 July, 10:00 am",
    tags: ["Worship"],
    day: "02",
    month: "July",
    liked: true,
  },
  {
    id: "3",
    image: require('../../images/event.png'),
    title: "Youth hangout & game night",
    when: "Fri 7 July, 06:30 pm",
    tags: ["Youth", "Games"],
    day: "07",
    month: "July",
    liked: false,
  },
];

const SectionHeader = ({ title, action = "More" }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <TouchableOpacity style={styles.actionRow}>
      <Text style={styles.actionText}>{action}</Text>
      <Ionicons name="chevron-forward" size={16} color={COLORS.sub} />
    </TouchableOpacity>
  </View>
);

const Chip = ({ text, icon }) => (
  <View style={styles.chip}>
    {icon ? <Ionicons name={icon} size={12} color={COLORS.sub} style={{ marginRight: 6 }} /> : null}
    <Text style={styles.chipText}>{text}</Text>
  </View>
);

const AvatarStack = ({ uris }) => (
  <View style={{ flexDirection: "row" }}>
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
  </View>
);

const AnnouncementCard = () => (
  <View style={[styles.card, { padding: 14 }]}>
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View style={{ flex: 1, paddingRight: 10 }}>
        <Text style={styles.annTitle}>Sunday Service Update</Text>
        <Text numberOfLines={2} style={styles.annSub}>
          Join us for a special service this Sunday with Pastor Smith, 10:00am.
        </Text>
        <TouchableOpacity activeOpacity={0.8} style={styles.cta}>
          <Text style={styles.ctaText}>Add to Calendar</Text>
        </TouchableOpacity>
      </View>
      <Image source={require('../../images/oy.png')} style={styles.annImage} />
    </View>
  </View>
);

const GroupCard = () => (
  <LinearGradient
    colors={["#F3F0FF", "#FFFFFF"]}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={[styles.card, { padding: 14 }]}
  >
    <View style={styles.groupTopRow}>
      <Chip text="POPULAR GROUP" />
      <TouchableOpacity style={styles.leaveBtn}>
        <Text style={styles.leaveText}>Leave Group</Text>
      </TouchableOpacity>
    </View>

    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}>
      <Image source={{ uri: IMAGES.groupThumb }} style={styles.groupThumb} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.groupName}>Prayer Warriors</Text>
        <Text style={styles.groupMeta}>Weekly Prayer Meeting</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={COLORS.sub} />
    </View>

    <View style={styles.groupBottomRow}>
      <AvatarStack uris={IMAGES.avatars} />
      <Text style={styles.groupCount}>18k group members</Text>
      <Ionicons name="ellipsis-horizontal" size={18} color={COLORS.sub} />
    </View>
  </LinearGradient>
);

const PostCard = ({ item }) => {
  const cardW = width * 0.72;
  return (
    <View style={[styles.postCard, { width: cardW }]}>
      <View style={{ position: "relative" }}>
        <Image source={item.image} style={styles.postImage} />

        {/* Date pill */}
        <View style={styles.datePill}>
          <Text style={styles.dateDay}>{item.day}</Text>
          <Text style={styles.dateMonth}>{item.month}</Text>
        </View>

        {/* Heart + menu */}
        <View style={styles.postActions}>
          <TouchableOpacity style={styles.iconBadge}>
            <Ionicons
              name={item.liked ? "heart" : "heart-outline"}
              size={16}
              color={item.liked ? "#EF4444" : COLORS.card}
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconBadge, { marginTop: 8 }]}>
            <Ionicons name="ellipsis-vertical" size={14} color={COLORS.card} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ padding: 12 }}>
        <Text style={styles.postTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.whenRow}>
          <Ionicons name="time-outline" size={14} color={COLORS.sub} />
          <Text style={styles.whenText}>{item.when}</Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
          <Ionicons name="eye-outline" size={14} color={COLORS.sub} />
          <Text style={styles.viewing}>Viewing</Text>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 8 }}>
          {item.tags.map((t) => (
            <Chip key={t} text={t} />
          ))}
        </View>
      </View>
    </View>
  );
};

const DevotionalCard = () => (
  <View style={[styles.card, { padding: 10 }]}>
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Image source={{ uri: IMAGES.devo }} style={styles.devoThumb} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.devoTitle}>Scripture of the Day</Text>
        <Text style={styles.devoText} numberOfLines={2}>
          “But those who hope in the Lord will renew their strength…” (Isaiah 40:31)
        </Text>
        <View style={{ flexDirection: "row", marginTop: 6 }}>
          <Chip text="Discipline" />
        </View>
      </View>
    </View>
  </View>
);







export default function Community() {

    const navigation = useNavigation()












  return (
    <View style={styles.root}>


          {/* Header */}
        <View style={styles.headerWrap}>
          <TouchableOpacity style={styles.headerBtn} onPress={()=>navigation.navigate('Home')}>
            <Ionicons name="chevron-back" size={30} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Community</Text>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="ellipsis-vertical" size={18} color={COLORS.text} />
          </TouchableOpacity>
        </View>





      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      

        {/* Community info */}
        <View style={styles.communityRow}>
          <Image source={require('../../images/dayStar.png')} style={styles.logo} />
          <View style={{ flex: 1 }}>
            <Text style={styles.communityName}>Daystar</Text>
            <Text style={styles.communitySub}>Your Church Community</Text>
          </View>
          <TouchableOpacity onPress={()=>navigation.navigate('AllGroups')}>
             <Ionicons name="chevron-forward" size={25} color={COLORS.sub} />

          </TouchableOpacity>
         
        </View>

        {/* Announcements */}
        <SectionHeader title="Announcements" />
        <AnnouncementCard />

        {/* My groups */}
        <SectionHeader title="My groups" action="See All" />
        <GroupCard />

        {/* Latest Community Posts */}
        <SectionHeader title="Latest Community Posts" />
        <FlatList
          data={posts}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <PostCard item={item} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 16 }}
          ItemSeparatorComponent={() => <View style={{ width: 14 }} />}
        />

        {/* Daily Devotional */}
        <SectionHeader title="Daily Devotional" />
        <DevotionalCard />

        <View style={{ height: 24 }} />
      </ScrollView>

      <View style={{height:50}}></View>
    </View>
  );
}

/* ---------- styles ---------- */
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
  root: { flex: 1, backgroundColor: COLORS.bg,marginTop:30 },
  container: { padding: 16 },
  headerWrap: {
    height: 58,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    
  },
  headerBtn: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },

  communityRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  logo: { width: 46, height: 46, borderRadius: 23, marginRight: 12 },
  communityName: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  communitySub: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

  sectionHeader: {
    marginTop: 30,
    marginBottom: 8,
    paddingHorizontal: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: COLORS.text },
  actionRow: { flexDirection: "row", alignItems: "center" },
  actionText: { fontSize: 13, color: COLORS.sub, marginRight: 2 },

  card: {
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.divider,
    ...SHADOW,
  },

  /* Announcement */
  annTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  annSub: { marginTop: 6, fontSize: 12, color: COLORS.sub, lineHeight: 16 },
  annImage: { width: 110, height: 110, borderRadius: 12, marginLeft: 8 },
  cta: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.primaryDark,
  },
  ctaText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  /* Groups */
  groupTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leaveBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  leaveText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  groupThumb: { width: 44, height: 44, borderRadius: 12 },
  groupName: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  groupMeta: { marginTop: 2, fontSize: 12, color: COLORS.sub },
  groupBottomRow: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  groupCount: { color: COLORS.sub, fontSize: 12, marginLeft: -6, flex: 1, marginHorizontal: 10 },

  /* Avatars */
  avatar: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: COLORS.card },

  /* Posts */
  postCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    overflow: "hidden",
    ...SHADOW,
  },
  postImage: { width: "100%", height: 180 },
  datePill: {
    position: "absolute",
    top: 10,
    left: 10,
    width: 44,
    height: 54,
    borderRadius: 12,
    backgroundColor: "rgba(28,28,30,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  dateDay: { color: "#fff", fontWeight: "800", fontSize: 16, lineHeight: 18 },
  dateMonth: { color: "#E5E7EB", fontSize: 11, marginTop: 2 },
  postActions: { position: "absolute", top: 10, right: 10, alignItems: "flex-end" },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  postTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  whenRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  whenText: { marginLeft: 6, color: COLORS.sub, fontSize: 12 },
  viewing: { marginLeft: 6, color: COLORS.sub, fontSize: 12 },

  /* Chips */
  chip: {
    backgroundColor: COLORS.chip,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 8,
  },
  chipText: { fontSize: 11, color: COLORS.sub, fontWeight: "700" },

  /* Devotional */
  devoThumb: { width: 88, height: 62, borderRadius: 12 },
  devoTitle: { fontSize: 13, fontWeight: "800", color: COLORS.text },
  devoText: { marginTop: 4, fontSize: 12, color: COLORS.sub, lineHeight: 16 },
});
