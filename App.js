import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import { useEffect, useState } from 'react';

import SplashScreen1 from "./screens/onBoarding/splashScreen1"
import SplashScreen2 from "./screens/onBoarding/splashScreen2"
import Swiper1 from "./screens/onBoarding/swiper1"
import Swiper2 from "./screens/onBoarding/swiper2"
import SelectUser from './screens/onBoarding/selectUser';

import SignUp from './screens/Auth/signUp';
import CreatePassword from './screens/Auth/createPassword';
import Login from './screens/Auth/Login';
import VerifyEmail from './screens/Auth/VerifyEmail';
import ForgotPassword from './screens/Auth/forgotPassword';
import VerifyPassword from './screens/Auth/verifyPassword';
import ResetPassword from './screens/Auth/ResetPassword';




import ProfileSetUp from './screens/Auth/ProfileSetup';
import Home from "./screens/dahboard/home"
import VideoInfo from './screens/dahboard/VideoInfo';
import LiveStream from "./screens/dahboard/LiveStream"
import Dash from "./screens/dahboard/dash"
import Request from './screens/Request';
import Merchandize from './screens/Merchandize';
import MyChurch from "./screens/Church/myChurch"
import MyChurchDetails from "./screens/Church/myChurchDetails"
import Calendar from './screens/Church/Calendar';
import JoinSession from './screens/Church/joinSession';
import Session from './screens/Church/session';
import ChurchDetails from './screens/Church/churchDetails';


import Event from './screens/events/event';
import EventDetails from './screens/events/eventDetails';
import EventCalendar from './screens/events/EventCalendar';




import Profile from "./screens/Profile/profile"
import SupportWorrship from "./screens/Profile/supportWorrship"
import GeneralSettings from "./screens/Profile/GeneralSettings"
import Privacy from "./screens/Profile/Privacy"
import EditProfile from "./screens/Profile/EditInfo"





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
      <Stack.Screen name="Swiper1" component={Swiper1} />
      <Stack.Screen name="Swiper2" component={Swiper2} />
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
      <Stack.Screen name="Request" component={Request} />
      <Stack.Screen name="Merchandize" component={Merchandize} />
      <Stack.Screen name="MyChurch" component={MyChurch} />
      <Stack.Screen name="MyChurchDetails" component={MyChurchDetails} />
      <Stack.Screen name="Calendar" component={Calendar} />
      <Stack.Screen name="JoinSession" component={JoinSession} />
      <Stack.Screen name="Session" component={Session} />
      <Stack.Screen name="ChurchDetails" component={ChurchDetails} />





      <Stack.Screen name="Event" component={Event} />
      <Stack.Screen name="EventDetails" component={EventDetails} />
      <Stack.Screen name="EventCalendar" component={EventCalendar} />





      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="SupportWorrship" component={SupportWorrship} />
      <Stack.Screen name="GeneralSettings" component={GeneralSettings} />
      <Stack.Screen name="Privacy" component={Privacy} />
      <Stack.Screen name="EditProfile" component={EditProfile} />


      <Stack.Screen name="LiveStream" component={LiveStream} />
      <Stack.Screen name="VideoInfo" component={VideoInfo} />
      <Stack.Screen name="Dash" component={Dash} />
  
  


   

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
