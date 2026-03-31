import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

import Ppf from './assets/Images/Ppf.png'
import MaterialIcons from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/SimpleLineIcons';

import NoConnection from './assets/Images/noConnection.svg'

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

export default function Page() {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.menuContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Image source={Ppf} style={styles.circle} />
          <View style={styles.TextCon}>
            <Text
              style={{
                fontFamily: 'Nunito-Bold',
                opacity: 0.4,
                fontSize: responsiveFontSize(2.2),
                marginBottom: hp(0.4)
              }}>Hello,</Text>
            <Text
              style={{
                fontFamily: 'Nunito-Bold',
                fontSize: responsiveFontSize(2.4),

              }}>Jay Gandhi</Text>
          </View>

        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

          <Ionicons
            style={styles.notiIcon}
            name="bell" size={25} color="#2D504A" />

          <MaterialIcons name="menu" size={31} color="#2D504A" />
        </View>
      </View>
      <View style={styles.bodyContainer}>
        {/* This is second Container */}
        <NoConnection style={styles.errorImage}/>
        <Text
          style={styles.mainText}
        >NO DATA YET</Text>
        <Text
          style={{
            opacity:0.4,
            fontFamily:'Nunito-Regular',
            fontSize:responsiveFontSize(2)
          }}
        >
        Company hasn't shared data with You.
        </Text>
        <TouchableOpacity style={styles.button}>
          <Text>Add Company</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({

  mainContainer: {
    flex:1,
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: wp(5),
    height: hp(12),
    // backgroundColor: 'red'
  },
  TextCon: {
    paddingHorizontal: wp(3),
  },
  circle: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(7.5),
  },
  notiIcon: {
    borderWidth: 1,
    borderRadius: wp(9),
    paddingHorizontal: wp(1),
    paddingVertical: wp(1),
    marginRight: wp(2),
    borderColor: '#95D5B2'
  },
  bodyContainer:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  },
  errorImage:{
    height:hp(50),
    width:wp(50),
  },
  mainText:{
    fontFamily:'Nunito-Regular',
    paddingTop:hp(3),
    paddingBottom:hp(3),
    fontSize:responsiveFontSize(4)
  },
  button:{
    borderWidth:1,
  },

})