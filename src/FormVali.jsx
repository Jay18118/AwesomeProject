import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Button,
    Dimensions,
    TouchableOpacity
} from 'react-native'
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
export const wp = percentage => (SCREEN_WIDTH * percentage) / 100;
export const hp = percentage => (SCREEN_HEIGHT * percentage) / 100;
import { React, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dropdown } from 'react-native-element-dropdown';



const FormVali = () => {

    const citylist = [
        { label: 'Padra', value: 'Padra' },
        { label: 'Kalol', value: 'Kalol' },
        { label: 'Anand', value: 'Anand' },
        { label: 'Vadodara', value: 'Vadodara' },
    ];
    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        city: "",
    });
    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setInputs({
            ...inputs,
            [field]: value
        })
        setErrors({
            ...errors,
            [field]: ""
        });

    }


    const handleSubmit = () => {
        let newErrors = {}

        if (!inputs.name.trim()) {
            newErrors.name = "Name is required";
        }
        if (!inputs.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!inputs.email.includes("@") || (!inputs.email.includes("."))) {
            newErrors.email = "Enter a valid email";
        }
        if (!inputs.password.trim()) {
            newErrors.password = "Password is required";
        } else if (inputs.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters"
        }
        if (!inputs.phone.trim()) {
            newErrors.phone = "Phone is Required";
        } else if (inputs.phone.length < 10) {
            newErrors.phone = "Enter a valid phone number"
        }
        if (!inputs.city) {
            newErrors.city = "Select a city";
        }


        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            console.log("Form Submitted", inputs)
        }
    }
    return (
        <SafeAreaView style={{
            flex: 1,
            marginVertical: hp(1),
            marginHorizontal: hp(1)
        }}>
            <View style={styles.mainContainer}>
                <View>
                    <TextInput
                        placeholder="Enter your full name"
                        value={inputs.name}
                        onChangeText={(text) => handleChange("name", text)}
                        style={styles.textInput}
                    />

                    {errors.name ? <Text style={{ color: "red" }}>{errors.name}</Text> : null}

                    <TextInput
                        placeholder="Enter Email"
                        value={inputs.email}
                        onChangeText={(text) => handleChange("email", text)}
                        style={styles.textInput}
                    />
                    {errors.email ? <Text style={{ color: "red" }}>{errors.email}</Text> : null}

                    <TextInput
                        placeholder="Enter Password"
                        value={inputs.password}
                        onChangeText={(text) => handleChange("password", text)}
                        secureTextEntry
                        style={styles.textInput}
                    />
                    {errors.password ? <Text style={{ color: "red" }}>{errors.password}</Text> : null}
                    <TextInput
                        placeholder="Enter Phone"
                        value={inputs.phone}
                        onChangeText={(text) => handleChange("phone", text)}
                        keyboardType='numeric'
                        style={styles.textInput}
                        maxLength={11}
                    />
                    {errors.phone ? <Text style={{ color: "red" }}>{errors.phone}</Text> : null}

                    <Dropdown
                        style={styles.dropdown}
                        data={citylist}
                        labelField="label"
                        valueField="value"
                        placeholder="Select City"
                        value={inputs.city}
                        onChange={item => {
                            handleChange("city", item.value);
                        }}
                    />
                </View>

                <View>
                    {/* <Button title='Submit' onPress={handleSubmit} style={styles.button}/> */}
                    <TouchableOpacity
                        style={styles.Button}
                        onPress={handleSubmit}

                    ><Text>
                            Click here to Submit
                        </Text>
                    </TouchableOpacity>

                </View>
            </View>

        </SafeAreaView>
    )
}

export default FormVali

const styles = StyleSheet.create({
    mainContainer: {
        // margin:wp(3),
        flex: 1,
        justifyContent: 'space-between',
    },
    textInput: {
        borderWidth: 1,
        marginTop: hp(2),
        borderRadius: wp(2)
    },
    Button: {
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: hp(7),
        borderRadius: wp(6),
    },
    dropdown: {
        borderWidth: 1,
        marginTop: hp(2),
        borderRadius: wp(2),
        height:hp(5)
    }
})