import { View, Text, Button, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation , useRoute } from '@react-navigation/native'

const ScreenA = () => {
  const route = useRoute()

  const navigation = useNavigation()
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Text>This is Registration page</Text>
      <View style={{
        margin: 40
      }}>
        <Button style={{
          marginBottom: 10
        }} title='Form A' onPress={() => {
          navigation.navigate('ScreenB', {
            name: 'jaygandhi'
          })
        }
        } />
      </View>
      <Button title='Form B' onPress={() => {
        navigation.navigate('ScreenC')
      }} />

      <View style={{
        margin: 20
      }}>
        <TouchableOpacity style={{
          borderWidth: 2
        }}
          onPress={() => navigation.goBack()}

        >
          <Text>Click here to go back</Text>
        </TouchableOpacity>
      </View>



    </View>
  )
}

export default ScreenA