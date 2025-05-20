
import {View,  StyleSheet, Text, StatusBar, Image, Dimensions,  TouchableOpacity}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import {useState} from "react"


import Icon from 'react-native-vector-icons/FontAwesome6'
import Onboarding from 'react-native-onboarding-swiper';

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'




const OnboardingSwiper = ()=>{

    const navigation = useNavigation()
     const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const Square = ({ isLight, selected }) => {
        let backgroundColor ;
        if (isLight) {
          backgroundColor = selected ? '#2B04DB' : '#2B04DB';
        } else {
          backgroundColor = selected ? '#2B04DB' : 'rgba(255, 255, 255, 0.5)';
        }
        return (
          <View
            style={{
              width: 7,
              height: 6,
              marginHorizontal: 3,
              backgroundColor,
              marginBottom:220
           
              
              
             
            }}
          />
        );
      };


      


const Done = ({ isLight, ...props }) => (
<View style={{ width:screenWidth -10,  flex:1, justifyContent:'center', alignItems:'center'}}>
      <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('SelectUser')}>
                <View style={styles.btn2}>
                    <Text style={{fontSize:scale(17), fontWeight:'bold', color:'white' }}>Get Started </Text>
                  </View>
                  </TouchableOpacity>


            



                 
</View>

);

const Skip = ({ isLight, skipLabel, ...props }) => (

   
    <TouchableOpacity style={styles.skip}   {...props}>
        <Text style={{fontSize:scale(17), fontWeight:500, color:'white'}}  {...props}>Skip</Text>
      </TouchableOpacity>
     

);

const Next = ({ isLight, ...props }) => (

  
    <TouchableOpacity style={styles.next}  {...props} >
     
      <Icon name="arrow-right-long" color="white" size={scale(20)}  {...props}/>
    
    
      </TouchableOpacity>
    

);


const backgroundColor = 'black'




    return(

        <View style={{flex:1,  }} >
        <StatusBar translucent backgroundColor='rgba(0,0,0,0)'/>

     

 
         <Onboarding   
    DotComponent={Square}
    NextButtonComponent={Next}
    SkipButtonComponent={Skip}
    DoneButtonComponent={Done}
    titleStyles={{ color: 'white',  }} 
    transitionAnimationDuration={800}
    onSkip={() => navigation.navigate("SelectUser")}   
    imageContainerStyles={{
       
        
        paddingBottom:0,
    
    }}
    bottomBarHeight={1}

    pages={[


   






      {
        backgroundColor:  backgroundColor,
        image: <Image source={require('../images/image6.jpg')}   style={{width: '100%', height:'110%', }} />,
        title:   <Text style={{ bottom:scale(200),   color:'white', fontSize:scale(17), fontWeight:900}}> {'Experience Worship\n \n Anytime  Anywhere '}</Text>,
        subtitle:    <Text >   </Text> ,  
      //  titleStyles: { color: 'green', position:'absolute' }, // overwrite default color
    
    
      },
      {
        backgroundColor:backgroundColor,
        image:<Image source={require('../images/image1.png')}    style={{width: '100%', height: '110%', }} />,
        title:   <Text style={{ bottom:scale(200),    color:'white', fontSize:scale(17), fontWeight:900}}> {'Discover .   Connect .   Worship .'}</Text>,
        subtitle:    <Text >   </Text> , 
      },

    ]}
  />  



    </View>
        
      
    )


}


export default OnboardingSwiper


const styles = StyleSheet.create({


         
    btn2:{
        height: scale(50),
        width:scale(260),
        backgroundColor:'#2B04DB',
        marginBottom:scale(210),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row'
     
        //elevation:5
        

    },


    btn:{
       
        height: scale(55),
        width:scale(300),
        backgroundColor:'#2B04DB',
        marginBottom:scale(210),
      
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center',
        

    }, 



 
    skip:{
        height:scale(55),
        marginLeft:scale(-130),
        width:scale(350),
        backgroundColor:'transparent',
        marginBottom:scale(140),
        borderRadius:7,
        justifyContent:'center',
        alignItems:'center'

    },


    next:{
        height:scale(30),
        marginRight:scale(20),
        width:scale(65),
      marginBottom:scale(140),
     
        justifyContent:'center',
        alignItems:'center'

    }


 
  })
