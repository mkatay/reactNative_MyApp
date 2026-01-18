import { View, Text,StyleSheet,ImageBackground, Pressable } from 'react-native'
import React from 'react'
import bgImg from '@/assets/images/coffees/coffee1.jpg'
import { Link } from 'expo-router'

const app = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={bgImg}
        resizeMode='cover'
        style={styles.image}
      >
         <Text style={styles.title}>Cofee Shop</Text>
         <Link   href={'/contact'} style={{ marginHorizontal:'auto',}} asChild>
            <Pressable style={styles.button}>
                <Text style={styles.buttonText}> Explore</Text>
            </Pressable>
         </Link>
      </ImageBackground>
     
    </View>
  )
}

export default app

const styles=StyleSheet.create({
  container:{
    flex:1,
    flexDirection:'column',

  },
  title:{
    color:'white',
    fontSize:42,
    fontWeight:'bold',
    textAlign:'center',
    backgroundColor:'rgba(0,0,0,0.5)',
    marginBottom:80
  },
  image:{
    width:'100%',
    height:'100%',
    flex:1,
    resizeMode:'cover',
    justifyContent:'center'
  },
 /* link:{
    color:'white',
    fontSize:16,
    fontWeight:'bold',
    textAlign:'center',
    textDecorationLine:'underline',
    marginHorizontal:'auto',
    padding:5
  }  ,*/
  buttonText:{
    color:'white',
    fontSize:16,
    fontWeight:'bold',
    textAlign:'center',
    padding:5
  }  ,
  button:{
    height:60,
    borderRadius:20,
    backgroundColor:'rgba(0,0,0,0.75)',
    padding:6,
    justifyContent:'center',
    width:180
  }

})