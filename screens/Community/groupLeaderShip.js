// GroupLeadershipScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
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
  divider: "#E8EBF2",
  primaryStart: "#6C63FF",
  primaryEnd: "#4F46E5",
  pillBg: "#EFF1F5",
};

const TABS = ["Group Pastor", "Executives", "Sub teams"];

const EXECUTIVES = [
  {
    id: "1",
    name: "Kehinde Remi",
    role: "Group Lead",
    since: "2024",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Francis Ebuka",
    role: "Assistant Group Lead",
    since: "2024",
    photo:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "3",
    name: "Francis Ebuka",
    role: "Treasurer",
    since: "2024",
    photo:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "4",
    name: "Francis Ebuka",
    role: "Secretary",
    since: "2024",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
  },



    {
    id: "5",
    name: "Kehinde Remi",
    role: "Group Lead",
    since: "2024",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "6",
    name: "Francis Ebuka",
    role: "Assistant Group Lead",
    since: "2024",
    photo:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop",
  },
];







export default function GroupLeadershipScreen() {
      const navigation = useNavigation()
  const [activeTab, setActiveTab] = useState("Executives");







  return (
    <View style={styles.root}>

       {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={()=>navigation.navigate('GroupDiscussions')}>
            <Ionicons name="chevron-back" size={28} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Group Leadership</Text>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="ellipsis-vertical" size={18} color={COLORS.text} />
          </TouchableOpacity>
        </View>


          {/* Tabs */}
        <View style={styles.tabsRow}>
          {TABS.map((t) => {
            const active = t === activeTab;
            return (
              <TouchableOpacity key={t} onPress={() => setActiveTab(t)} activeOpacity={0.9}>
                {active ? (
                  <LinearGradient
                    colors={[COLORS.primaryStart, COLORS.primaryEnd]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.tabPill, styles.tabPillActive]}
                  >
                    <Text style={[styles.tabText, { color: "#fff", fontWeight: "700" }]}>
                      {t}
                    </Text>
                  </LinearGradient>
                ) : (
                  <View style={[styles.tabPill, { backgroundColor: COLORS.pillBg }]}>
                    <Text style={styles.tabText}>{t}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>






      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
   

      

        {/* Section title */}
        {activeTab === "Executives" && (
          <Text style={styles.sectionTitle}>Group Executives</Text>
        )}

        {/* Executives list */}
        {activeTab === "Executives" &&
          EXECUTIVES.map((p) => <ExecutiveCard key={p.id} person={p} />)}

        {/* Placeholders for other tabs */}
        {activeTab === "Group Pastor" && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Group Pastor</Text>
          </View>
        )}
        {activeTab === "Sub teams" && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Sub teams</Text>
          </View>
        )}

        <View style={{ height: 28 }} />
      </ScrollView>
      <View style={{height:50}}></View>
    </View>
  );
}

function ExecutiveCard({ person }) {
  return (
    <View style={styles.card}>
      {/* avatar with soft ring */}
      <View style={styles.avatarRing}>
        <Image source={{ uri: person.photo }} style={styles.avatar} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{person.name}</Text>
        <Text style={styles.role}>{person.role}</Text>
        <Text style={styles.since}>Since {person.since}</Text>

        <TouchableOpacity style={styles.contactBtn}>
          <Text style={styles.contactText}>Contact Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ----------------- styles ----------------- */
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg, marginTop:40 },
  container: { padding: 16 },
  header: {
    height: 68,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal:5
  },
  headerBtn: { width: 44, height: 44, justifyContent: "center", alignItems: "center" },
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
    alignItems: "center",
    marginTop: 6,
    marginBottom: 12,
    gap: 8,
  },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tabPillActive: {
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
      android: { elevation: 1 },
    }),
  },
  tabText: { fontSize: 13, color: COLORS.text },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 10,
    marginTop:10
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.divider,
    marginBottom: 12,
  },

  avatarRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F2F3F7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatar: { width: 52, height: 52, borderRadius: 26 },

  name: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  role: { fontSize: 13, color: COLORS.sub, marginTop: 2 },
  since: { fontSize: 12, color: COLORS.sub, marginTop: 2 },

  contactBtn: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },
  contactText: { fontSize: 12, fontWeight: "700", color: "#4B5563" },

  placeholder: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.divider,
    backgroundColor: COLORS.card,
    padding: 16,
    alignItems: "center",
    marginTop: 6,
  },
  placeholderText: { color: COLORS.sub },
});
