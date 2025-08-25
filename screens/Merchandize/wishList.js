import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";


import { useNavigation } from '@react-navigation/native';

const sampleData = [
  {
    id: "1",
    title: "My Birthday Wishlist",
    items: [
      {
        id: "101",
        name: "Black Holy Shirt",
        store: "HOTR Store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: "50% off",
        image:require('../../images/laugh.png')
      },
      {
        id: "102",
        name: "Choose Joy Shirt",
        store: "Daystar store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: null,
  image:require('../../images/data.png')
      },


         {
        id: "103",
        name: "Black Holy Shirt",
        store: "HOTR Store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: "50% off",
         image:require('../../images/cloth1.png')
      },


         {
        id: "104",
        name: "Black Holy Shirt",
        store: "HOTR Store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: "50% off",
        image:require('../../images/laugh.png')
      },
    ],
  },
  {
    id: "2",
    title: "My Top Priority Wishlist",
    items: [
      {
        id: "201",
        name: "Black Holy Shirt",
        store: "HOTR Store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: "50% off",
         image:require('../../images/cloh2.png')
      },
      {
        id: "202",
        name: "Choose Joy Shirt",
        store: "Daystar store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: null,
         image:require('../../images/cloth1.png')
      },


       {
        id: "203",
        name: "Choose Joy Shirt",
        store: "Daystar store",
        price: "₦14,500",
        oldPrice: "₦27,250",
           discount: "50% off",

        image:require('../../images/data.png')
      },

       {
        id: "204",
        name: "Choose Joy Shirt",
        store: "Daystar store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: null,
         image:require('../../images/laugh.png')
      },

       {
        id: "205",
        name: "Choose Joy Shirt",
        store: "Daystar store",
        price: "₦14,500",
        oldPrice: "₦27,250",
        discount: null,
         image:require('../../images/cloth5.png')
      },
    ],
  },
];











export default function WishList() {

    const navigation = useNavigation()






  const renderProduct = ({ item }) => (

    <TouchableOpacity onPress={()=>navigation.navigate('ProductDetails')} activeOpacity={0.8}>

            <View style={styles.productCard}>
      {item.discount && (
        <View style={styles.discountTag}>
          <Text style={styles.discountText}>{item.discount}</Text>
        </View>
      )}
      <Image source={item.image} style={styles.productImage} />
      <TouchableOpacity style={styles.heartIcon}>
        <Ionicons name="heart-outline" size={18} color="#573EFF" />
      </TouchableOpacity>

      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productStore}>{item.store}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.oldPrice}>{item.oldPrice}</Text>
      </View>
    </View>

    </TouchableOpacity>

  );

  const renderWishlist = ({ item }) => (
    <TouchableOpacity onPress={()=>navigation.navigate('ProductDetails')} activeOpacity={0.8}>

           <View style={styles.wishlistSection}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{item.title}</Text>
        <Ionicons name="ellipsis-vertical" size={18} color="#333" />
      </View>

      {/* Horizontal FlatList */}
      <FlatList
        data={item.items}
        keyExtractor={(p) => p.id}
        renderItem={renderProduct}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>

    </TouchableOpacity>
 
  );

  return (
    <View style={[styles.container,]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity  onPress={()=>navigation.navigate('CreateWishlist')}>
              <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>Wishlist</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="search-outline" size={22} color="black" style={{ marginRight: 16 }} />
          <Ionicons name="ellipsis-vertical" size={22} color="black" />
        </View>
      </View>

      {/* Outer FlatList (Vertical Scroll of Wishlists) */}
      <FlatList
        data={sampleData}
        keyExtractor={(item) => item.id}
        renderItem={renderWishlist}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Create New Wishlist Button */}
      <TouchableOpacity activeOpacity={0.7} style={styles.bottomButton}>
        <LinearGradient
          colors={["#fff", "#fff"]}
          style={[styles.gradientButton, { borderWidth: 1, borderColor: "#573EFF" }]}
        >
          <Text style={styles.bottomButtonText}>Create New Wishlist</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40, paddingHorizontal: 12 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  title: { fontSize: 18, fontWeight: "600", },
  headerIcons: { flexDirection: "row", alignItems: "center" },

  wishlistSection: { marginBottom: 24 },
  sectionHeader: { paddingVertical:20, flexDirection: "row", justifyContent: "space-between", marginBottom: 12, paddingHorizontal: 4, marginTop:30 },
  sectionTitle: { fontSize: 16, fontWeight: "600" },

  productCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 12,
    padding: 8,
    width: 160,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    
  },
  productImage: { width: "100%", height: 120, borderRadius: 8, marginBottom: 8 },
  discountTag: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#573EFF",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 1,
  },
  discountText: { color: "#fff", fontSize: 10 },
  heartIcon: { position: "absolute", top: 8, right: 8, backgroundColor: "#fff", borderRadius: 20, padding: 4 },

  productName: { fontSize: 13, fontWeight: "600" },
  productStore: { fontSize: 12, color: "#666", marginBottom: 4 },
  priceRow: { flexDirection: "row", alignItems: "center" },
  price: { fontSize: 14, fontWeight: "600", marginRight: 6 },
  oldPrice: { fontSize: 12, color: "#999", textDecorationLine: "line-through" },

  bottomButton: { position: "absolute", bottom: 100, left: 16, right: 16 },
  gradientButton: { paddingVertical: 14, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  bottomButtonText: { fontSize: 15, fontWeight: "600", color: "#573EFF" },
});
