import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons'


const CustomTabBar = ({ state, descriptors, navigation }) => {
    return (
        <View>
            {state.routes.map((tab, index) => (

                <TouchableOpacity
                    key={index}
                    onPress={() => navigation.navigate(tab.name)}
                    style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
                >
                    <Icon name="home" size={16} color={"blue"} />
                    <Text>{tab.name}</Text>
                </TouchableOpacity>
            )
            )}
        </View>
    )
}

export default CustomTabBar