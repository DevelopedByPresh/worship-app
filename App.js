import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import { useEffect, useState } from 'react';

import SplashScreen1 from "./screens/splashScreen1"
import SplashScreen2 from "./screens/splashScreen2"
import OnboardingSwiper from './screens/onBoardingSwiper';

import SelectUser from './screens/selectUser';
import SignUp from './screens/Auth/signUp';
import CreatePassword from './screens/Auth/createPassword';
import Login from './screens/Auth/Login';
import VerifyEmail from './screens/Auth/VerifyEmail';
import ForgotPassword from './screens/Auth/forgotPassword';
import VerifyPassword from './screens/Auth/verifyPassword';
import ResetPassword from './screens/Auth/ResetPassword';
import ProfileSetUp from './screens/Auth/ProfileSetup';
import Home from "./screens/home"
import Details from './screens/details';


import store from "./store"
import {Provider} from 'react-redux'









const Stack = createStackNavigator();








export default  function App() {





    
 







  return (
    

  


      
<Provider store={store}>


 

    <NavigationContainer>

    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="SplashScreen1" component={SplashScreen1} />
      <Stack.Screen name="SplashScreen2" component={SplashScreen2} />
      <Stack.Screen name="OnboardingSwiper" component={OnboardingSwiper} />
      <Stack.Screen name="SelectUser" component={SelectUser} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="CreatePassword" component={CreatePassword} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="VerifyEmail" component={VerifyEmail} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="VerifyPassword" component={VerifyPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="ProfileSetUp" component={ProfileSetUp} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Details" component={Details} />
  
  


   

    </Stack.Navigator>
  </NavigationContainer>

  </Provider>



  );












  
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
