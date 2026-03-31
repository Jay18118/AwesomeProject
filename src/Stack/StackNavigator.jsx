import { View, Text } from 'react-native'
import React from 'react'
import Registration from './Screens/Registration'
import ScreenA from './Screens/ScreenA';
import ScreenB from './Screens/ScreenB';
import ScreenC from './Screens/ScreenC';
import ScreenD from './Screens/ScreenD';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'

const Stack = createNativeStackNavigator()
const StackNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name='Registration'
                    component={Registration}
                    options={{title:'This is Registration Screen'}}
                />
                <Stack.Screen
                    name='ScreenA'
                    component={ScreenA}
                    options={{ title: "Screen A" }} />
                    <Stack.Screen
                    name='ScreenB'
                    component={ScreenB}
                    options={{ title: "Screen B" , headerShown:false}} />
                    <Stack.Screen
                    name ='ScreenC'
                    component={ScreenC}
                    options={{title:" It's Screen C"}}
                    />
                    <Stack.Screen
                        name="ScreenD"
                        component={ScreenD}
                        options={{title:"It's Screen D"}}
                    />
            </Stack.Navigator>
         </NavigationContainer>
    )
}

export default StackNavigator