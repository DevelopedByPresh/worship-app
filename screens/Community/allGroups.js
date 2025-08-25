// AllGroupsScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  FlatList,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { useNavigation } from '@react-navigation/native';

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
};

const avatars = [
  "https://randomuser.me/api/portraits/men/12.jpg",
  "https://randomuser.me/api/portraits/women/32.jpg",
  "https://randomuser.me/api/portraits/men/56.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/men/23.jpg",
];

const groups = [
  {
    id: "1",
    name: "Prayer Warriors",
    subtitle: "Weekly Prayer meetings",
    image: "https://plus.unsplash.com/premium_photo-1661306437817-8ab34be91e0c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29uY2VydHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: "2",
    name: "Daystar Word Study team",
    subtitle: "Daystar Bible Study Team",
    image: "https://images.unsplash.com/photo-1522158637959-30385a09e0da?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29uY2VydHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: "3",
    name: "Welfare Team",
    subtitle: "Weekly Prayer meetings",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uY2VydHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: "4",
    name: "Benevolence Team",
    subtitle: "Weekly Prayer meetings",
    image: "https://plus.unsplash.com/premium_photo-1661306437817-8ab34be91e0c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29uY2VydHxlbnwwfHwwfHx8MA%3D%3D",
  },
];

const FILTERS = ["All", "New", "Most Active", "Least Active"];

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

const GroupCard = ({ item }) => (
  <LinearGradient
    colors={["#F9FAFB", "#F3F0FF"]}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={styles.groupCard}
  >
    <View style={styles.cardTop}>
      <Text style={styles.activeLabel}> 6 Activities this week</Text>
      <TouchableOpacity style={styles.leaveBtn}>
        <Text style={styles.leaveText}>Leave Group</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.cardRow}>
      <Image source={{ uri: item.image }} style={styles.groupImage} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.groupName}>{item.name}</Text>
        <Text style={styles.groupSub}>{item.subtitle}</Text>
      </View>
    </View>

    <View style={styles.cardBottom}>
      <AvatarStack uris={avatars} />
      <TouchableOpacity style={styles.detailsRow}>
        <Text style={styles.detailsText}>See group details</Text>
        <Ionicons name="chevron-forward" size={16} color={COLORS.sub} />
      </TouchableOpacity>
    </View>
  </LinearGradient>
);








export default function AllGroups() {
    const navigation = useNavigation()
  const [active, setActive] = useState("Most Active");

  return (
    <View style={styles.root}>


           {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={()=>navigation.navigate('Community')}>
            <Ionicons name="chevron-back" size={28} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>All groups</Text>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="ellipsis-vertical" size={18} color={COLORS.text} />
          </TouchableOpacity>
        </View>

           {/* Filter Tabs */}
        <View style={styles.filterRow}>
          {FILTERS.map((f) => {
            const selected = f === active;
            return (
              <TouchableOpacity
                key={f}
                style={[styles.filterBtn, selected && styles.filterBtnActive]}
                onPress={() => setActive(f)}
              >
                <Text style={[styles.filterText, selected && styles.filterTextActive]}>
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>




      <ScrollView contentContainerStyle={styles.container}>
     

     

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.sub} />
          <TextInput
            placeholder="Search"
            placeholderTextColor={COLORS.sub}
            style={styles.searchInput}
          />
          <TouchableOpacity>
            <Ionicons name="options-outline" size={18} color={COLORS.sub} />
          </TouchableOpacity>
        </View>

        {/* Groups */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My groups</Text>
          <TouchableOpacity style={styles.actionRow} onPress={()=>navigation.navigate('MyGroups')}>
            <Text style={styles.actionText}>See All</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.sub} />
          </TouchableOpacity>
        </View>

        {groups.map((g) => (
          <GroupCard key={g.id} item={g} />
        ))}
      </ScrollView>

      <View style={{height:50}}></View>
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
  root: { flex: 1, backgroundColor: COLORS.bg, marginTop:40 },
  container: { padding: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
    paddingHorizontal:5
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

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    marginBottom: 16,
    paddingHorizontal:15
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
  },
  filterBtnActive: {
    backgroundColor: COLORS.primaryDark,
  },
  filterText: { fontSize: 13, color: COLORS.text },
  filterTextActive: { color: "#fff", fontWeight: "700" },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.divider,
    marginBottom: 16,
    ...SHADOW,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 14,
    color: COLORS.text,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    marginTop:20
  },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: COLORS.text },
  actionRow: { flexDirection: "row", alignItems: "center" },
  actionText: { fontSize: 13, color: COLORS.sub, marginRight: 2 },

  groupCard: {
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.divider,
    padding: 14,
    marginBottom: 14,
    ...SHADOW,
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  activeLabel: { fontSize: 12, color: "#F97316", fontWeight: "700" },
  leaveBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  leaveText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  cardRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  groupImage: { width: 46, height: 46, borderRadius: 12 },
  groupName: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  groupSub: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  detailsRow: { flexDirection: "row", alignItems: "center" },
  detailsText: { fontSize: 12, color: COLORS.sub, marginRight: 4 },

  avatar: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: COLORS.card },
});
