import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  TextInput as RNTextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Modal from "react-native-modal";

import { useNavigation } from '@react-navigation/native';






export default function Cart() {

    const navigation = useNavigation()
  const [discountCode, setDiscountCode] = useState("");
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => setModalVisible(!isModalVisible);

  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      name: "I Choose Joy T-shirt",
      size: "S",
      price: 7250,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1582899739898-aa47386652ee?w=400&auto=format&fit=crop&q=60",
    },
    {
      id: "2",
      name: "Black Holy Shirt",
      size: "M",
      price: 14500,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1676742427408-7c0a98a75675?w=400&auto=format&fit=crop&q=60",
    },

  ]);

  const suggestions = [
    {
      id: "1",
      name: "Sing my soul shirt",
      store: "Daystar store",
      price: 10500,
      image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500",
    },
    {
      id: "2",
      name: "Choose Faith Shirt",
      store: "HOTR Store",
      price: 12000,
      image:
        "https://plus.unsplash.com/premium_photo-1703113592039-4ed08300ed5c?w=400",
    },


        {
      id: "3",
      name: "Sing my soul shirt",
      store: "Daystar store",
      price: 10500,
      image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500",
    },



        {
      id: "4",
      name: "Sing my soul shirt",
      store: "Daystar store",
      price: 10500,
      image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500",
    },
  ];

  // CART FUNCTIONS
  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = 0;
  const total = subtotal - discount;

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />

      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemSize}>Size: {item.size}</Text>

        {/* Price & Quantity */}
        <View style={styles.priceRow}>
          <Text style={styles.itemPrice}>
            ₦{(item.price * item.quantity).toLocaleString()}
          </Text>

          <View style={styles.qtyContainer}>
            <TouchableOpacity
              onPress={() => decreaseQty(item.id)}
              style={styles.qtyBtn}
            >
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{item.quantity}</Text>
            <TouchableOpacity
              onPress={() => increaseQty(item.id)}
              style={styles.qtyBtn}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Edit & Delete */}
      <View style={styles.itemActions}>
        <Ionicons
          name="create-outline"
          size={20}
          color="#444"
          style={{ marginBottom: 10 }}
        />
        <Ionicons name="trash-outline" size={20} color="#FF3B30" />
      </View>
    </View>
  );

  const renderSuggestion = ({ item }) => (
    <View style={styles.suggestionCard}>
      <Image source={{ uri: item.image }} style={styles.suggestionImage} />
      <Text style={styles.suggestionName}>{item.name}</Text>
      <Text style={styles.suggestionStore}>{item.store}</Text>
      <Text style={styles.suggestionPrice}>
        ₦{item.price.toLocaleString()}
      </Text>
    </View>
  );



  const Move = ()=>{
    setModalVisible(false)
    navigation.navigate('Checkout')

  }









  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>navigation.navigate('ProductDetails')}>
        <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
        <Ionicons name="ellipsis-vertical" size={22} color="black" />
      </View>






    {/* BOTTOM SHEET MODAL */}
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={toggleModal}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add Address</Text>
            <TouchableOpacity onPress={toggleModal}>
              <Ionicons name="close" size={22} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <RNTextInput style={styles.input} placeholder="House number" />
          <RNTextInput style={styles.input} placeholder="Street" />
          <RNTextInput style={styles.input} placeholder="Closest Landmark" />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <RNTextInput style={[styles.input, { flex: 1 }]} placeholder="City" />
            <RNTextInput style={[styles.input, { flex: 1 }]} placeholder="State" />
          </View>
          <RNTextInput style={styles.input} placeholder="Phone Number" keyboardType="phone-pad" />

          {/* Save address */}
          <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 10 }}>
            <Ionicons name="checkbox" size={22} color="#573EFF" />
            <Text style={{ marginLeft: 8 }}>Save this delivery address</Text>
          </View>

          {/* Continue Button */}
          <TouchableOpacity activeOpacity={0.8} style={{ marginTop: 10 }} onPress={Move}>
            <LinearGradient
              colors={["#573EFF", "#100076"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueBtn}
            >
              <Text style={styles.continueText}>Continue</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Modal>
















      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        <FlatList
          data={cartItems}
          renderItem={renderCartItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />

        {/* Discount Input */}
        <View style={styles.discountRow}>
          <TextInput
            style={styles.discountInput}
            placeholder="Got discount code?"
            value={discountCode}
            onChangeText={setDiscountCode}
          />
          <TouchableOpacity style={styles.applyBtn}>
            <Text style={{ color: "#fff", fontWeight: "600" }}>Apply</Text>
          </TouchableOpacity>
        </View>

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>₦{subtotal.toLocaleString()}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Discount</Text>
            <Text style={styles.totalValue}>₦{discount.toLocaleString()}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabelBold}>Total</Text>
            <Text style={styles.totalValueBold}>₦{total.toLocaleString()}</Text>
          </View>
        </View>

        {/* Info Note */}
        <Text style={styles.note}>
          This does not include delivery fee. Delivery fee would be determined
          once checkout is completed.
        </Text>

        {/* Checkout Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={{ marginVertical: 20 }}
          onPress={toggleModal}
        >
          <LinearGradient
            colors={["#573EFF", "#100076"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.checkoutBtn}
          >
            <Text style={styles.checkoutText}>Proceed to checkout</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Suggestions */}
        <View style={styles.suggestionHeader}>
          <Text style={styles.suggestionTitle}>People also bought</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={suggestions}
          renderItem={renderSuggestion}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40, paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  // Cart
  cartItem: { flexDirection: "row", alignItems: "center", padding: 12, borderWidth: 1, borderColor: "#eee", borderRadius: 12, marginBottom: 16 },
  itemImage: { width: 60, height: 60, borderRadius: 8, resizeMode: "cover" },
  itemName: { fontSize: 15, fontWeight: "500" },
  itemSize: { fontSize: 13, color: "#777", marginVertical: 4 },
  priceRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 6 },
  itemPrice: { fontSize: 15, fontWeight: "600", color: "#000" },

  qtyContainer: { flexDirection: "row", alignItems: "center" },
  qtyBtn: { width: 28, height: 28, borderRadius: 6, borderWidth: 1, borderColor: "#ccc", justifyContent: "center", alignItems: "center", marginHorizontal: 5 },
  qtyText: { fontSize: 18, fontWeight: "600" },
  qtyValue: { fontSize: 16, fontWeight: "500" },

  itemActions: { justifyContent: "center", alignItems: "center" },

  // Discount
  discountRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  discountInput: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, marginRight: 10 },
  applyBtn: { backgroundColor: "#573EFF", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },

  // Totals
  totals: { marginBottom: 10 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  totalLabel: { fontSize: 14, color: "#444" },
  totalValue: { fontSize: 14, fontWeight: "500" },
  totalLabelBold: { fontSize: 16, fontWeight: "700" },
  totalValueBold: { fontSize: 16, fontWeight: "700" },
  note: { fontSize: 12, color: "#777", backgroundColor: "#FDF4E7", padding: 10, borderRadius: 8, marginBottom: 16 },

  checkoutBtn: { paddingVertical: 16, borderRadius: 28, alignItems: "center" },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  // Suggestions
  suggestionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  suggestionTitle: { fontSize: 16, fontWeight: "600" },
  seeAll: { color: "#573EFF", fontSize: 14 },
  suggestionCard: { width: 140, marginRight: 16 },
  suggestionImage: { width: "100%", height: 120, borderRadius: 10, resizeMode: "cover", marginBottom: 6 },
  suggestionName: { fontSize: 14, fontWeight: "500" },
  suggestionStore: { fontSize: 12, color: "#666", marginBottom: 4 },
  suggestionPrice: { fontSize: 14, fontWeight: "600", color: "#000" },

  // Modal
  modal: { justifyContent: "flex-end", margin: 0 },
  modalContent: { backgroundColor: "white", padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20,   minHeight: 400,  },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  modalTitle: { fontSize: 18, fontWeight: "600" },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, marginBottom: 12, flex: 1 },
  continueBtn: { paddingVertical: 14, borderRadius: 28, alignItems: "center" },
  continueText: { color: "#fff", fontSize: 16, fontWeight: "600" },

//   modal: {
//   justifyContent: "flex-end",
//   margin: 0,
// },
// modalContent: {
//   backgroundColor: "white",
//   padding: 20,
//   borderTopLeftRadius: 20,
//   borderTopRightRadius: 20,
//   minHeight: 400, // ✅ ensures modal is visible
// },
});
