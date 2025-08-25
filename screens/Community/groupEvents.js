// GroupEventsScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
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
  success: "#22C55E",
};

const tabs = ["All", "Events", "Trainings", "Outreaches"];

const events = [
  {
    id: 1,
    title: "Pray for the World Special Conference - 2025",
    date: "Thur 26 June, 9pm",
    category: "Worship",
    status: "Going",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=500&q=60",
    upcoming: true,
  },


   {
    id: 2,
    title: "Pray for the World Special Conference - 2025",
    date: "Thur 26 June, 9pm",
    category: "Worship",
    status: "Going",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=500&q=60",
    upcoming: true,
  },


   {
    id: 3,
    title: "Pray for the World Special Conference - 2025",
    date: "Thur 26 June, 9pm",
    category: "Worship",
    status: "Going",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=500&q=60",
    upcoming: true,
  },
  {
    id: 4,
    title: "Pray for the World Special Conference - 2025",
    date: "Thur 26 June, 9pm",
    category: "Worship",
    status: "Going",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=500&q=60",
    upcoming: false,
  },


    {
    id: 5,
    title: "Pray for the World Special Conference - 2025",
    date: "Thur 26 June, 9pm",
    category: "Worship",
    status: "Going",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=500&q=60",
    upcoming: false,
  },



    {
    id:62,
    title: "Pray for the World Special Conference - 2025",
    date: "Thur 26 June, 9pm",
    category: "Worship",
    status: "Going",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=500&q=60",
    upcoming: false,
  },
];





export default function GroupEvents() {


        const navigation = useNavigation()





  return (
    <View style={styles.root}>


       {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={()=>navigation.navigate('MyGroups')}>
            <Ionicons name="chevron-back" size={28} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Group Events</Text>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <TouchableOpacity style={styles.headerBtn}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn}>
              <Ionicons name="ellipsis-vertical" size={18} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>


        
        {/* Tabs */}
        <View style={styles.tabsRow}>
          {tabs.map((t, i) => {
            const active = t === "Events";
            return (
              <TouchableOpacity
                key={t}
                style={[styles.tab, active && styles.tabActive]}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {t}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>






      <ScrollView contentContainerStyle={styles.container}>
    


        {/* Search */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color={COLORS.sub} />
            <TextInput
              placeholder="Search"
              placeholderTextColor={COLORS.sub}
              style={{ flex: 1, marginLeft: 6, fontSize: 14 }}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={18} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* Upcoming Events */}
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        {events
          .filter((e) => e.upcoming)
          .map((e) => (
            <EventCard key={e.id} event={e} />
          ))}

        {/* Past Events */}
        <Text style={styles.sectionTitle}>Past Events</Text>
        {events
          .filter((e) => !e.upcoming)
          .map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
      </ScrollView>

      <View style={{height:50}}></View>
    </View>
  );
}

function EventCard({ event }) {

    const navigation = useNavigation()
  return (

    <TouchableOpacity  onPress={()=>navigation.navigate('GroupDiscussions')} activeOpacity={0.9}>

 
    <View style={styles.eventCard}>
      <Image source={{ uri: event.image }} style={styles.eventImage} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.eventTitle} numberOfLines={2}>
          {event.title}
        </Text>
        <Text style={styles.eventSub}>{event.date}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
          <Ionicons name="location-outline" size={14} color={COLORS.sub} />
          <Text style={styles.eventSub}>{event.category}</Text>
        </View>
      </View>
      <View style={{ alignItems: "flex-end", justifyContent: "space-between" }}>
         <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={16} color={COLORS.sub} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.statusBadge}>
          <Text style={styles.statusText}>{event.status}</Text>
        </TouchableOpacity>
       
      </View>
    </View>
       </TouchableOpacity>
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
  container: { padding: 16, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
    paddingHorizontal:5
  },
  headerBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },

  tabsRow: {
    flexDirection: "row",
    marginTop: 12,
    marginBottom: 16,
    justifyContent: "space-between",
    paddingHorizontal:10
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
  },
  tabActive: { backgroundColor: COLORS.primaryDark },
  tabText: { fontSize: 13, color: COLORS.text },
  tabTextActive: { color: "#fff", fontWeight: "700" },

  searchRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    flex: 1,
    height: 42,
    ...SHADOW,
    marginTop:15
  },
  filterBtn: {
    marginLeft: 12,
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    ...SHADOW,
  },

  sectionTitle: { fontSize: 15, fontWeight: "700", marginBottom: 10, color: COLORS.text, marginTop:10 },

  eventCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    alignItems: "flex-start",
    ...SHADOW,
  },
  eventImage: { width: 60, height: 60, borderRadius: 10 },
  eventTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  eventSub: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

  statusBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 5,
    marginTop:25
  },
  statusText: { fontSize: 12, fontWeight: "600", color: COLORS.success },
});
