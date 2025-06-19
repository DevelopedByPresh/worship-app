




import {React, useState,  useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Switch, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import { useEvent } from 'expo';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome'
import SelectDropdown from 'react-native-select-dropdown'


import SwitchToggle from "react-native-switch-toggle";
import * as ImagePicker from 'expo-image-picker';






import { StatusBar } from 'expo-status-bar';

import * as Clipboard from 'expo-clipboard';



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import placeholderImage from "../../images/avatar.png"

  


    import { MoreOrLess } from "@rntext/more-or-less";







const EditProfile = ()=>{


    const navigation = useNavigation();

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
 

      const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    const [selectedImage, setSelectedImage] = useState('');
  const [visible, setVisible] = useState(true)
    const [lastName, setLastName] = useState('')
    const [firstName, setFirstName] = useState('')

    const imageSource = selectedImage ? { uri: selectedImage } : placeholderImage;





    
        const [focus, setFocused] = useState(false)
        const [focus1, setFocused1] = useState(false)
    
    
        const handleFocus =  ()=>{
          setFocused(true)
          setFocused1(false)
        }
    
        const handleFocus1 =  ()=>{
          setFocused1(true)
          setFocused(false)
        }
    






   
  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      console.log(result)
     
    } else {
      console.log('no image picked')
    }
  };
  
// pick profile image function end






    return(




      <View style={{flex:1}}>

        <StatusBar style="dark"/>

        <View style={styles.container}>
          <View style={{   width:'100%', backgroundColor:'whitesmoke', height: scale(100)}}>


                 <View style={{marginTop:scale(50), gap:scale(65), flexDirection:'row', alignItems:'center', paddingHorizontal:scale(25)}}>
                    <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Profile')}>
                          <View style={{}}>
                          <Icon2 name="arrow-back-ios" color="black" size={scale(25)}/>
                                 </View>
                    </TouchableOpacity>
                    <Text style={{fontWeight:700, fontSize:scale(15)}}>Edit Personal Info</Text>
                </View>



                      


             


          </View>



























          <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>
            
            <View>



 <View style={{alignItems:'center', marginTop:scale(15)}}>
 

   <TouchableOpacity activeOpacity={0.8} onPress={pickImageAsync}>

               
<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(60), height:scale(60), borderRadius:50, borderColor:'#f17a28'}}>
    <Image source={imageSource} style={selectedImage ? styles.realImage : styles.placeholderImage}/>

    <View  style={{backgroundColor:'#2B04DB', position:'absolute', left:scale(50), top:scale(20), justifyContent:'center', alignItems:'center',  marginTop:scale(10), width:scale(25), height:scale(25), borderRadius:50,}}>
    <Image source={require('../../images/gallery.png')} style={{width:scale(12), height:scale(12), }}/>
    </View>
    

</View>
</TouchableOpacity>
 </View>





<View style={{marginTop:scale(60)}}>







<View>

<TextInput
    onFocus={handleFocus}
    type="text"
    placeholder= 'first name'
    style={ focus ? styles.focusedInput : styles.input}
      onChangeText={text => setFirstName(text)}
      value={firstName}
    />
    {firstName  &&
    <TouchableOpacity activeOpacity={0.9}  onPress={()=>setFirstName('')} >
    <Icon5 name="times-circle-o"  style={{position:'absolute', right:scale(10), top:scale(-26)}} size={scale(17)} />
      </TouchableOpacity>}
</View>







<View style={{marginTop:scale(20)}}>

<TextInput
    onFocus={handleFocus1}
    type="text"
    placeholder= 'last name'
    style={ focus1 ? styles.focusedInput : styles.input}
      onChangeText={text => setLastName(text)}
      value={lastName}
    />
    {lastName  &&
   <TouchableOpacity activeOpacity={0.9}  onPress={()=>setLastName('')} >
    <Icon5 name="times-circle-o"  style={{position:'absolute', right:scale(10), top:scale(-26)}} size={scale(17)} />
      </TouchableOpacity>}

</View>










<View style={{marginTop:scale(70)}}>




        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6,  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                           <Icon name="shield-key-outline" color="#2B04DB" size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Change Email Address</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9),marginTop:scale(2)}}>Tassyomah@gmail.com</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




     
         
        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6, marginTop:scale(20),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                           <Icon name="phone" color="#2B04DB" size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Phone Number</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9), marginTop:scale(2)}}>+ Add phone number</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>

         </View>


</View>











       <View style={{justifyContent:'center', marginTop:scale(60), alignItems:'center'}}>
   
                     <TouchableOpacity activeOpacity={0.7}  >
                                             <View style={{ height: scale(45),
                                                            width:scale(270),
                                                           backgroundColor: '#2B04DB',
                                                            borderWidth:0.3,
                                                             borderColor: 'gray',
                                                                borderRadius:50,
                                                             justifyContent:'center',
                                                             textAlign:'center',
                                                          alignItems:'center'
                                                          }}>
                                          
                                                 <Text style={{fontSize:scale(13), fontWeight:'bold', color:'white' }}>Save Changes</Text>
                                               </View>
                                               </TouchableOpacity>
   
                    </View>



            </View>
           



























            </ScrollView>


      </View>


      <View style={{backgroundColor:'white', height:scale(45)}}>

      </View>


  
    
    

  

      </View>
    



      
    )
}







const styles = StyleSheet.create({




    placeholderImage:{
        width:scale(70),
         height:scale(70), 
         resizeMode:'cover',
          borderRadius:scale(50)


    },



   realImage:{
        width:scale(70),
         height:scale(70), 
         resizeMode:'cover',
          borderRadius:scale(50)

    },




     input: {
        height: scale(40),
       // margin:scale(12),
        padding: 10,
        width:scale(310),
        borderRadius:10,
        borderWidth: 0.8,
       // backgroundColor:'#F2F3F5',
      //  elevation:10,
        borderColor:'gray'
     

      },




      
      
    focusedInput: {
        height: scale(40),
       // margin:scale(12),
        padding: 10,
        width:scale(310),
        borderRadius:10,
        borderWidth: 0.8,
       // backgroundColor:'#F2F3F5',
       // elevation:10,
        borderColor:'#2B04DB'
     
  
      },



  



























  









  headerContainer: {
    marginTop:scale(13),
   // marginHorizontal: scale(10),
    paddingHorizontal:scale(20)

   
  },



 











  container2: {
    flex: 1,
   // paddingTop: 200,
    
  },
 



  container1: {
    flex: 1,
  
  },



    container: {
         flex: 1,
      
      },
     
    


});


export default EditProfile