import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'


export default function DropDown() {
    const [open, setOpen] = useState(false);
    const [selectedCity, setSelectedCity] = useState('Select City');
  const option = ['Vadodara', 'Ahmedabad', 'Surat'];



    return (
        <View style={{
            flex: 1,
        }}>
            <View style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <TouchableOpacity
                    style={styles.dropdown}
                    onPress={() => setOpen(!open)}
                >
                    <Text>{selectedCity}</Text>
                </TouchableOpacity>

                {open && (
                    <View style={styles.dropdownList}>
                        {option.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => {
                                    setSelectedCity(item);
                                    setOpen(false);
                                }}
                            >
                                <Text style={styles.option}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({

    dropdown: {
        borderWidth: 1,
        padding: 12,
        borderRadius: 10,
    },
    dropdownList: {
        borderWidth: 1,
        marginTop: 5,
        borderRadius: 10,
        padding: 10
    },
    option: {
        padding: 10,
        borderWidth: 1
    }
})
