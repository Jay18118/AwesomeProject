import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'

import data from "./data.json"
export default function ReportList() {
    return (
        <View>

            <FlatList
                data={data}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.itemContainer, { borderColor: item.title === "Reviewed" ? "red" : "#8aa0b8" }]}>

                    <View style={styles.itemContent1}/>

                        <View
                            style={{

                                width: 6,
                                backgroundColor: item.title === "Reviewed" ? "red" : "green",
                                borderRadius: 3,
                                marginRight: 8
                            }}
                        />

                        <View style={[styles.dataContainer]}>
                            <Text style={styles.bold}>{item.title} : {item.date}</Text>
                            <Text
                                style={[
                                    styles.buttonText,
                                    {
                                        backgroundColor: item.title === "Reviewed" ? "#ff00000d" : "#045a33",
                                        borderColor: item.title === "Reviewed" ? "red" : "##045a33",
                                        color: item.title === "Reviewed" ? "#ff0000" : "#ffffff"
                                    }
                                ]}
                            >
                                {item.button}
                            </Text>
                        </View>
                        <View style={styles.instrumentContainer}>
                            <Text style={styles.bold}>{item.instrument}</Text>
                            <View style={[styles.data,styles.data1,{ flexDirection: "row"} ]}>
                                <Text>Instrument Id:{item.instrumentId}</Text>                                
                            </View>
                        </View>
                        {item.title === "Reviewed" ? (  

                            <View style={styles.data}>
                                <Text style={styles.data}>Issues {item.issues}</Text>

                            </View>

                        ) : (

                            <View style={[styles.statusContainer, styles.dataContainer2]}>
                                <Text style={styles.data}>Status: </Text>
                                <Text >{item.status}</Text>
                            </View>

                        )}
                       
                    </View>

                )}
            />



        </View>
    )
}

const styles = StyleSheet.create({
    itemContainer: {
        height: 150,
        borderWidth: 1,
        borderRadius: 15,
        margin: 10,
        padding: 10,
        flex:1,
        
    },
    itemContent1: {
        flexDirection: "row",
        width: 6,
        height: 10,
        backgroundColor: "green",
    },
    dataContainer: {
        flexDirection: "row",
        paddingBottom: 5,
        justifyContent: "space-between",
    },
    instrumentContainer: {
        paddingBottom: 5,
        // opacity: 0.6,
    },
    statusContainer: {
        flexDirection: "row",
    },
    buttonContainer: {

    },
    data: {
        opacity: 0.6,
        fontFamily: "Nunito-Regular",
    },
    dataContainer2: {
        flexDirection: "row",
    },
    bold: {
        fontSize: 16,
        opacity:1,
        fontFamily: "Nunito-Bold",
    },
    buttonText: {
        fontFamily: "Nunito-Regular",
        // fontWeight: "bold",
        width: 100,
        textAlign: "center",
        paddingVertical: 2,
        borderRadius: 12,
        borderWidth: 1,
        paddingHorizontal: 8,
        backgroundColor: "#19c879",
    },
    data1: {
        flexDirection: "row",
        justifyContent: "space-between",
    }


})