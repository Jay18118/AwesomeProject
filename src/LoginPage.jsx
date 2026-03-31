import { StyleSheet, Text, View, Dimensions, TextInput, TouchableOpacity } from 'react-native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import Profile from './assets/Images/Profile.svg'
import Password from './assets/Images/Password.svg'
import Circles from './assets/Images/Circles.svg'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


const { width, height } = Dimensions.get('window')
export default function App() {
  return (
    <View style={styles.cointer}>

      <View style={[styles.cointer1]}>
        <Circles style={styles.circles} />
      </View>

      <View style={styles.cointer2}>

        <View style={[styles.cointer3]}>

          <Text style={styles.bold}>CAL</Text>
          <Text style={styles.normal}>Ready</Text>
        </View>
        <View style={styles.cointer4}>
          <View>
            <Text style={styles.heading1}>Login</Text>
          </View>
          <View>
            <Text style={styles.heading2}>Please Sign In to continue</Text>
          </View>
          <View style={styles.inputContainer}>
            <Profile width={scale(20)} height={verticalScale(20)} />
            <TextInput
              style={styles.textInput}
              placeholder='Username'
            >
            </TextInput>
          </View>

          <View style={styles.inputContainer}>
            <Password width={scale(20)} height={verticalScale(20)} />

            <TextInput
              placeholder="Password"
              secureTextEntry
              style={styles.textInput}
            />
          </View>

          <View style={styles.divider} />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              Sign In
            </Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have account?</Text>

            <TouchableOpacity>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>


        </View>

      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  cointer: {
    flex: 1,
  },

  cointer1: {
    height: hp(42),
  },

  cointer2: {
    height: hp(58),
  },

  circles: {
    height: hp(100),
    width: wp(100)
  },


  cointer3: {
    marginTop: verticalScale(30),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cointer4: {
    margin: moderateScale(15),
    paddingTop: moderateScale(20)
  },
  bold: {
    fontFamily: 'Nunito-Bold',
    fontSize: responsiveFontSize(5),
    color: '#2D504A'
  },

  normal: {
    fontFamily: 'Nunito-Regular',
    fontSize: responsiveFontSize(5),
    color: '#2D504A'
  },
  heading1: {
    fontFamily: 'Nunito-Bold',
    fontSize: responsiveFontSize(3),
    color: '#2D504A'
  },

  heading2: {
    fontFamily: 'Nunito-Regular',
    fontSize: responsiveFontSize(2),
    paddingTop: moderateScale(6),
    opacity: 0.4
  },

  button: {
    marginTop: verticalScale(20),
    borderRadius: moderateScale(25),
    borderColor: '#000',
    alignItems: 'center',
    paddingVertical: moderateScale(10),
    backgroundColor: '#74C69D'
  },

  buttonText: {
    fontFamily: 'Nunito-Regular',
    fontSize: responsiveFontSize(2),
    color: '#000000',
  },

  footer: {
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: verticalScale(10),
  },

  footerText: {
    fontFamily: 'Nunito-Regular',
    fontSize: responsiveFontSize(2),
    opacity: 0.4,
    color: '#000'
  },
  signUpLink: {
    fontFamily: 'Nunito-Bold',
    marginLeft: scale(5),
    color: "#2D504A",
    textDecorationLine: 'underline'

  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(15),
    marginTop: verticalScale(10)
  },

  textInput: {
    flex: 1,
    marginLeft: scale(10),
    paddingVertical: verticalScale(12)
  }

}) 
