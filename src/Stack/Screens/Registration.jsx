import { View, Text, Button } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import ScreenA from './ScreenA';

const Registration = () => {
    const navigation = useNavigation();
    return (
        <View>
            <Button
                title='Click here to go on Form Page'
                onPress={() => {
                    navigation.navigate('ScreenA')
                }}
            />
        </View>
    )
}

export default Registration