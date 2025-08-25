import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  TextInput,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { useNavigation } from '@react-navigation/native';





export default function Checkout() {
        const navigation = useNavigation()
  const [deliverAsPresent, setDeliverAsPresent] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [modalVisible, setModalVisible] = useState(false);
  const [checkbox, setCheckbox] = useState(false);






const Move = ()=>{
    setModalVisible(false)
    navigation.navigate('OrderConfirmed')
}






  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>navigation.navigate('Cart')}>
        <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="location-outline" size={20} color="#573EFF" />
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={styles.name}>Opeyinka Oyenidede</Text>
                <Text style={styles.phone}>+234 9000000000</Text>
                <Text style={styles.address}>
                  24 Florence Street, Okunronaga, Ibafo Along, Ikeja, Lagos.
                </Text>
              </View>
              <Ionicons name="create-outline" size={20} color="#444" />
            </View>
          </View>
        </View>

        {/* Deliver as Present */}
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.sectionTitle}>Deliver as a present</Text>
            <Switch
              value={deliverAsPresent}
              onValueChange={setDeliverAsPresent}
              trackColor={{ false: "#ccc", true: "#573EFF" }}
              thumbColor={deliverAsPresent ? "#fff" : "#fff"}
            />
          </View>
          {deliverAsPresent && (
            <View style={styles.noteBox}>
              <Text style={styles.noteText}>Add a note (optional)</Text>
            </View>
          )}
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment method</Text>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedPayment === "card" && styles.selectedOption,
            ]}
            onPress={() => setSelectedPayment("card")}
          >
            <Ionicons
              name={
                selectedPayment === "card"
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={20}
              color="#573EFF"
            />
            <Text style={styles.paymentText}>Debit card/Credit card</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedPayment === "bank" && styles.selectedOption,
            ]}
            onPress={() => setSelectedPayment("bank")}
          >
            <Ionicons
              name={
                selectedPayment === "bank"
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={20}
              color="#573EFF"
            />
            <Text style={styles.paymentText}>Bank transfer</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedPayment === "cash" && styles.selectedOption,
            ]}
            onPress={() => setSelectedPayment("cash")}
          >
            <Ionicons
              name={
                selectedPayment === "cash"
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={20}
              color="#573EFF"
            />
            <Text style={styles.paymentText}>Pay with Cash on delivery</Text>
          </TouchableOpacity>
        </View>

        {/* Order Review */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order review</Text>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Previous total</Text>
            <Text style={styles.totalValue}>₦14,500</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Delivery</Text>
            <Text style={styles.totalValue}>₦1,000</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabelBold}>Total</Text>
            <Text style={styles.totalValueBold}>₦15,500</Text>
          </View>
        </View>

        {/* Proceed Button */}
        <TouchableOpacity

          activeOpacity={0.8}
          style={{ marginVertical: 20 }}
          onPress={() => setModalVisible(true)}
        >
          <LinearGradient
            colors={["#573EFF", "#100076"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.checkoutBtn}
          >
            <Text style={styles.checkoutText}>Proceed to Payment</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* Payment Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Ionicons
                name="arrow-back"
                size={22}
                color="black"
                onPress={() => setModalVisible(false)}
              />
              <Text style={styles.modalTitle}>Payment</Text>
              <Ionicons
                name="close"
                size={22}
                color="black"
                onPress={() => setModalVisible(false)}
              />
            </View>

            {/* Choose Card */}
            <Text style={styles.label}>Choose Card</Text>
            <View style={styles.dropdown}>
              <Text style={{ color: "#777" }}>Select card</Text>
              <Ionicons name="chevron-down" size={18} color="#777" />
            </View>

            {/* Add New Card */}
            <Text style={[styles.label, { marginTop: 15 }]}>Add New Card</Text>
            <TextInput style={styles.input} placeholder="Name on card" />
            <View style={styles.cardRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Card Number"
                keyboardType="numeric"
              />
              <Ionicons name="card" size={22} color="#ff5c5c" style={{ marginLeft: -30 }} />
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Expiry date"
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="CVV"
                secureTextEntry
              />
            </View>

            {/* Checkbox */}
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setCheckbox(!checkbox)}
            >
              <Ionicons
                name={checkbox ? "checkbox" : "square-outline"}
                size={22}
                color="#573EFF"
              />
              <Text style={styles.checkboxText}>
                “Clicking ‘Pay’ will charge your account, do you wish to
                continue?”
              </Text>
            </TouchableOpacity>

            {/* Pay Button */}
            <TouchableOpacity
              disabled={!checkbox}
              style={{ marginTop: 20 }}
              onPress={Move}
            >
              <LinearGradient
                colors={["#573EFF", "#100076"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.payBtn,
                  { opacity: checkbox ? 1 : 0.5 },
                ]}
              >
                <Text style={styles.payText}>Pay</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40, paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  headerTitle: { fontSize: 18, fontWeight: "600" },

  section: { marginBottom: 20, marginTop: 30 },
  sectionTitle: { fontSize: 15, fontWeight: "600", marginBottom: 10 },

  addressCard: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#fafafa",
  },
  name: { fontSize: 14, fontWeight: "600" },
  phone: { fontSize: 13, color: "#666" },
  address: { fontSize: 13, color: "#444", marginTop: 4 },

  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  noteBox: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, marginTop: 10 },
  noteText: { fontSize: 13, color: "#777" },

  paymentOption: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  selectedOption: { backgroundColor: "#F3F0FF", borderRadius: 8, paddingHorizontal: 8 },
  paymentText: { marginLeft: 10, fontSize: 14, fontWeight: "500" },

  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  totalLabel: { fontSize: 14, color: "#444" },
  totalValue: { fontSize: 14, fontWeight: "500" },
  totalLabelBold: { fontSize: 16, fontWeight: "700" },
  totalValueBold: { fontSize: 16, fontWeight: "700" },

  checkoutBtn: { paddingVertical: 16, borderRadius: 28, alignItems: "center" },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  modalOverlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 },
  modalTitle: { fontSize: 18, fontWeight: "600" },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 6 },
  dropdown: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginTop: 10,
    fontSize: 14,
  },
  cardRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  checkboxRow: { flexDirection: "row", alignItems: "center", marginTop: 15 },
  checkboxText: { fontSize: 13, marginLeft: 8, flex: 1, color: "#444" },
  payBtn: { paddingVertical: 16, borderRadius: 28, alignItems: "center" },
  payText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
