import { StyleSheet, Text, View, ScrollView, Image } from 'react-native'
import React from 'react'
export default function ContactList() {

    const contacts = [
        {
            uid: 1,
            name: 'Jay Gandhi',
            imageUrl: 'https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg?cs=srgb&dl=pexels-flickr-145939.jpg&fm=jpg'
        },
        {
            uid: 2,
            name: 'Jeet',
            imageUrl: 'https://iso.500px.com/wp-content/uploads/2020/09/Playful-Leopard-Cub-By-Will-Burrard-Lucas-1500x1000.jpeg'
        }
    ];
    return (
        <View>
            <Text style={styles.headingText}>ContactList</Text>
            <ScrollView
                style={styles.container}
                scrollEnabled={false}
            >
                {contacts.map(({ uid, name, imageUrl }) => (
                    <View key={uid} style={styles.userCard}>
                        <Image
                            source={{
                                uri: imageUrl
                            }}
                            style={styles.userImage}
                        />
                        <Text style={styles.userName}>{name}</Text>


                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontFamily: 'Nunito-Bold'
    },
    container: {},
    userCard: {},
    userImage: {
        height: 60,
        width: 60,
        borderRadius: 60 / 2
    }
})