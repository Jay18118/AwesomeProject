import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

export default function Practice() {
    return (
        <View>
            <Text style={styles.practiceText}>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen
            </Text>
            <Text style={styles.secondaryText}>
                book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </Text>
            <View style={styles.cardContainer}>
                <Image source={require('./assets/Images/image.jpg')} style={styles.cardImage} />
                <Image source={require('./assets/Images/image.jpg')} style={styles.cardImage} />
                <Image source={require('./assets/Images/image.jpg')} style={styles.cardImage} />
            </View>
            <View style={styles.cardContainer}>
                <Image source={require('./assets/Images/image.jpg')} style={styles.card} />
                <Image source={require('./assets/Images/image.jpg')} style={styles.card}/>
                <Image source={require('./assets/Images/image.jpg')} style={styles.card}/>

            </View>

        </View>



    )
}

const styles = StyleSheet.create({
    practiceText: {
        fontSize: responsiveFontSize(4),
        marginBottom: 20,
    },
    cardContainer: {
        flexDirection: 'row',
    },
    secondaryText: {
        fontSize: responsiveFontSize(2.5),
    },
    cardImage: {
        marginTop: 20,
        width: scale(140),
        height: verticalScale(140),
    },
    card: {
        marginTop: 20,
        width: 170,
        height: 180,
    }

})