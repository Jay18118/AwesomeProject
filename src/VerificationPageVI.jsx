import { StyleSheet, Text, View, Dimensions, Modal, TextInput, ScrollView, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import { SafeAreaView } from 'react-native-safe-area-context'
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
export const wp = percentage => (SCREEN_WIDTH * percentage) / 100;
export const hp = percentage => (SCREEN_HEIGHT * percentage) / 100;
import DocData from './Data2.json'

import JsonData from './categorie.json'
import Search from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PaymentGateway from './payment.json';
const iconMap = {
    UPI: UPI,
    Credit_card: Credit_card,
    Debit_card: Debit_card
};

import UPI from './assets/Images/upi_logo.svg';
import Credit_card from './assets/Images/mastercard.svg';
import Debit_card from './assets/Images/debit_card.svg';


const Bold = 'Nunito-Bold'
const Regular = 'Nunito-Regular'
const SemiBold = 'Nunito-SemiBold'

const VerificationPageVI = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selected, setSelected] = useState(null);
    const [docModal, setDocModal] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState(null);
    const [docValue, setDocValue] = useState('');
    const [isOtherSelected, setIsOtherSelected] = useState(false);
    const [customValue, setCustomValue] = useState('');
    const [paymentModal, setPaymentModal] = useState(false);
    const [Payment, setPayment] = useState('');
    const [verifyDone, setVerifyDone] = useState(false);
    const [name, SaveName] = useState('');


    const docLengthMap = {
        'GST Number': 15,
        'CIN Number': 21,
        'MSIN Number': 15,
        'Bank Account': 12
    };

    const requiredLength = docLengthMap[selectedDoc] || 0;

    const isFormValid =
        (selected || customValue) &&
        selectedDoc &&
        docValue.length === requiredLength;

    return (
        <SafeAreaView style={{
            flex: 1,
            margin: hp(2)
        }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'android' ? 20 : 0}
            //  keyboardVerticalOffset={hp(5)}
            >
                {/* Main Container */}
                {/* <View style={styles.main}> */}
                <ScrollView
                    contentContainerStyle={{ paddingBottom: hp(20) }}
                    keyboardShouldPersistTaps="handled"

                >

                    <View style={{ flex: 1 }}>

                        {/* body container */}
                        <View style={styles.Body}>
                            <View style={{ marginBottom: hp(2) }}>
                                <Text style={{
                                    fontFamily: Regular,
                                    fontSize: responsiveFontSize(3)
                                }}>
                                    Verification
                                </Text>
                                <Text style={styles.FontRegular}>
                                    Complete KYC to activate your account
                                </Text>
                            </View>

                            <View style={{ marginBottom: hp(2) }}>
                                <Text style={[styles.FontRegular, { marginBottom: hp(1) }]}>
                                    Step 2 of 2
                                </Text>
                                <View style={styles.bar}>
                                    <View style={styles.innerBar}></View>
                                </View>
                            </View>

                            {/* Organization Name */}
                            <View>
                                <Text style={[styles.FontMain, { marginBottom: hp(1) }]}>
                                    Organization Name
                                </Text>

                                <View style={styles.TextInput}>
                                    <TextInput
                                        style={{ fontFamily: Regular }}
                                        placeholder="Enter name as mentioned in your document"
                                        value={name}
                                        onChangeText={(text) => SaveName(text)}

                                    />
                                </View>
                            </View>

                            {/* Business Category */}
                            <View>
                                <Text style={[styles.FontMain, { marginBottom: hp(1) }]}>
                                    Bussiness Category
                                </Text>

                                <View style={styles.TextInput}>

                                    {!isOtherSelected ? 
                                    (
                                        // 👉 NORMAL MODE (Dropdown)
                                        <TouchableOpacity
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                width: '100%'
                                            }}
                                            onPress={() => setModalVisible(true)}
                                        >
                                            <Text
                                                style={{
                                                    fontFamily: Regular,
                                                    opacity: selected ? 1 : 0.4
                                                }}
                                            >
                                                {selected || "Select your bussiness type"}
                                            </Text>

                                            <Icon name="keyboard-arrow-down" size={24} color="black" />
                                        </TouchableOpacity>

                                    ) : (
                                        // 👉 OTHER MODE (Input in SAME PLACE)
                                        <TextInput
                                            placeholder="Enter your business category"
                                            value={customValue}
                                            onChangeText={setCustomValue}
                                            autoFocus={true}
                                            style={{ fontFamily: Regular }}
                                        />
                                    )}

                                    {/* MODAL */}
                                    <Modal transparent visible={modalVisible} animationType="slide">
                                        <View style={styles.overlay}>

                                            <TouchableOpacity
                                                style={{ flex: 1 }}
                                                onPress={() => setModalVisible(false)}
                                            />

                                            <View style={styles.sheet}>

                                                <TouchableOpacity
                                                    onPress={() => setModalVisible(false)}
                                                    style={styles.closeBtn}
                                                >
                                                    <Text style={{ color: '#fff' }}>X</Text>
                                                </TouchableOpacity>

                                                <Text style={styles.title}>Select Category</Text>

                                                <View style={styles.SearchBar}>
                                                    <Search name="search" size={18} style={{ marginLeft: wp(2.5), opacity: 0.4 }} />
                                                    <TextInput placeholder="Search..." style={{ opacity: 0.5, flex: 1 }}
                                                        editable={false}
                                                    />
                                                </View>

                                                <FlatList
                                                    data={JsonData.categories}
                                                    keyExtractor={item => item.id.toString()}
                                                    renderItem={({ item }) => (
                                                        <TouchableOpacity
                                                            style={styles.item}
                                                            onPress={() => {
                                                                if (item.name === 'Other') {
                                                                    setIsOtherSelected(true);
                                                                    setCustomValue('');
                                                                    setSelected(null);
                                                                } else {
                                                                    setIsOtherSelected(false);
                                                                    setSelected(item.name);
                                                                }
                                                            }}
                                                        >
                                                            <Text
                                                                style={[
                                                                    styles.itemText,
                                                                    (selected === item.name || (item.name === 'Other' && isOtherSelected)) && {
                                                                        color: '#000000',
                                                                        fontFamily: "Nunito-Regular",
                                                                        opacity: 1
                                                                    }
                                                                ]}
                                                            >
                                                                {item.name}
                                                            </Text>
                                                        </TouchableOpacity>
                                                    )}
                                                />

                                                <TouchableOpacity
                                                    style={styles.selectBtn}
                                                    onPress={() => setModalVisible(false)}
                                                >
                                                    <Text style={styles.selectText}>Select</Text>
                                                </TouchableOpacity>

                                            </View>
                                        </View>
                                    </Modal>

                                </View>
                            </View>
                            {/* Verification Document */}
                            <View style={{ marginTop: hp(1) }}>
                                <Text style={[styles.FontMain, { marginBottom: hp(1) }]}>
                                    Select Verification Document
                                </Text>

                                <View style={[
                                    styles.TextInput,
                                    { height: selectedDoc ? hp(14) : hp(7) }
                                ]}>

                                    {/* Dropdown */}
                                    <TouchableOpacity
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            width: '100%'
                                        }}
                                        onPress={() => setDocModal(true)}
                                    >
                                        <Text
                                            style={{
                                                fontFamily: Regular,
                                                opacity: selectedDoc ? 1 : 0.4
                                            }}
                                        >
                                            {selectedDoc || "Select verification document"}
                                        </Text>

                                        <Icon name="keyboard-arrow-down" size={24} color="black" />
                                    </TouchableOpacity>

                                    {/* Input + Inline Verify */}
                                    {selectedDoc && (() => {

                                        const docLengthMap = {
                                            'GST Number': 15,
                                            'CIN Number': 21,
                                            'MSIN Number': 15,
                                            'Bank Account': 12
                                        };

                                        const requiredLength = docLengthMap[selectedDoc] || 0;
                                        const isValid = docValue.length === requiredLength;

                                        return (
                                            <View
                                                style={{
                                                    flexDirection: 'row',
                                                    alignItems: 'center',
                                                    borderWidth: 1,
                                                    borderColor: 'rgba(63, 43, 47, 0.6)',
                                                    borderRadius: wp(3),
                                                    marginTop: hp(1),
                                                    paddingHorizontal: wp(2),
                                                    height: hp(6)
                                                }}
                                            >
                                                {/* INPUT */}
                                                <TextInput
                                                    style={{
                                                        flex: 1,
                                                        fontFamily: Regular
                                                    }}
                                                    placeholder={`Enter ${selectedDoc}`}
                                                    value={docValue}
                                                    onChangeText={setDocValue}
                                                    maxLength={requiredLength}
                                                    keyboardType={
                                                        selectedDoc === 'Bank Account'
                                                            ? 'number-pad'
                                                            : 'default'
                                                    }

                                                />

                                                {/* VERIFY BUTTON */}
                                                <TouchableOpacity
                                                    disabled={!isValid}
                                                    onPress={() => setPaymentModal(true)} // optional (for next step)
                                                >
                                                    <Text
                                                        style={{
                                                            fontFamily: SemiBold,
                                                            marginLeft: wp(2),
                                                            color: isValid ? '#11ad3b' : '#aaa'
                                                        }}
                                                    >
                                                        Verify
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        );
                                    })()}
                                    {/* MODAL */}
                                    <Modal transparent visible={docModal} animationType="slide">
                                        <View style={styles.overlay}>

                                            <TouchableOpacity
                                                style={{ flex: 1 }}
                                                onPress={() => setDocModal(false)}
                                            />

                                            <View style={styles.sheet1}>

                                                <TouchableOpacity
                                                    onPress={() => setDocModal(false)}
                                                    style={styles.closeBtn}
                                                >
                                                    <Text style={{ color: '#fff' }}>X</Text>
                                                </TouchableOpacity>

                                                <Text style={styles.title}>Verify Via</Text>

                                                {DocData.documents.map((item) => (
                                                    <TouchableOpacity
                                                        key={item.id}
                                                        style={styles.item}
                                                        onPress={() => setSelectedDoc(item.name)}
                                                    >
                                                        <Text
                                                            style={{
                                                                fontFamily: Regular,
                                                                opacity: selectedDoc === item.name ? 1 : 0.6
                                                            }}
                                                        >
                                                            {item.name}
                                                        </Text>
                                                    </TouchableOpacity>
                                                ))}

                                                <TouchableOpacity
                                                    style={styles.selectBtn}
                                                    onPress={() => {
                                                        setDocValue('');
                                                        setDocModal(false);
                                                    }}
                                                >
                                                    <Text style={styles.selectText}>Select</Text>
                                                </TouchableOpacity>

                                            </View>
                                        </View>
                                    </Modal>

                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
                {/* Footer */}
                <View style={styles.footer}>
                    <TouchableOpacity style={[
                        styles.Button,
                        {
                            backgroundColor: isFormValid ? '#3F2B2F' : '#ccc',
                            opacity: isFormValid ? 1 : 0.6
                        }

                    ]}
                        disabled={!isFormValid}
                    >

                        <Text style={{
                            color: isFormValid ? '#FFFFFF' : '#000000',
                            fontFamily: 'Nunito-SemiBold',
                            fontSize: responsiveFontSize(2.5)
                        }}>Submit</Text>
                    </TouchableOpacity>
                </View>


                {/* </View> */}

            </KeyboardAvoidingView>
            <Modal transparent visible={paymentModal} animationType="slide">
                <View style={styles.overlay}>

                    <TouchableOpacity
                        style={{ flex: 1 }}
                        onPress={() => setPaymentModal(false)}
                    />

                    <View style={styles.BottomsheetView}>

                        <View style={styles.BottomsheetView1}>

                            <View style={{
                                alignItems: 'center',
                                borderBottomWidth: 2,
                                borderColor: '#b4abad',
                                paddingBottom: hp(1),
                                marginBottom: hp(1)
                            }}>
                                <Text style={{
                                    fontFamily: SemiBold,
                                    fontSize: responsiveFontSize(2.3)
                                }}>
                                    Verify Your Account
                                </Text>
                            </View>

                            <Text style={{
                                fontFamily: SemiBold,
                                marginTop: hp(1),
                                marginBottom: hp(1),
                                fontSize: responsiveFontSize(2.1)
                            }}>

                                Select Payment Method
                            </Text>

                            <FlatList
                                data={PaymentGateway}
                                keyExtractor={item => item.ID.toString()}
                                renderItem={({ item }) => {
                                    const IconComponent = iconMap[item.image];

                                    return (
                                        <TouchableOpacity onPress={() => setPayment(item.name)}>
                                            <View
                                                style={[
                                                    styles.optionBox,
                                                    {
                                                        borderColor:
                                                            Payment === item.name
                                                                ? '#3F2B2F'
                                                                : 'rgba(131,137,153,0.4)',
                                                    },
                                                ]}
                                            >

                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                    {IconComponent && <IconComponent style={styles.PaymentIcon} />}

                                                    <View>
                                                        <Text style={styles.optionTitle}>{item.name}</Text>
                                                        <Text style={styles.optionSub}>{item.details}</Text>
                                                    </View>
                                                </View>

                                                <View
                                                    style={[
                                                        styles.OuterCircle,
                                                        {
                                                            borderColor:
                                                                Payment === item.name ? '#3F2B2F' : '#848A9A',
                                                        },
                                                    ]}
                                                >
                                                    {Payment === item.name && (
                                                        <View style={styles.InnerCircle} />
                                                    )}
                                                </View>

                                            </View>
                                        </TouchableOpacity>
                                    );
                                }}
                            />

                            {/* PAY BUTTON */}
                            <View
                                style={[
                                    styles.payButton,
                                    {
                                        backgroundColor: Payment === '' ? '#D0C5C6' : '#3F2B2F',
                                    },
                                ]}
                            >
                                <TouchableOpacity
                                    disabled={Payment === ''}
                                    style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
                                    onPress={() => {
                                        setVerifyDone(true);
                                        setPaymentModal(false);
                                    }}
                                >
                                    <Text
                                        style={{
                                            color: Payment === '' ? '#3F2B2F' : '#FFF',
                                            fontFamily: SemiBold,
                                        }}
                                    >
                                        Pay Now (₹ 3.00)
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </View>

                </View>
            </Modal>
        </SafeAreaView >
    )
}

export default VerificationPageVI;

const styles = StyleSheet.create({
    main: {
        flex: 1,
        justifyContent: 'space-between'
    },

    FontMain: {
        fontFamily: Regular,
        fontSize: responsiveFontSize(2)
    },

    FontRegular: {
        fontFamily: Regular,
        fontSize: responsiveFontSize(2),
        opacity: 0.4
    },

    bar: {
        backgroundColor: 'rgba(131, 137, 153, 0.2)',
        borderRadius: wp(2),
        height: hp(2)
    },

    innerBar: {
        backgroundColor: '#3F2B2F',
        height: hp(2),
        width: hp(25),
        borderRadius: hp(1.5),
    },

    TextInput: {
        borderWidth: 1,
        borderColor: 'rgba(63, 43, 47, 0.6)',
        height: hp(7),
        borderRadius: wp(3),
        marginBottom: hp(1),
        justifyContent: 'center',
        paddingHorizontal: wp(3),
        // width: '100%'
    },

    footer: {
        alignItems: 'center'
    },

    Button: {
        alignItems: 'center',
        justifyContent: 'center',
        // borderWidth: 1,
        height: hp(8),
        width: '100%',
        borderRadius: wp(10),
        backgroundColor: '#3F2B2F'
    },

    DownArrow: {
        paddingRight: wp(1),
        justifyContent: 'center'
    },
    sheet: {
        width: '100%',
        backgroundColor: '#fff',
        borderTopLeftRadius: wp(5),
        borderTopRightRadius: wp(5),
        padding: wp(5),
    },
    sheet1: {
        height: hp(),
        width: '100%',
        backgroundColor: '#fff',
        borderTopLeftRadius: wp(5),
        borderTopRightRadius: wp(5),
        padding: wp(5),
    },

    title: {
        fontSize: wp(5),
        marginBottom: hp(1),
        fontFamily: SemiBold,
        textAlign: 'center',
    },

    SearchBar: {
        flexDirection: 'row',
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#00000047",
        borderRadius: wp(90),
        marginBottom: hp(1)
    },

    item: {
        paddingVertical: hp(1.8),
        borderBottomWidth: 1,
        borderColor: '#ddd',
    },

    itemText: {
        fontFamily: Regular,
        fontSize: wp(4),
        color: '#3F2B2F',
        opacity: 0.6
    },

    selectBtn: {
        marginTop: hp(2),
        height: hp(6),
        backgroundColor: '#3F2B2F',
        borderRadius: wp(10),
        justifyContent: 'center',
        alignItems: 'center',
    },

    selectText: {
        color: '#fff',
        fontSize: wp(5),
        fontFamily: SemiBold,
    },

    closeBtn: {
        position: 'absolute',
        top: -42,
        alignSelf: 'center',
        backgroundColor: '#484646',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10
    },
    inputField: {
        borderWidth: 1,
        borderColor: 'rgba(63, 43, 47, 0.6)',
        borderRadius: wp(3),
        marginTop: hp(1),
        paddingHorizontal: wp(3),
        height: hp(6),
        justifyContent: 'center'
    },
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    BottomsheetView: {
        backgroundColor: '#fff',
        width: wp(100),
        height: hp(48),
        borderTopLeftRadius: wp(8),
        borderTopRightRadius: wp(8),
    },
    BottomsheetView1: {
        margin: wp(5),
        flex: 1,
    },
    optionBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        padding: wp(1.5),
        paddingHorizontal: wp(2),
        marginVertical: wp(1.5),
        borderRadius: wp(3),
        backgroundColor: 'rgba(242,246,247,0.3)',
    },
    OuterCircle: {
        height: wp(7),
        width: wp(7),
        borderRadius: wp(3.5),
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    InnerCircle: {
        height: wp(4),
        width: wp(4),
        borderRadius: wp(2),
        backgroundColor: '#3F2B2F',
    },
    payButton: {
        width: wp(90),
        height: hp(5),
        borderRadius: wp(45),
    },
    PaymentIcon: {
        height: hp(3),
        width: wp(12),
        resizeMode: 'cover',
        marginRight: wp(3),
    },
    BottomHeadingView: {
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#3F2B2F',
    }, optionTitle: {
        fontFamily: SemiBold,
        fontSize: responsiveFontSize(),
    },

    optionSub: {
        fontFamily: Regular,
        fontSize: responsiveFontSize(1.5),
        opacity: 0.5,
    },
});