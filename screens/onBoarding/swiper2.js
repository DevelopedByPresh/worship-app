
import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { scale } from 'react-native-size-matters';
import { StatusBar } from 'expo-status-bar';

const Swiper2 = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground 
      source={require('../../images/image1.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />


      {/* Center text */}
      <View style={styles.textContainer}>
        <Text style={styles.mainText}>Discover . Connect . Worship .</Text>
      </View>

      {/* Get Started button */}
      <View style={styles.btnWrapper}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('SelectUser')}>
          <View style={styles.btn2}>
            <Text style={styles.btnText}>Get Started</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default Swiper2;

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  skipContainer: {
    position: 'absolute',
    top: scale(50),
    right: scale(25),
  },
  skipText: {
    color: 'white',
    fontSize: scale(16),
    fontWeight: '600',
  },
  textContainer: {
    position: 'absolute',
    bottom: scale(160),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  mainText: {
    color: 'white',
    fontSize: scale(22),
    fontWeight: 'bold',
    textAlign: 'center',
  },
  btnWrapper: {
    position: 'absolute',
    bottom: scale(80),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn2: {
    height: scale(50),
    width: scale(290),
    backgroundColor: '#2B04DB',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    fontSize: scale(17),
    fontWeight: 'bold',
    color: 'white',
  },
});
