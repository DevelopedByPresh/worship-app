

import { StatusBar } from 'expo-status-bar';
import { View, TouchableOpacity, StyleSheet, Text, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { scale } from 'react-native-size-matters';

const SelectUser = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../../images/image4.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />

      {/* Centered text */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Welcome to Worsship!</Text>
        <Text style={styles.subtitle}>How would you like to join us?</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Login')}>
          <View style={styles.btnPrimary}>
            <Text style={styles.btnText}>Log in as a user</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('SignUp')}>
          <View style={styles.btnSecondary}>
            <Text style={styles.btnText}>Use as Guest</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default SelectUser;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: scale(60),
  },
  textContainer: {
    marginTop: scale(200),
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  title: {
    color: '#FFFFFF',
    fontSize: scale(24),
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: scale(16),
    marginTop: scale(10),
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: scale(80),
  },
  btnPrimary: {
    height: scale(55),
    width: scale(280),
    backgroundColor: '#2B04DB',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(25),
  },
  btnSecondary: {
    height: scale(55),
    width: scale(280),
    backgroundColor: '#5EC4B3',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    fontSize: scale(15),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
