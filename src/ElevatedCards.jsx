import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ElevatedCards() {
    return (

        <View>
            <Text style={styles.headingText}>Elevated Cards</Text>
            <ScrollView horizontal={true} style={styles.container}>
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>Tap</Text>
                </View>
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>here</Text>
                </View>
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>to</Text>
                </View>
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>scroll</Text>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        color: "white",
        fontSize: 30,
        fontWeight: 'bold',
        paddingHorizontal: 10
    },
    container: {
        margin: 8
    },
    card: {
        height: 100,
        width: 100,
        backgroundColor: 'white',
        borderRadius: 8,
        margin: 4

    },
    cardElevated: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: 'red'
    }
})