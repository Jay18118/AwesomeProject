import { View, Text } from 'react-native'
import React from 'react'

import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native';
import Home from './screens/Home';
import Profile from './screens/Profile';
import Setting from './screens/Setting';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons'

import Help from './screens/Help';
import { Color } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';
const Drawer = createDrawerNavigator();
const DrawerNavigator = () => {
    return (
        <NavigationContainer>
            <Drawer.Navigator
                screenOptions={{
                    drawerActiveBackgroundColor: '#f2f2f2',
                    // drawerActiveTintColor: 'black',      
                    drawerInactiveTintColor: 'white',  
                    drawerStyle:{
                        backgroundColor:'orange'
                    } 
                }}
            >
                <Drawer.Screen
                    name='Home'
                    component={Home}
                    options={{
                        drawerIcon: ({ color, size }) => (
                            <AntDesign name="home" size={size} color={color} />
                        )
                    }}
                />
                <Drawer.Screen
                    name='Profile'
                    component={Profile}
                    options={{
                        drawerIcon: ({ size, color }) => (
                            <FontAwesome name="user" size={size} color={color} />
                        )
                    }}
                />
                <Drawer.Screen
                    name='Setting'
                    component={Setting}
                    options={{
                        drawerIcon: ({ size, color }) => (
                            <Ionicons name="settings" size={size} color={color} />
                        )
                    }}
                />
                <Drawer.Screen
                    name='Help'
                    component={Help}
                    options={{
                        drawerIcon: ({ size, color }) => (
                            <AntDesign name="question-circle" size={size} color={color} />
                        )
                    }}
                />
            </Drawer.Navigator>
        </NavigationContainer>
    )
}

export default DrawerNavigator