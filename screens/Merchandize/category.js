import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";


import { useNavigation } from '@react-navigation/native';





const categories = [
  { id: "1", title: "Just for you", icon: "👌" },
  { id: "2", title: "New Arrivals", icon: "👕" },
  { id: "3", title: "Books", icon: "📚" },
  { id: "4", title: "Music", icon: "🎵" },
  { id: "5", title: "Clothings", icon: "👔" },
  { id: "6", title: "Arts", icon: "🎨" },
  { id: "7", title: "Gifts", icon: "🎁" },
  { id: "8", title: "Decor", icon: "🏠" },
  { id: "9", title: "Jewelry", icon: "💍" },
  { id: "10", title: "Stationery", icon: "✏️" },
  { id: "11", title: "Accessories", icon: "👜" },
  { id: "12", title: "Home Goods", icon: "🛋️" },
];













export default function Category() {


    const navigation = useNavigation()









  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={()=>navigation.navigate('CreateWishlist')}>
      <Text style={styles.icon}>{item.icon}</Text>
      <Text style={styles.label}>{item.title}</Text>
    </TouchableOpacity>
  );















  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>navigation.navigate('Merchandize')}>
            <Ionicons name="arrow-back" size={24} color="black" />

        </TouchableOpacity>
        
        <Text style={styles.title}>Category</Text>
        <View style={{flexDirection:'row', alignItems:'center', gap:10}}>
             <Ionicons name="search-outline" size={24} color="black" />
             <Feather name="more-vertical" size={22} color="#111" />

        </View>
       
      </View>

      {/* Subheading */}
      <Text style={styles.subHeading}>Shop by Category</Text>

      {/* Grid */}
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  subHeading: {
    marginTop:30,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },
  grid: {
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    margin: 6,
    paddingVertical: 20,
    borderRadius: 12,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
  },
});
