import { StyleSheet, Text, TextInput, TouchableOpacity, View, Dimensions , PixelRatio} from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { responsiveFontSize } from 'react-native-responsive-dimensions'



const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const wp = percentage => {
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * percentage) / 100);
};

export const hp = percentage => {
  return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * percentage) / 100);
};


export default function SignUpPage() {

  const [selected, setSelected] = React.useState('Personal');
  const [open, setOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Select City');

  const options = ['Vadodara', 'Ahmedabad', 'Surat'];

  return (
    <SafeAreaView style={{
      flex: 1,
      margin: wp(5)
    }}>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between'
        }}>

        <View style={styles.Body}>
          <View style={{
            marginBottom: wp(2)
          }}>
            <Text style={{
              fontFamily: 'Nunito-SemiBold',
              fontSize: responsiveFontSize(2.5),
              color: '#2F2F2F',

            }}>Account Setup</Text>
            <Text style={styles.fontCommon}>Complete your basic information</Text>
          </View>
          <View style={{
            marginTop: hp(1),
            marginBottom: hp(2),
          }}>
            <Text style={[styles.fontCommon, { marginBottom: wp(1) }]}>Step 1 of 2</Text>
            <View style={styles.bar}>
              <View style={styles.innerBar}></View>
            </View>
          </View>
          <View>
            <Text style={{
              fontFamily: 'Nunito-SemiBold',
              fontSize: responsiveFontSize(2.2),
              color: '#2F2F2F',
              marginBottom: hp(1)
            }}>
              Basic Information
            </Text>
            {/* Use to control all the text Input boxes */}
            <View>
              <View style={styles.TextInput}>
                <TextInput
                  style={styles.font}
                  placeholder="First Name"
                  placeholderTextColor='rgba(63, 43, 47, 0.6)'
                // fontFamily:'Nunito-Regular'
                />
              </View>
              <View style={styles.TextInput}>
                <TextInput
                  style={styles.font}
                  placeholder="Last Name"
                  placeholderTextColor='rgba(63, 43, 47, 0.6)'
                />
              </View>
              <View style={styles.TextInput}>
                <TextInput
                  style={styles.font}
                  placeholder="Email"
                  placeholderTextColor='rgba(63, 43, 47, 0.6)'
                />
                <TouchableOpacity
                  style={styles.dropDown}
                  onPress={() => setOpen(!open)}
                >
                </TouchableOpacity>
              </View>
              <View style={[styles.TextInput, { flexDirection: 'row', alignItems: 'center' }]}>
                <TextInput
                  style={[styles.font, { flex: 1 }]}
                  placeholder="+91 | 1234567890"
                  placeholderTextColor='rgba(63, 43, 47, 0.6)'
                  editable={false}
                />
                <Text style={{
                  flexDirection: 'row',
                  fontFamily: 'Nunito-Regular',
                  marginRight: wp(3),
                  color: 'green'
                }}>Verified</Text>
              </View>
              <View style={styles.TextInput}>
                <TextInput
                  style={styles.font}
                  placeholder="City"
                  placeholderTextColor='rgba(63, 43, 47, 0.6)'
                />
              </View>
              <View style={styles.TextInputRadio}>
                <TextInput
                  style={styles.font}
                  placeholder="Usage type"
                  placeholderTextColor='rgba(63, 43, 47, 0.6)'
                  editable={false}
                />
                <View style={{ flexDirection: 'row', gap: wp(5) }}>
                  <TouchableOpacity onPress={() => setSelected('Personal')}>
                    <View style={{ flexDirection: 'row' }}>
                      <View style={styles.radio}>
                        {selected === 'Personal' && <View style={styles.radioInner} />}
                      </View>
                      <Text style={{ fontFamily: 'Nunito-Regular', color: '#3F2B2F' }}>Personal</Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setSelected('Organization')}>
                    <View style={{ flexDirection: 'row' }}>
                      <View style={styles.radio}>
                        {selected === 'Organization' && <View style={styles.radioInner} />}
                      </View>
                      <Text style={{ fontFamily: 'Nunito-Regular', color: '#3F2B2F' }}>Organization</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.Button}
          >
            <Text style={{
              color: 'white',
              fontFamily: 'Nunito-SemiBold',
              fontSize: responsiveFontSize(2.3)
            }}>
              Submit
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )

}


const styles = StyleSheet.create({
  Body: {
    // height: hp(80),
    // borderWidth: 1

  },
  bar: {
    backgroundColor: ' rgba(131, 137, 153, 0.2)',
    // borderWidth: 1,
    borderRadius: wp(2),
    height: hp(2)
  },
  innerBar: {
    backgroundColor: '#3F2B2F',
    height: hp(2),
    width: hp(3),
    borderRadius: hp(1.5),
  },
  Button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    height: hp(8),
    width: '100%',
    borderRadius: wp(10),
    backgroundColor: '#3F2B2F'
  },
  footer: {
    height: hp(10),
    alignItems: 'center',
  },
  font: {
    fontFamily: 'Nunito-Regular',
  },
  fontCommon: {
    opacity: 0.4,
    fontFamily: 'Nunito-Regular'
  },
  TextInput: {
    borderWidth: 1,
    borderColor: 'rgba(63, 43, 47, 0.6)',
    height: hp(7),
    borderRadius: wp(3),
    marginBottom: hp(1),
    justifyContent: 'center',
    paddingLeft: wp(2)
  },
  TextInputRadio: {
    borderWidth: 1,
    borderColor: 'rgba(63, 43, 47, 0.6)',
    height: hp(10),
    borderRadius: wp(3),
    // justifyContent: 'center',    
    paddingLeft: wp(2)
  },
  radio: {
    borderWidth: 1.5,
    height: wp(5),
    width: wp(5),
    borderRadius: wp(2.5),
    marginRight: wp(1),
  },
  radioInner: {
    width: wp(3),
    height: wp(3),
    borderRadius: wp(1.5),
    margin: wp(0.6),
    backgroundColor: '#D0c5c6'
  }

})