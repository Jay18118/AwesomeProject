import { View, Text, Button } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'

const ScreenB = () => {
  const route = useRoute()
  const navigation = useNavigation()

  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Button title='Click here to Save Data' onPress={() => {
        // navigation.navigate('ScreenA')
        navigation.popToTop();      // go to Registration
        navigation.navigate('ScreenA'); // then go to ScreenA
      }} />
      <Text>
        {route.params.name}
      </Text>
      <Button title='Go Back' onPress={() => navigation.goBack()} />
    </View>
  )
}

export default ScreenB