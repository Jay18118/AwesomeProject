import {
  Dimensions,
  PixelRatio,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  StatusBar,
} from 'react-native';
import React, { useState, useEffect } from 'react';
// import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RFValue, RFPercentage } from 'react-native-responsive-fontsize';
import Profile from './assets/Images/Profile.svg'
import Password from './assets/Images/Password.svg'
import Circles from './assets/Images/Circles.svg'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// ✅ Dynamic scale based on screen width/height (not a fixed base device)
export const wp = percentage => {
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * percentage) / 100);
};

export const hp = percentage => {
  return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * percentage) / 100);
};

export default function Respons_page() {
  // const insets = useSafeAreaInsets();

  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });

    const hide = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right', 'bottom']}>
      <StatusBar
        backgroundColor="transparent"
        translucent
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 40}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          scrollEnabled={false}
        >
          {/*  */}
          <View style={[styles.container]}>
            <View
              style={[
                styles.container1,

                keyboardVisible ? { transform: [{ translateY: -hp(10) }] } : { transform: [{ translateY: hp(0) }] },
                { height: keyboardVisible ? hp(42) : hp(42), width: '100%' },
              ]}
            >
              <Circles style={styles.circles} width={'100%'} height={'100%'} />
            </View>
            <View style={styles.container2}>
              <View
                style={[
                  styles.heading,
                  keyboardVisible && {
                    marginTop: hp(-9),
                    marginBottom: hp(0),
                  },
                ]}
              >
                <Text style={styles.heading1}>CAL</Text>
                <Text style={styles.heading2}>Ready</Text>
              </View>
              <View style={styles.credential}>
                <View>
                  <Text style={styles.Login}>Login</Text>
                  <Text style={styles.LoginText}>
                    Please Sign In to continue
                  </Text>
                </View>
                <View style={{ flex: 1, justifyContent: "space-between" }}>
                  <View >
                      <View style={styles.InputContainer}>
                           <Profile style={styles.Icons} />
                          <View style={styles.Inputs}>
                            <TextInput
                              style={[styles.InputField]}
                              placeholder="Username"
                            />
                          </View>
                        </View>
                        <View style={styles.InputContainer}>
                          <Password style={styles.Icons} />

                          <View style={styles.Inputs}>
                            <TextInput
                              style={styles.InputField}
                              placeholder="Password"
                              secureTextEntry
                            />
                          </View>
                        </View>
                  </View>
                  <View>
                    <View>
                      <TouchableOpacity
                        style={[
                          styles.ConfirmButtom,
                          keyboardVisible && { marginTop: hp(0) },
                        ]}
                      >
                        <Text style={styles.ButtonText}>Sign In</Text>
                      </TouchableOpacity>
                      <View style={styles.Bottom}>
                        <Text style={styles.LastText}>
                          Don't have account?{' '}
                        </Text>
                        <TouchableOpacity>
                          <Text style={styles.LastText1}>Sign Up</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  container1: {
    // flexDirection: 'row',
    height: hp(42),
  },
  circles: {
    // height:hp(42),
    // width:wp(42)
  },

  container2: {
    //height: hp(58),
    flex: 1,
  },
  heading: {
    marginTop: hp(5),
    marginBottom: hp(3),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  heading1: {
    fontFamily: 'Nunito-SemiBold',
    color: '#2D504A',
    fontSize: RFValue(35),
  },
  heading2: {
    fontFamily: 'Nunito-Regular',
    color: '#2D504A',
    fontSize: RFValue(35),
  },
  Login: {
    fontFamily: 'Nunito-Bold',
    fontSize: RFValue(20),
  },
  LoginText: {
    fontFamily: 'Nunito-SemiBold',
    fontSize: RFValue(14),
    opacity: 0.4,
    marginVertical: hp(0.5),
    marginBottom: hp(1.5),
  },
  credential: {
    flex:1,
    marginHorizontal: wp(5),
  },
  InputContainer: {
    borderWidth: 1,
    borderRadius: wp(45),
    borderColor: '#95D5B2',
    marginVertical: hp(0.5),
    flexDirection: 'row',
  },
  Inputs: {
    //width: '100%',
    flex: 1,
    //paddingHorizontal: wp(2.66),
  },
  InputField: {
    width: '100%',
    fontFamily: 'Nunito-Regular',
    height: hp(5.5),
    fontSize: RFValue(14),
    // marginVertical:
    alignItems:'center',
    justifyContent:'center',
    flex:1,
  },
  Icons: {
    marginVertical: hp(1.2),
    marginHorizontal: wp(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  ConfirmButtom: {
    backgroundColor: '#95D5B2',
    alignItems: 'center',
    borderRadius: wp(45),
    marginTop: hp(7),
  },
  ButtonText: {
    fontFamily: 'Nunito-Bold',
    fontSize: RFValue(18),
    color: '#2D504A',
    paddingVertical: hp(0.7),
  },
  Bottom: {
    marginTop: hp(1),
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: hp(0),
  },
  LastText: {
    fontFamily: 'Nunito-Regular',
    fontSize: RFValue(14),
    opacity: 0.4,
  },
  LastText1: {
    fontFamily: 'Nunito-Regular',
    fontSize: RFValue(14),
    textDecorationLine: 'underline',
    color: '#2D504A',
  },
});