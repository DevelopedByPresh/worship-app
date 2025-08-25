import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";


import { useNavigation } from '@react-navigation/native';







export default function OrderConfirmed() {


const navigation = useNavigation()












  return (
    <View style={styles.container}>



      {/* Illustration */}
      <Image
        source={require('../../images/conf.png')}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.title}>Order confirmed!</Text>
      <Text style={styles.subtitle}>
        Payment is successful and your order would be processed for delivery
        soon.
      </Text>

      {/* Buttons */}
    

      <TouchableOpacity
        style={styles.trackBtn}
        onPress={() => navigation.navigate("EmptyCart")}
      >
        <Text style={styles.trackText}>Track Order</Text>
      </TouchableOpacity>


       <TouchableOpacity
        style={styles.continueBtn}
        onPress={() => navigation.navigate("EmptyCart")} 
      >
        <Text style={styles.continueText}>Continue Shopping</Text>
      </TouchableOpacity>


   
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: "80%",
    height: 250,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 15,
  },
  trackBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#573EFF",
    alignItems: "center",
    backgroundColor:'#573EFF'
  },
  trackText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  continueBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#573EFF",
    alignItems: "center",
    marginTop:20
  },
  continueText: {
    color: "#573EFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
