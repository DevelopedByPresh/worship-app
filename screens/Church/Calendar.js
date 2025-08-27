







import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';

const data = [
  {
    id: "1",
    title: "Counselling with Pastor Smith",
    time: "11:00am - 12:00pm",
    date: "17 May 2025",
    image: "https://randomuser.me/api/portraits/men/16.jpg",
    category: "Counselling",
  },


    {
    id: "13",
    title: "Counselling with Pastor Smith",
    time: "11:00am - 12:00pm",
    date: "17 May 2025",
    image: "https://randomuser.me/api/portraits/men/34.jpg",
    category: "Counselling",
  },


    {
    id: "17",
    title: "Counselling with Pastor Smith",
    time: "11:00am - 12:00pm",
    date: "17 May 2025",
    image: "https://randomuser.me/api/portraits/men/19.jpg",
    category: "Counselling",
  },

    {
    id: "10",
    title: "Counselling with Pastor Smith",
    time: "11:00am - 12:00pm",
    date: "17 May 2025",
    image: "https://randomuser.me/api/portraits/men/19.jpg",
    category: "Counselling",
  },
  {
    id: "2",
    title: "Live Stream: Sunday Service",
    time: "9:00am - 10:30am",
    date: "18 May 2025",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    category: "Live Streams",
  },


    {
    id: "62",
    title: "Live Stream: Sunday Service",
    time: "9:00am - 10:30am",
    date: "18 May 2025",
    image: "https://randomuser.me/api/portraits/men/48.jpg",
    category: "Live Streams",
  },


     {
    id: "61",
    title: "Live Stream: Sunday Service",
    time: "9:00am - 10:30am",
    date: "18 May 2025",
    image: "https://randomuser.me/api/portraits/men/48.jpg",
    category: "Live Streams",
  },
  {
    id: "3",
    title: "Podcast: Faith & Life",
    time: "8:00pm - 9:00pm",
    date: "19 May 2025",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
    category: "Podcast",
  },


    {
    id: "30",
    title: "Podcast: Faith & Life",
    time: "8:00pm - 9:00pm",
    date: "19 May 2025",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
    category: "Podcast",
  },
];

const TABS = ["All", "Counselling", "Live Streams", "Podcast"];




export default function Calendar() {

  const navigation = useNavigation()
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("Counselling");

  const filteredData =
    activeTab === "All"
      ? data
      : data.filter((item) => item.category === activeTab);




  const GoToSession = () => {
    setModalVisible(false)
    navigation.navigate('Session')
 
  }




  const GoToChurchDetails = () => {
    setModalVisible(false)
    navigation.navigate('ChurchDetails')

  }





  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>
          {item.time} - {item.date}
        </Text>
      </View>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <MaterialIcons name="more-vert" size={24} color="black" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('MyChurch')}>
        <Ionicons name="arrow-back" size={24} />
            </TouchableOpacity>
        <Text style={styles.headerTitle}>Calendar</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
          <Ionicons name="calendar-outline" size={22} />
          <MaterialIcons name="more-vert" size={24} />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
            <Text
              style={[
                styles.tab,
                activeTab === tab && styles.tabActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color="gray"
          style={{ marginHorizontal: 8 }}
        />
        <TextInput placeholder="Search" style={{ flex: 1 }} />
        <Ionicons
          name="options-outline"
          size={20}
          color="gray"
          style={{ marginHorizontal: 8 }}
        />
      </View>

      {/* List */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {/* Modal (small card) */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackground}
          activeOpacity={1}
          onPressOut={() => setModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <TouchableOpacity onPress={GoToChurchDetails}>
              <Text style={styles.modalOption}>View Details</Text>
            </TouchableOpacity>


            
            <Text style={styles.modalOption}>Reschedule</Text>
            <TouchableOpacity onPress={GoToSession}>
              <Text style={styles.modalOption}>Join Session</Text>
            </TouchableOpacity>
            
            <Text style={styles.modalOption}>Cancel Session</Text>
          </View>
        </TouchableOpacity>
      </Modal>
      <View style={{height:40}}></View>
    </View>
  );
}








const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    marginTop:40
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },
  tabs: { flexDirection: "row", marginBottom: 16, gap: 12, marginTop:10 },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    fontSize: 14,
    color: "#333",
  },
  tabActive: { backgroundColor: "#2B04DB", color: "#fff" },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    paddingVertical: 6,
    marginBottom: 16,
    marginTop:15
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    marginTop:10
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  title: { fontSize: 15, fontWeight: "500" },
  subtitle: { fontSize: 13, color: "gray" },
  modalBackground: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalOption: { fontSize: 16, paddingVertical: 10 },
});
