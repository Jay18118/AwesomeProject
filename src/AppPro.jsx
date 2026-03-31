import React from "react";

import{View,Text, StyleSheet,useColorScheme} from 'react-native'

function AppPro(){
    const isDarkMode = useColorScheme() === 'dark'

    const condi = isDarkMode ? styles.isWhiteText : styles.isDarkText
    return(
        <View style={styles.container}>
            <Text style={condi}>Hello,hello,hello</Text>
            <Text style={condi}>Hello,hello,hello</Text>
            <Text style={condi}>Hello,hello,hello</Text>
            
        </View>
        
    )
}

const styles = StyleSheet.create({
     container: {
        flex:1,
        alignItems:'center',
        justifyContent:'center'
     },
     

     isWhiteText:{
        color: '#FFFFFF'
     },

     isDarkText:{
        color: '#000000'
     }
})

export default AppPro;