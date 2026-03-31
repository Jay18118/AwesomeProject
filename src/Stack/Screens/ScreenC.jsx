import { View, Text,Button} from 'react-native'
import React from 'react'
import {useNavigation} from '@react-navigation/native'


const ScreenC = () => {
    const navigation = useNavigation()
  return (
    <View style={{
        flex:1,
        alignItems:"center"
    }}>
      <Button title='Click here to save Data' 
      onPress={() => {
        navigation.navigate('ScreenA')
      }}  />
    </View>
  )
}

export default ScreenC