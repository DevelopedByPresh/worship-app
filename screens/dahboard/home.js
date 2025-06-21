


import MenuDrawer from 'react-native-side-drawer'

import { useEvent } from 'expo';

import {React, useState, useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, FlatList, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'




import { StatusBar } from 'expo-status-bar';



import { scale,  moderateScale } from 'react-native-size-matters'

import placeholderImage from "../../images/image2.png"
import avatar from "../../images/avatar.png"


import { useVideoPlayer, VideoView } from 'expo-video';

import {TrendingData, ClipsData} from "../data"












const Home = ()=>{

    const navigation = useNavigation();

    const videoRef = useRef(null);
  
 
    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

        
    const [openDrawer, setDrawerOpen] = useState(false)
      const [selectedOption, setSelectedOption] = useState('All');

    const options = ['All', 'Live', 'Event', 'Podcast',];
    


      const videoSource = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4';
    
    
    
    
          const player = useVideoPlayer(videoSource, (player) => {
            player.loop = true; // Optional: enable looping
          //  player.play(); // Optional: start playing immediately
          });
    
          
          const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
    
    


   
 
    const handleCheck = (option) => {
      setSelectedOption(option === selectedOption ? null : option);
    };



  








  



    const Trending = ({item})=>{
    
      return(
          
         <View>


          <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Details', item)}>

            <View style={{marginRight:scale(10)}} >
              <Image source={{uri:item.image}} style={{width:scale(200), resizeMode:'cover', height:scale(120),}}/>
            </View>
             <Text style={{fontWeight:900,marginTop:scale(5), fontSize:scale(11)}}>{item.title}</Text>
             <Text style={{fontWeight:400, fontSize:scale(8)}}>{item.name}</Text>


               <View style={{ position:'absolute', zIndex:999, bottom:scale(50) , right:scale(15),  borderRadius:5,  backgroundColor:'black', width:scale(30), justifyContent:'center', alignItems:'center', height:scale(20)}}>
            <Text style={{color:'white', fontWeight:600, fontSize:scale(9)}}>{item.time}</Text>
          </View>
               </TouchableOpacity>
         </View>
    

            
      
  
      )
  }





     const Clips = ({item})=>{


      // const videoSource2 = item.video
    
      //     const player2 = useVideoPlayer(videoSource2, (player2) => {
      //       player2.loop = true; // Optional: enable looping
      //     //  player.play(); // Optional: start playing immediately
      //     });
    
          
      //     const { isPlaying2 } = useEvent(player2, 'playingChange2', { isPlaying2: player2.playing });
    
    

 

      return(
          
         <View>


       


          
          <TouchableOpacity activeOpacity={0.7}>
            <View style={{marginRight:scale(10)}} >
              <Image source={{uri:item.image}} style={{width:scale(135), resizeMode:'cover', height:scale(270),}}/>
            </View>
             <Text style={{fontWeight:600,marginTop:scale(5), fontSize:scale(11)}}>{item.title}</Text>
             <Text style={{fontWeight:300, fontSize:scale(8)}}>{item.name}</Text>
               </TouchableOpacity>

                  <Text style={{position:'absolute', top:scale(9), left:scale(10)}}>
                 <Icon name="play-circle" size={scale(30)} color="white"/>

                </Text>
         </View>
    

            
      
  
      )
  }









    
    const ListCheckbox = ({ label, isChecked, onCheck }) => (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
        <View style={{flexDirection:'row', alignItems:'center',   gap:10 }}>
         <Text style={{color:isChecked ? 'white' : 'black', fontSize:scale(9), fontWeight:600}}>{label}</Text>
        </View>
      
      </TouchableOpacity>
    );
    
    




      
   
        
    

    const toggleDrawer = () => {
      setDrawerOpen(true)
    }


    
    const CloseDrawer = () => {
      setDrawerOpen(false)
    }


    const Logout = ()=>{
  

      Alert.alert(
        "Log out",
        "Are you sure you want to Log out?",
        [
          {
            text: "Cancel",
       
            style: "cancel" // Optional style: cancel, default, destructive
          },
          { text: "Logout", onPress: () => navigation.navigate('Login') }
        ],
        { cancelable: false } 
      );

    }





   const drawerContent = () => {
        return (
  

          <View  style={styles.animatedBox} >
            

           
             <View style={{height:scale(200)}}>

            


                <View style={{  gap:scale(20), flexDirection:'row', paddingHorizontal:scale(20), paddingVertical:scale(70), backgroundColor:'white', }}>

           
                   <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Profile')}> 
          <View >      
             <View style={{backgroundColor:'white', marginTop:moderateScale(-10),  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(45), height:scale(45), borderRadius:50, borderColor:'black'}}>
                 <Image source={avatar} style={{width:scale(50), height:scale(50), borderRadius:50}}/>
             </View>

        <Text 
           style={{
          position:'absolute',
          borderColor:'#100076',
          borderWidth:1.5,
           borderStyle:'dashed', 
           fontSize:scale(10),
           left:scale(33),
           top:scale(-10),
            backgroundColor:'white', 
            width:scale(19),
            height:scale(19),
            color:'white',
             borderRadius:50,
             alignItems:'center',
             justifyContent:'center',
             textAlign:'center'
           }}
           > 
           <Icon size={scale(17)} name="check-bold" style={{color:'#100076', textAlign:'center' }}/>

               </Text>
               
             </View> 
     </TouchableOpacity> 


             <View >
             <Text style={{color:'black', fontSize:scale(14), fontWeight:900}}>Blessing Ola</Text>
             <Text style={{color:'black', fontSize:scale(8), fontWeight:400}}>Worsshipper since 2025</Text>
             </View>


              <TouchableWithoutFeedback onPress={CloseDrawer}>

              <Text style={{position:'absolute', right:scale(20), top:scale(45)}}>
                <Icon4 name="x" size={scale(22)} />
              </Text>

              </TouchableWithoutFeedback>

           

            

             </View>

             <View style={{paddingHorizontal:scale(20),  marginTop:scale(35)}}>

           


             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row', alignItems:'center', gap:scale(12)}}  >
             <Icon name="book-cross" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Sermon Library</Text>

             </View>
             </TouchableOpacity>


                   <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(30), alignItems:'center', gap:scale(12)}}  >
             <Icon name="calendar-blank-outline" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Events Calendar</Text>

             </View>
             </TouchableOpacity>



             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(30), alignItems:'center', gap:scale(12)}} onPress={Logout}  >
             <Icon4 name="person-praying" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Prayer Request</Text>

             </View>
             </TouchableOpacity>



             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(30), alignItems:'center', gap:scale(12)}}   >
             <Icon name="book-open-variant" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Bible Study</Text>

             </View>
             </TouchableOpacity>



             
             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(30), alignItems:'center', gap:scale(12)}}   >
             <Icon name="steering" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Preferences</Text>

             </View>
             </TouchableOpacity>



              
             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(30), alignItems:'center', gap:scale(12)}} onPress={Logout}  >
             <Icon2 name="language" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Language</Text>

             </View>
             </TouchableOpacity>



                      
             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(30), alignItems:'center', gap:scale(12)}} >
             <Icon3 name="settings" size={scale(13)}  color='white' />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} >Settings</Text>

             </View>
             </TouchableOpacity>



















             <TouchableOpacity activeOpacity={0.5} onPress={Logout} >
             <View style={{ flexDirection:'row', marginTop:scale(30) ,alignItems:'center', gap:scale(12)}} onPress={Logout}  >
             <Icon3 name="logout" size={scale(13)}  color='white' onPress={Logout}  />
             <Text style={{fontWeight:500, fontSize:scale(12), color:'white'}} onPress={Logout} > Logout</Text>

             </View>
             </TouchableOpacity>




             <TouchableOpacity activeOpacity={0.7}  >
             <View style={{ flexDirection:'row',  marginTop:scale(40), alignItems:'center', gap:scale(12)}}   >
             <Icon4 name="hands-holding-circle" size={scale(13)}  color='white' />
             <Text style={{fontWeight:400, fontSize:scale(12), color:'white'}} >Support Worsship</Text>

             </View>
             </TouchableOpacity>









          








         


             </View>







             </View>
           


          </View>
        );
      };


    return(




      <View style={{flex:1}} onPress={CloseDrawer}>




    

  

 <StatusBar style="dark"/>


 

 


        <View style={styles.container}>
       
            
        <MenuDrawer
          open={openDrawer}
          position={'left'}
          drawerContent={drawerContent()}
          drawerPercentage={scale(70)}
          animationTime={250}
          overlay={true}
          opacity={0.1}
        >
         

          <View style={{ position:'absolute', zIndex:999, height:scale(150),   }}>

            <View style={{ flexDirection:'row', gap:scale(210), justifyContent:'space-between', paddingHorizontal:scale(15),  marginTop:scale(35)}}>
            <Icon name="menu" size={scale(20)} onPress={toggleDrawer}  style={{borderRadius:50, color:'black', padding:scale(5)}}/>


            <View style={{flexDirection:'row', gap:10, justifyContent:'center', alignItems:'center', }}>

              <View style={{borderColor:'#2B04DB', borderWidth:1, borderRadius:50,}}>
            <Icon name="bell-outline" size={scale(17)}  style={{borderRadius:50, color:'#2B04DB', padding:scale(5)}} />

            <Text style={{position:'absolute',  fontSize:scale(9),left:scale(18), top:scale(-5), backgroundColor:'#2B04DB', width:scale(13), height:scale(13), color:'white', borderRadius:50, alignItems:'center', justifyContent:'center', textAlign:'center'}}>5</Text>
              </View>
   
   <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Profile')}>
            <View style={{  borderColor:'#2B04DB', justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(40), height:scale(40), borderRadius:50, }}>
                 <Image source={avatar} style={{width:scale(29), height:scale(29), borderRadius:50}}/>
             </View>
             </TouchableOpacity>

            </View>

            </View>




              <View style={{ flexDirection:'row', justifyContent:'flex-start', gap:scale(10),  width:screenWidth-40, alignSelf:'center', alignItems:'center'}}>
              {options.map((option) => (
              <TouchableOpacity activeOpacity={0.7}  onPress={() => handleCheck(option)} key={option}  >
              
             
                
                          <View key={option}
                          style={{
                            height:scale(25),
                            width:scale(50),
                            backgroundColor: selectedOption===option ? '#2B04DB' :  'transparent',
                            marginTop:scale(12),
                            borderWidth:0.7,
                            borderColor: selectedOption ===option ? '#2B04DB' : 'gray',
                            borderRadius:50,
                            justifyContent:'center',
                           // paddingLeft:scale(20),
                            textAlign:'center',
                            alignItems:'center',
                            flexDirection:'row'
                          }}
                          
                          onPress={() => handleCheck(option)} >
                                <ListCheckbox 
                                  key={option}
                                  label={option}
                                  isChecked={selectedOption === option}
                                  onCheck={()=>handleCheck(option)}
                                  />   
                            </View>
                            </TouchableOpacity>
                            
                            
                             ))}

                             <Text style={{marginTop:scale(15)}}>
                              <Icon2 name="search" size={scale(26)} />
                              </Text>
            
            </View>





         
          </View>


          <ScrollView style={styles.headerContainer}  showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>

            <View style={{paddingHorizontal:scale(5)}}>

            <Text style={{color:'black', fontWeight:700, fontSize:scale(15)}}>Trending Live Streams</Text>



        

              



              
          <View style={{marginTop:scale(15)}}>


          <FlatList 
                horizontal
                showsHorizontalScrollIndicator={false} 
                data={TrendingData}
                 renderItem={({item})=> <Trending item={item}
                 keyExtractor={(item) => item.id}
                 />}/>


     

          </View>






          <View style={{backgroundColor:'#e5e5ff',    width:screenWidth-40, marginTop:scale(30), width:scale('90%'),  height:scale(130)}}>
            
            <View style={{flexDirection:'row', justifyContent:'space-between', paddingHorizontal:scale(10)}}>

              <View style={{marginTop:scale(15)}}>
                <Text style={{fontWeight:900, fontSize:scale(13)}}>Schedule Events</Text>
                <Text style={{marginTop:scale(5), fontSize:scale(10)}}>Living Faith Church (LFC)</Text>


                <TouchableOpacity activeOpacity={0.7}  >
                            <View style={styles.btn}>
                                <Text style={{fontSize:scale(10),  color:'white'}}>Join Live Stream</Text>
                              </View>
                              </TouchableOpacity> 


              </View>

              <View>
                <Image source={require('../../images/oy.png')} style={{width:scale(130), height:scale(130)}}/>
              </View>
            </View>

          </View>




{/* features start */}
<View style={{ width:screenWidth-40,}}>



          <View style={{marginTop:scale(20),}}>
            <Text style={{fontWeight:900, fontSize:scale(15)}}>Features</Text>
          </View>


          <View style={{marginTop:scale(10),  flexDirection:'row', gap:scale(15)}}>

            <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('MyChurch')}>

            <View style={{backgroundColor:'#FE8B6E', paddingHorizontal:scale(10),paddingVertical:scale(10), borderRadius:15, width:scale(150), height:scale(70)}}>
             <Text><Icon name="church" color="white" size={scale(25)}/></Text>
             
              <Text style={{marginTop:scale(8), color:'white', fontWeight:600}}>My Church</Text>

            </View>
            </TouchableOpacity>



            <TouchableOpacity activeOpacity={0.7}>
                <View style={{backgroundColor:'#0980B8', paddingHorizontal:scale(10),paddingVertical:scale(10), borderRadius:15, width:scale(150), height:scale(70)}}>
             <Text><Icon4 name="thumbs-up" color="white" size={scale(20)}/></Text>
             
                 <Text style={{marginTop:scale(8), color:'white', fontWeight:600}}>Event</Text>

            </View>
             </TouchableOpacity>



         


          </View>





             <View style={{marginTop:scale(10),  flexDirection:'row', gap:scale(15)}}>

              <TouchableOpacity activeOpacity={0.7}>

            <View style={{backgroundColor:'#7421CF', paddingHorizontal:scale(10),paddingVertical:scale(10), borderRadius:15, width:scale(150), height:scale(70)}}>
             <Text>  <Icon name="message-reply-text" color="white" size={scale(25)}/></Text>
             
              <Text style={{marginTop:scale(8), color:'white', fontWeight:600 }}>Testimony</Text>

            </View>
            </TouchableOpacity>



<TouchableOpacity activeOpacity={0.7}>
                <View style={{backgroundColor:'#1C534D', paddingHorizontal:scale(10),paddingVertical:scale(10), borderRadius:15, width:scale(150), height:scale(70)}}>
             <Text><Icon4 name="person-praying" color="white" size={scale(25)}/></Text>
             
              <Text style={{marginTop:scale(8), color:'white', fontWeight:600}}>Prayer Request</Text>

            </View>
            </TouchableOpacity>



         


          </View>







             <View style={{marginTop:scale(10),  flexDirection:'row', gap:scale(15)}}>

              <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Donate')}>

            <View style={{backgroundColor:'#3032A3', paddingHorizontal:scale(10),paddingVertical:scale(10), borderRadius:15, width:scale(150), height:scale(70)}}>
             <Text>  <Icon name="hand-coin" color="white" size={scale(25)}/></Text>
             
              <Text style={{marginTop:scale(5),  color:'white', fontWeight:600}}>  Donate</Text>

            </View>
            </TouchableOpacity>


            <TouchableOpacity activeOpacity={0.7}>
                <View style={{backgroundColor:'#CC6002', paddingHorizontal:scale(10),paddingVertical:scale(10), borderRadius:15, width:scale(150), height:scale(70)}}>
             <Text>  <Icon name="steering" color="white" size={scale(25)}/></Text>
             
              <Text style={{marginTop:scale(5),  color:'white', fontWeight:600}}>  Community</Text>

            </View>
            </TouchableOpacity>






          </View>


</View>
{/* end of Features */}





{/* Weekly stream start */}
<View style={{   width:screenWidth-40, paddingHorizontal:scale(5), marginTop:scale(30)}}>

  <View style={{flexDirection:'row', justifyContent:'space-between'}}>
    <Text style={{fontWeight:900, fontSize:scale(14)}}>Weekly Stream</Text>

    <View style={{flexDirection:'row', gap:scale(10), alignItems:'center', justifyContent:'center'}} >
    <Text style={{fontWeight:700, fontSize:scale(13)}}>More</Text>
    <Icon2 name="arrow-forward-ios" size={scale(15)}/>
    
    </View>


  </View>

  <View style={{marginTop:scale(-15)}}>
            <View>
                <VideoView style={styles.video} player={player}  allowsFullscreen allowsPictureInPicture={false} nativeControls={false}  />
        
                  <View style={{position:'absolute', top:scale(45),  left:scale(10)}} >
                 <TouchableOpacity activeOpacity={0.5}     onPress={() => {
                if (isPlaying) {
                  player.pause();
                } else {
                  player.play();
                }
              }}>
                     <Text >
                    <Icon name={ isPlaying ? "pause-circle" : "play-circle"} size={scale(40)} color="white" />
                     </Text>
    
                 </TouchableOpacity>
                 
    
          </View>

        
    
          <View style={{ position:'absolute', zIndex:999, bottom:scale(50) , right:scale(15),  borderRadius:5,       backgroundColor:'black', width:scale(30), justifyContent:'center', alignItems:'center', height:scale(20)}}>
            <Text style={{color:'white', fontWeight:600, fontSize:scale(9)}}>10:45</Text>
          </View>
        </View>


        
  <View style={{flexDirection:'row', marginTop:scale(-30),  justifyContent:'space-between'}}>

     <Text style={{fontWeight:400,  fontSize:scale(10)}}>Hallelujah Praise</Text>

     <TouchableOpacity activeOpacity={0.7}>
         <Text><Icon name="dots-vertical" size={scale(25)}/></Text>

     </TouchableOpacity>
  

  </View>



  </View>

</View>
{/* weekly stream end */}


{/* Clips start */}

<View style={{marginTop:scale(15)}}>
  <Text style={{fontWeight:700, fontSize:scale(17)}}>Clips</Text>


<View style={{marginTop:scale(13)}}>


    <FlatList 
                horizontal
                showsHorizontalScrollIndicator={false} 
                data={ClipsData}
                 renderItem={({item})=> <Clips item={item}
                 keyExtractor={(item) => item.id}
                 />}/>
                 </View>



            <Text></Text>
            <Text></Text>
 



</View>

{/* clips end */}







            </View>

     
          
        


            </ScrollView>







     
   




   
        </MenuDrawer> 






  
 <View style={{backgroundColor:'white', height:scale(45)}}>


</View> 



       
      </View>
    

  

      </View>
    



      
    )
}







const styles = StyleSheet.create({

  
  video: {
    width: '100%',
    height:scale(245),
  },



    btn:{
       


        height: scale(25),
        width:scale(130),
        backgroundColor:'#573EFF',
        marginTop:scale(30),
        borderWidth:0.3,
        borderColor:'gray',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        flexDirection:'row',
        elevation:15
        

    }, 





  headerContainer: {
    marginTop:scale(150),
    marginHorizontal: scale(10),
    paddingHorizontal:scale(5)

   
  },



  animatedBox: {
     
    backgroundColor: "#100076",
    height:'150%',
    zIndex: 0,
  //  marginTop:40
   
  },












  container2: {
    flex: 1,
   // paddingTop: 200,
    
  },
  contentContainer: {
    flex: 1,
    padding: 14,
    zIndex:1
  //  alignItems: 'center',
  },



  container1: {
    flex: 1,
  
  },



    container: {
         flex: 1,
      
      },
     
    


});


export default Home