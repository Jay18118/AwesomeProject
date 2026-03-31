import { StyleSheet, Text, View, PixelRatio, Dimensions, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import Profile from './assets/Images/Profile.svg'
import Password from './assets/Images/Password.svg'
import Circles from './assets/Images/Circles.svg'
import React from 'react';
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';




const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')
export const hp = percentage => {
    return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * percentage) / 100);
};
export const wp = percentage => {
    return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * percentage) / 100);
};

export default function ResponsivePage() {

    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', () => {
            setKeyboardVisible(true);
        });

        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardVisible(false);
        });

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);


    return (
        <SafeAreaView edges={['right', 'left', 'bottom']} style={{ flex: 1 }}>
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
                    <View style={styles.mainContainer}>

                        <View
                            style={[
                                styles.container1,
                                isKeyboardVisible ? { transform: [{ translateY: -hp(10) }] } : { transform: [{ translateY: hp(0) }] },
                                { height: isKeyboardVisible ? hp(42) : hp(42), width: '100%' }
                            ]}
                        >
                            <Circles style={styles.circle} width={'100%'} height={'100%'} />
                        </View>

                        <View style={styles.container2}>

                            <View style={[styles.HeadingText,
                            isKeyboardVisible && {
                                marginTop: hp(-12),
                                marginBottom: hp(0),
                            },
                            ]}

                            >
                                <Text style={styles.boldText}>CAL</Text>
                                <Text style={styles.normalText}>Ready</Text>
                            </View>
                            <View style={styles.LoginCon}>
                                <View>
                                    <Text style={styles.LoginText}>Login</Text>
                                    <Text style={styles.TextNormal}>Please Sign In To Continue</Text>
                                </View>


                                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                                    <View style={styles.childContainer1}>
                                        <View style={styles.InputContainer}>
                                            <Profile width={scale(20)} height={verticalScale(20)} />
                                            <TextInput
                                                style={styles.textInput}
                                                placeholder='Username'
                                            >
                                            </TextInput>
                                        </View>
                                        <View style={styles.InputContainer}>
                                            <Password width={scale(20)} height={verticalScale(20)} />
                                            <TextInput
                                                style={styles.textInput}
                                                placeholder='Password'
                                            >
                                            </TextInput>
                                        </View>
                                    </View>
                                    <View>
                                        <View style={styles.childContainer2}>
                                            <TouchableOpacity style={[
                                                styles.button,
                                                isKeyboardVisible && { marginTop: hp(0) },
                                                ]}>
                                                <Text style={styles.buttonText}>Sign In</Text>
                                            </TouchableOpacity>
                                        </View>

                                        <View style={styles.footer}>
                                            <Text style={styles.footerText}>Don't have account? </Text>

                                            <TouchableOpacity>
                                                <Text style={styles.signUpLink}>Sign Up</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                </ScrollView>

            </KeyboardAvoidingView>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({

    mainContainer: {
        flex: 1,
    },
    container1: {
        height: hp(42),
    },
    circle: {
        height: '100%',
        width: '100%'
    },
    container2: {
        flex: 1,
        // justifyContent: 'space-between',
        marginHorizontal: wp(4),
        marginTop: hp(5)
    },
    HeadingText: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    LoginCon: {

    },
    boldText: {
        fontFamily: 'Nunito-Bold',
        // fontWeight:'bold',
        fontSize: responsiveFontSize(5.4),
        color: '#2D504A',
    },
    normalText: {
        fontFamily: 'Nunito-Regular',
        fontSize: responsiveFontSize(5.4),
        color: '#2D504A',

    },
    LoginText: {
        marginTop: hp(4),
        marginBottom: hp(0.8),
        fontFamily: 'Nunito-SemiBold',
        fontSize: responsiveFontSize(2.3),
        color: '#2D504A',
    },
    TextNormal: {
        fontFamily: 'Nunito-SemiBold',
        fontSize: responsiveFontSize(2),
        opacity: 0.4,
        marginBottom: hp(2)
    },

    childContainer1: {
        //backgroundColor:'blue',
    },
    childContainer2: {
        //backgroundColor:'red'
    },
    InputContainer: {
        // paddingVertical: hp(1),
        paddingHorizontal: wp(1.5),
        marginBottom: hp(1.5),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: moderateScale(25),
        borderColor: '#95B5B2'
    },
    textInput: {
        flex: 1,
        fontStyle: 'Nunito-Regular'
    },
    button: {
        alignItems: 'center',
        borderRadius: wp(8),
        backgroundColor: '#95D5B2',
    },
    buttonText: {
        paddingVertical: hp(1.2),
        fontFamily: 'Nunito-Bold',
        color: '#2D504A',
        fontSize: responsiveFontSize(2.3),
    },
    footer: {
        marginTop: hp(1),
        flexDirection: 'row',
        justifyContent: 'center'
    },
    signUpLink: {
        fontFamily: 'Nunito-Regular',
        textDecorationLine: "underline",
        color: '#2D504A'
    },
    footerText: {
        fontFamily: 'Nunito-Regular',
        opacity: 0.4,
    },

})
