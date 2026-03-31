import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FlatCards() {
  return (
    <View>
      <Text style={styles.headingText}>FlatCards</Text>
      <View style={styles.container}>
        
        <View style={[styles.card , styles.cardOne]}>
            <Text>Red</Text>
        </View>
        <View style={[styles.card , styles.cardTwo]}>
            <Text>Blue</Text>
        </View>  
        <View style={[styles.card , styles.cardThree]}>
            <Text>Green</Text>
        </View>
        
              
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    headingText:{
        color:"white",
        fontSize:30,
        fontWeight:'bold',
        paddingHorizontal: 10
    },
    container:{
        flex:1,
        flexDirection:'row'
    },
    card:{
        flex:1,
        justifyContent:'center',
        alignItems: 'center',
        width:100,
        height:100,
        borderRadius:8,
        margin:8,
    },
    cardOne:{
        backgroundColor:"#EF5354"
    },
    cardTwo:{
        backgroundColor:"#1331da"
    },
    cardThree:{
        backgroundColor:"#2db714"
    }
})