// ProductDetails.tsx (or .js)
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { useNavigation } from '@react-navigation/native';




export default function ProductDetails() {

    const navigation = useNavigation()


  // gallery images (remote)
  const gallery = [
    { id: "g1", uri: "https://images.unsplash.com/photo-1614291129226-41dae34c2128?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D" },
    { id: "g2", uri: "https://images.unsplash.com/photo-1582899739898-aa47386652ee?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ1fHx8ZW58MHx8fHx8" },
    { id: "g3", uri: "https://media.istockphoto.com/id/1387371971/photo/shot-of-a-beautiful-young-traditional-woman-posing-outside.webp?a=1&b=1&s=612x612&w=0&k=20&c=9S6MZP-0HxtxXyD4B4Q0BtZGbSZ05wEcgVd4ZpZJu2M=" },
    { id: "g4", uri: "https://plus.unsplash.com/premium_photo-1692873059394-e45b5857ae78?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI4fHx8ZW58MHx8fHx8" },
  ];
  const [activeImg, setActiveImg] = useState(gallery[1].uri);

  const colors = ["#9b0036", "#000000", "#1b3b6f", "#6f1b68"];
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const sizes = ["S", "M", "L", "XL", "XXL"];
  const [selectedSize, setSelectedSize] = useState("M");

  const reviews = [
    {
      id: "1",
      user: "Great Purchase",
      text:
        "The fabric is soft and it’s a great fitting. The colours don’t fade after multiple wash. A great value, I recommend.",
      time: "2 days ago",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    {
      id: "2",
      user: "Size fits accurately",
      text:
        "I’m a size L and I was worried. I ended up getting L— snug for a sec until wash, then it relaxed. It’s perfect.",
      time: "1 week ago",
      avatar: "https://i.pravatar.cc/100?img=32",
    },
  ];

  const related = [
    {
      id: "r1",
      name: "Black Holy Shirt",
      price: "₦14,500",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=900&q=80",
    },
    {
      id: "r2",
      name: "Choose Joy Shirt",
      price: "₦14,500",
      img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=80",
    },
    {
      id: "r3",
      name: "Faith Tee",
      price: "₦13,200",
      img: "https://images.unsplash.com/photo-1625646737333-deac02d4cd9b?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZmFzaGlvbiUyMGFmcmljYXxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];











  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>navigation.navigate('WishList')}>
        <Ionicons name="arrow-back" size={24} color="#000" />


        </TouchableOpacity>
        <View style={styles.headerIcons}>
          <Ionicons name="heart-outline" size={22} color="#000" style={{ marginRight: 16 }} />
          {/* <Ionicons name="share-social-outline" size={22} color="#000" /> */}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Gallery */}
        <View style={styles.galleryRow}>
          <View style={styles.mainImageWrap}>
            <Image source={{ uri: activeImg }} style={styles.mainImage} resizeMode="contain" />
          </View>

          {/* vertical thumbnails */}
          <View style={styles.thumbCol}>
            <FlatList
              data={gallery}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => setActiveImg(item.uri)}
                  style={[
                    styles.thumbWrap,
                    activeImg === item.uri && styles.thumbWrapActive,
                  ]}
                >
                  <Image source={{ uri: item.uri }} style={styles.thumb} resizeMode="cover" />
                </TouchableOpacity>
              )}
            />
          </View>
        </View>

        {/* Title / rating / price + CTA */}
        <Text style={{fontSize:11, fontWeight:'300'}}>Clothing</Text>
        <Text style={styles.productTitle}>Choose joy Shirt</Text>

        <View style={styles.metaRow}>
          {/* rating */}
          <View style={styles.ratingRow}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Ionicons
                key={i}
                name={i < 4 ? "star" : "star-outline"}
                size={14}
                color="#f0b90b"
                style={{ marginRight: 2 }}
              />
            ))}
            <Text style={styles.ratingCount}> 88</Text>
          </View>

          {/* price + add to cart */}
          <View style={styles.priceCtaRow}>
            <View style={{ marginRight: 12, flexDirection:'row', gap:10 }}>
                   <Text style={styles.priceOld}>₦7,250</Text>
              <Text style={styles.priceNow}>₦14,500</Text>
           
            </View>
          </View>
        </View>

        {/* color dots */}
        <Text style={{fontSize:11, fontWeight:'300', marginTop:10}}>Color</Text>
        <View style={[styles.section, {flexDirection:'row', gap:20}]}>
          <View style={styles.sectionRow}>
            {colors.map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setSelectedColor(c)}
                style={[
                  styles.colorDot,
                  { backgroundColor: c },
                  selectedColor === c && styles.colorDotActive,
                ]}
              />
            ))}
          </View>




             <TouchableOpacity activeOpacity={0.8} onPress={()=>navigation.navigate('Cart')}>
              <LinearGradient
                colors={["#573EFF", "#100076"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.cartBtn}
              >
                <Text style={styles.cartText}>Add to Cart</Text>
              </LinearGradient>
            </TouchableOpacity>
        </View>

        {/* size pills */}
        <Text style={{fontSize:11, fontWeight:'300', marginTop:20}}>size</Text>
        <View style={styles.section}>
          <View style={styles.sizeRow}>
            {sizes.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSize(s)}
                style={[styles.sizePill, selectedSize === s && styles.sizePillActive]}
              >
                <Text style={[styles.sizeText, selectedSize === s && styles.sizeTextActive]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* description */}
        <Text style={{fontSize:11, fontWeight:'300,', marginTop:30}}>Description</Text>
        <View style={[styles.section, { marginTop: 6 }]}>
          <Text style={styles.desc}>
            Looking for the perfect t-shirt to wear anytime? Look no further. This awesome
            “Choose Joy” Christian t-shirt is comfortable, affordable, wearable everywhere.
          </Text>
        </View>

        {/* reviews */}
        <Text style={{fontSize:11, fontWeight:'300,', marginTop:30}}>Reviews</Text>
        <View style={styles.section}>
          {reviews.map((r) => (
            <View key={r.id} style={styles.reviewCard}>
              <Image source={{ uri: r.avatar }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewUser}>{r.user}</Text>
                  <Text style={styles.reviewTime}>{r.time}</Text>
                </View>
                <View style={{ flexDirection: "row", marginBottom: 4 }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Ionicons
                      key={i}
                      name={i < 4 ? "star" : "star-outline"}
                      size={12}
                      color="#f0b90b"
                      style={{ marginRight: 2 }}
                    />
                  ))}
                </View>
                <Text style={styles.reviewText}>{r.text}</Text>
              </View>
              {/* <Ionicons name="ellipsis-vertical" size={18} color="#999" /> */}
            </View>
          ))}
        </View>

        {/* people also bought */}
        <View style={styles.section}>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
         <Text style={styles.sectionTitle}>People also bought</Text>
          <Text style={{fontSize:10}}>See All</Text>

            </View>
       

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={related}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <View style={styles.relatedCard}>
                <Image source={{ uri: item.img }} style={styles.relatedImg} />
                <Text numberOfLines={2} style={styles.relatedName}>
                  {item.name}
                </Text>
                <Text style={styles.relatedPrice}>{item.price}</Text>
              </View>
            )}
            contentContainerStyle={{ paddingRight: 8 }}
          />
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
      <View style={{height:45}}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40, paddingHorizontal: 16 },

  // header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  headerIcons: { flexDirection: "row", alignItems: "center" },

  // gallery
  galleryRow: { flexDirection: "row", marginBottom: 14 },
  mainImageWrap: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    borderRadius: 12,
    padding: 12,
    marginRight: 10,
  },
  mainImage: { width: "100%", height: 280 },
  thumbCol: { width: 64 },
  thumbWrap: {
    backgroundColor: "#f3f3f3",
    borderRadius: 10,
    padding: 4,
    marginBottom: 8,
  },
  thumbWrapActive: {
    borderWidth: 2,
    borderColor: "#573EFF",
    backgroundColor: "#eef",
  },
  thumb: { width: "100%", height: 64, borderRadius: 8 },

  // title / price / CTA
  productTitle: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  metaRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  ratingRow: { flexDirection: "row", alignItems: "center" },
  ratingCount: { fontSize: 12, color: "#666" },
  priceCtaRow: { flexDirection: "row", alignItems: "center" },
  priceNow: { fontSize: 18, fontWeight: "800", color: "#000", lineHeight: 20 },
  priceOld: { fontSize: 12, color: "#a0a0a0", textDecorationLine: "line-through" },
  cartBtn: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 18, justifyContent: "center", alignItems: "center" },
  cartText: { color: "#fff", fontWeight: "700" },

  // selectors
  section: { marginTop: 10,  },
  sectionRow: { flexDirection: "row" },
  colorDot: { width: 28, height: 28, borderRadius: 14, marginRight: 10, borderWidth: 1, borderColor: "#e6e6e6" },
  colorDotActive: { borderWidth: 2, borderColor: "#573EFF" },
  sizeRow: { flexDirection: "row", flexWrap: "wrap" },
  sizePill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e1e1e1",
    marginRight: 10,
    marginBottom: 8,
    backgroundColor: "#fff",
  },
  sizePillActive: { backgroundColor: "#573EFF", borderColor: "#573EFF" },
  sizeText: { fontWeight: "600", color: "#222" },
  sizeTextActive: { color: "#fff" },

  // description
  desc: { color: "#555", lineHeight: 20 },

  // reviews
  reviewCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#eee",
    gap: 12,
  },
  avatar: { width: 36, height: 36, borderRadius: 18, marginTop: 2 },
  reviewHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  reviewUser: { fontWeight: "700", fontSize: 13, color: "#111" },
  reviewTime: { fontSize: 11, color: "#999" },
  reviewText: { fontSize: 13, color: "#444" },

  // related
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  relatedCard: { width: 120, marginRight: 12 },
  relatedImg: { width: "100%", height: 110, borderRadius: 8, marginBottom: 8, backgroundColor: "#f4f4f4" },
  relatedName: { fontSize: 13, fontWeight: "600" },
  relatedPrice: { fontSize: 13, fontWeight: "700", marginTop: 2 },
});
