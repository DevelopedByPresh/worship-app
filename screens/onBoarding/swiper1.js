

import { 
  View, 
  TouchableOpacity,   
  StyleSheet, 
  Text, 
  ImageBackground, 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { scale } from 'react-native-size-matters';
import { StatusBar } from 'expo-status-bar';

const Swiper1 = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground 
      source={require('../../images/image6.jpg')} 
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />

      {/* Skip button */}
      <View style={styles.skipContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Swiper2')}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom centered text */}
      <View style={styles.textContainer}>
        <Text style={styles.mainText}>Experience Worship</Text>
        <Text style={[styles.mainText, { marginTop: scale(10) }]}>
          Anytime, Anywhere
        </Text>
      </View>
    </ImageBackground>
  );
};

export default Swiper1;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  skipContainer: {
    position: 'absolute',
    top: scale(60),
    right: scale(20),
  },
  skipText: {
    color: 'white',
    fontSize: scale(16),
    fontWeight: '600',
  },
  textContainer: {
    position: 'absolute',
    bottom: scale(80), 
    width: '100%',
    alignItems: 'center',
  },
  mainText: {
    color: 'white',
    fontSize: scale(24),
    fontWeight: 'bold',
    textAlign: 'center',
  },
});





