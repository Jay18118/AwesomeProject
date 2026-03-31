import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from './tabs/Home'
import Search from './tabs/Search'
import AddPost from './tabs/AddPost'
import Profile from './tabs/Profile'
import Favourites from './tabs/Favourites'
import Icon from 'react-native-vector-icons/Ionicons'
import CustomTabBar from './CustomTabBar'
const Bottom = createBottomTabNavigator()
const BottomTabNavigator = () => {
    return (
        <Bottom.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarIcon: ({ color, size, focused }) => {

                    let iconName

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline'
                    }
                    else if (route.name === 'Search') {
                        iconName = focused ? 'search' : 'search-outline'
                    }
                    else if (route.name === 'AddPost') {
                        iconName = focused ? 'heart' : 'heart-outline'
                    }
                    else if (route.name === 'Favourites') {
                        iconName = focused ? 'heart' : 'heart-outline'
                    }
                    else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline'
                    }

                    return <Icon name={iconName} size={size} color={color} />

                },
                tabBarActiveTintColor: 'blue',
                tabBarInactiveTintColor: 'gray',
            })}
            //  tabBar={(props) => <CustomTabBar {...props}/>}
        >
            <Bottom.Screen
                name='Home'
                component={Home}
            />
            <Bottom.Screen
                name='Search'
                component={Search}
            />
            <Bottom.Screen
                name='AddPost'
                component={AddPost}
            />
            <Bottom.Screen
                name='Favourites'
                component={Favourites}
            />
            <Bottom.Screen
                name='Profile'
                component={Profile}
            />
        </Bottom.Navigator >
    )
}

export default BottomTabNavigator
const styles = StyleSheet.create({


})