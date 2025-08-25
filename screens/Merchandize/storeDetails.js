// ChurchMerchandiseScreen.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";

import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get("window");
const H_PADDING = 16;

/* ---------- Data ---------- */
const bannerSlides = [
  {
    id: "b1",
    title: "Get ready the\nChristian way",
    subtitle: "Specially designed for you!",
    cta: "Shop now",
    image:require('../../images/laugh.png')

  },
  {
    id: "b2",
    title: "Faith apparel",
    subtitle: "Fresh drops this week",
    cta: "Shop now",
     image:require('../../images/data.png')
  },
  {
    id: "b3",
    title: "Modest & comfy",
    subtitle: "Curated picks for you",
    cta: "Shop now",
    image:require('../../images/cloth5.png')
  },
];





const discounts = [
  {
    id: "d1",
    badge: "50% off",
    name: "Black Holy Shirt",
    store: "HOTR Store",
    price: "₦14,500",
    oldPrice: "₦27,250",
    img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "d2",
    badge: "50% off",
    name: "Choose Joy Shirt",
    store: "Daystar Store",
    price: "₦14,500",
    oldPrice: "₦27,250",
    img: "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "d3",
    badge: "50% off",
    name: "Pray Boldly Tee",
    store: "HOTR Store",
    price: "₦12,000",
    oldPrice: "₦24,000",
    img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=600&auto=format&fit=crop",
  },


   {
    id: "d4",
    badge: "50% off",
    name: "Black Holy Shirt",
    store: "HOTR Store",
    price: "₦14,500",
    oldPrice: "₦27,250",
    img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "d5",
    badge: "50% off",
    name: "Choose Joy Shirt",
    store: "Daystar Store",
    price: "₦14,500",
    oldPrice: "₦27,250",
    img: "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=600&auto=format&fit=crop",
  },
];

const trendingItems = [
  {
    id: "t1",
    name: "Sings my soul shirt",
    store: "Daystar Store",
    price: "₦18,500",
    img: "https://images.unsplash.com/photo-1475189778702-5ec9941484ae?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "t2",
    name: "Faith over fear",
    store: "Daystar Store",
    price: "₦16,000",
    img: "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "t3",
    name: "Grateful Hoodie",
    store: "HOTR Store",
    price: "₦24,000",
    img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=600&auto=format&fit=crop",
  },
    {
    id: "t4",
    name: "Sings my soul shirt",
    store: "Daystar Store",
    price: "₦18,500",
    img: "https://images.unsplash.com/photo-1475189778702-5ec9941484ae?q=80&w=600&auto=format&fit=crop",
  },
];

/* ---------- Screen ---------- */
export default function StoreDetails({route}) {

    const item = route.params

  const navigation = useNavigation()
  const [active, setActive] = useState(0);

  const onBannerScroll = (e) => {
    const w = e.nativeEvent.layoutMeasurement.width;
    const i = Math.round(e.nativeEvent.contentOffset.x / w);
    if (i !== active) setActive(i);
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: 28 }}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={()=>navigation.navigate('Home')}>
          <Ionicons name="arrow-back" size={22} color="#111" />


          </TouchableOpacity>
          <Text style={styles.headerTitle}>{item?.name}</Text>
        </View>
        <View style={styles.headerRight}>
          <Ionicons name="search-outline" size={22} color="#111" />
          <Feather name="more-vertical" size={22} color="#111" />
        </View>
      </View>

      {/* Greeting row */}
      {/* <View style={styles.greetingRow}>
        <View>
          <Text style={styles.hello}>Hello Blessing,</Text>
          <Text style={styles.subHello}>Shop your favorite items here</Text>
        </View>
        <View style={{ flexDirection: "row", gap: 16 }}>
          <Ionicons name="heart-outline" size={22} color="#111" />
          <Ionicons name="cart-outline" size={22} color="#111" />
        </View>
      </View> */}

      {/* Banner carousel */}
      <View style={{ paddingHorizontal: H_PADDING }}>
        <FlatList
          data={bannerSlides}
          keyExtractor={(i) => i.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onBannerScroll}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <View style={styles.bannerCard}>
              <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
                <Text style={styles.bannerTitle}>{item.title}</Text>
                <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
                <TouchableOpacity style={styles.shopNowBtn} activeOpacity={0.8}>
                  <Text style={styles.shopNowText}>{item.cta}</Text>
                </TouchableOpacity>
              </View>
              <Image source={item.image} style={styles.bannerImg} />
            </View>
          )}
        />
        <View style={styles.dotsRow}>
          {bannerSlides.map((_, i) => (
            <View key={i} style={[styles.dot, active === i && styles.dotActive]} />
          ))}
        </View>
      </View>

      {/* Shop by Store */}
   {/* Shop by Store */}
 <View style={styles.sectionHeader}>
   
         <Text style={styles.sectionTitle}>Shop by Category</Text>

     <TouchableOpacity onPress={()=>navigation.navigate('Category')}>
        <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>
<View style={styles.storeRow}>
  <TouchableOpacity style={styles.storeCard} activeOpacity={0.85}>
    <Text style={styles.storeEmoji}>👌</Text>
    <Text style={styles.storeLabel}>Just for you</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.storeCard} activeOpacity={0.85} onPress={()=>navigation.navigate('ChurchStore')}>
    <Image
      source={{ uri: "https://img.icons8.com/color/96/000000/t-shirt.png" }} // simple shirt icon
      style={styles.storeIcon}
    />
    <Text style={styles.storeLabel}>New Arrivals</Text>
  </TouchableOpacity>



   <TouchableOpacity style={styles.storeCard} activeOpacity={0.85} onPress={()=>navigation.navigate('ChurchStore')}>
    <Image
      source={require('../../images/books.png')} // simple shirt icon
      style={styles.storeIcon}
    />
    <Text style={styles.storeLabel}>Books</Text>
  </TouchableOpacity>
</View>


      {/* Amazing Discounts */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Amazing Discounts for you</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      <FlatList
        data={discounts}
        keyExtractor={(i) => i.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: H_PADDING }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => (
          <View style={styles.discountCard}>
            <Image source={{ uri: item.img }} style={styles.trendingImg} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
            <Text style={styles.itemName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.itemStore}>{item.store}</Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Text style={styles.itemPrice}>{item.price}</Text>
              <Text style={styles.oldPrice}>{item.oldPrice}</Text>
            </View>
          </View>
        )}
      />

      {/* Trending items */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Trending items</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      <FlatList
        data={trendingItems}
        keyExtractor={(i) => i.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: H_PADDING }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => (
          <View style={styles.trendingRowCard}>
            <Image source={{ uri: item.img }} style={styles.trendingRowImg} />
            <View style={{ flex: 1, paddingLeft: 10 }}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.itemStore}>{item.store}</Text>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

/* ---------- Styles ---------- */
const CARD_W = width - H_PADDING * 2;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },

  header: {
    paddingHorizontal: H_PADDING,
    paddingTop: 60,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: { flexDirection: "row", justifyContent:'space-between', alignItems: "center", gap: 100 },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#111",  },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 16 },

  greetingRow: {
    paddingHorizontal: H_PADDING,
    paddingVertical: 6,
    marginTop: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  hello: { fontSize: 16, fontWeight: "600", color: "#111" },
  subHello: { fontSize: 12, color: "#6b7280", marginTop: 2 },

  bannerCard: {
    width: CARD_W,
    height: 160,
    borderRadius: 14,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
    backgroundColor: "#F9FAFB",
    marginTop:30
  },
  bannerTitle: { fontSize: 18, fontWeight: "800", color: "#111", lineHeight: 22 },
  bannerSubtitle: { fontSize: 12, color: "#6b7280", marginTop: 8 },
  bannerImg: { width: CARD_W * 0.45, height: "100%", resizeMode: "cover" },
  shopNowBtn: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    alignSelf: "flex-start",
    marginTop: 12,
  },
  shopNowText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  dotsRow: {
    flexDirection: "row",
    gap: 6,
    alignSelf: "center",
    marginTop: 8,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#D1D5DB" },
  dotActive: { width: 14, backgroundColor: "#111" },

  sectionTitle: { fontSize: 14, paddingHorizontal:16, fontWeight: "700", color: "#111", marginTop: 14 },
  sectionHeader: {
    marginTop: 18,
    paddingHorizontal: H_PADDING,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  seeAll: { fontSize: 12, color: "gray" },



storeRow: {
  flexDirection: "row",
  gap: 12,
  paddingHorizontal: H_PADDING,
  marginTop: 8,
},
storeCard: {
  flex: 1,
  height: 110,
  borderRadius: 14,
  backgroundColor: "#fff",
  alignItems: "center",
  justifyContent: "center",
  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2, // Android shadow
  padding: 10,
},
storeEmoji: { fontSize: 32 },
storeIcon: { width: 36, height: 36, resizeMode: "contain" },
storeLabel: {
  marginTop: 10,
  fontSize: 13,
  fontWeight: "600",
  color: "#111",
  textAlign: "center",
},







  discountCard: {
    width: 150,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
    position: "relative",
  },
  trendingImg: { width: "100%", height: 110, borderRadius: 10, backgroundColor: "#e5e7eb" },

  badge: {
    position: "absolute",
    top: 40,
    left: 12,
    backgroundColor: "#2B04DB",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: { color: "white", fontSize: 10, fontWeight: "700" },

  itemName: { fontSize: 12, fontWeight: "700", color: "#111" },
  itemStore: { fontSize: 11, color: "#6b7280", marginTop: 2 },
  itemPrice: { fontSize: 12, fontWeight: "800", color: "#111", marginTop: 4 },
  oldPrice: { fontSize: 11, color: "#9ca3af", textDecorationLine: "line-through" },

  // Trending row style
  trendingRowCard: {
    flexDirection: "row",
    alignItems: "center",
    width: 220,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
  },
  trendingRowImg: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: "#e5e7eb",
  },
});
