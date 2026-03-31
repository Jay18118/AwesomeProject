import { StyleSheet, Dimensions } from "react-native";
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
export const wp = percentage => (SCREEN_WIDTH * percentage) / 100;
export const hp = percentage => (SCREEN_HEIGHT * percentage) / 100;
import { responsiveFontSize } from 'react-native-responsive-dimensions'

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: wp(3),
        backgroundColor: '#fff',

    },

    title: {
        fontSize: responsiveFontSize(3),
        marginBottom: wp(5),
        fontFamily: 'Nunito-Bold'
    },

    search: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: wp(0.8),
        marginBottom: wp(5),
        fontFamily: 'Nunito-Regular',
        flexDirection: 'row',
        alignItems: 'center'
    },

    section: {
        marginBottom: wp(2),
        
    },

    sectionTitle: {
        marginBottom: wp(3),
        fontFamily: 'Nunito-SemiBold',
        fontSize:responsiveFontSize(2.2)

    },

    card: {
        borderWidth:1,
        borderRadius: wp(3),
        padding: wp(3),
        marginBottom: wp(2),
        borderColor: '#ddd',
    },

    questionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontFamily: 'Nunito-Regular'
    },

    question: {
        flex: 1,
        fontFamily: 'Nunito-Regular',
        fontSize:responsiveFontSize(1.9),
    },

    answer: {
        marginTop: hp(1),
        color: '#555',
        fontFamily: 'Nunito-Regular'

    },
    row: {
        flexDirection: 'row'
    }
});

export default styles;