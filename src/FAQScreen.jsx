import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    StyleSheet
} from 'react-native';


import { responsiveFontSize } from 'react-native-responsive-dimensions'



import Icon from 'react-native-vector-icons/MaterialIcons';
import Search from 'react-native-vector-icons/Feather';

const faqData = {
  "title": "Appointment Related FAQs",
  "sections": [
    {
      "sectionTitle": "Verification Process",
      "questions": [
        {
          "question": "How do I start a verification?",
          "answer": "To start verification, go to the verification section, upload required documents, and submit your request.Verification usually takes 24 to 48 hours depending on document accuracy and system load"
        },
        {
          "question": "How long does verification take?",
          "answer": "Verification usually takes 24 to 48 hours depending on document accuracy and system load."
        },
        {
          "question": "Why is my verification not processing?",
          "answer": "This may happen due to incomplete details, incorrect documents, or temporary server issues."
        }
      ]
    },
    {
      "sectionTitle": "Verification Errors",
      "questions": [
        {
          "question": "Why did my verification fail?",
          "answer": "Verification may fail due to invalid documents, mismatched information, or poor image quality."
        },
        {
          "question": "Will credits be deducted if verification fails?",
          "answer": "No, credits are usually not deducted if verification fails due to system or validation errors."
        },
        {
          "question": "What should I do if verification keeps failing?",
          "answer": "Ensure your documents are clear and valid. If the issue persists, contact support for assistance."
        }
      ]
    },
    {
      "sectionTitle": "Verification Results",
      "questions": [
        {
          "question": "Where can I see my verification results?",
          "answer": "You can view your verification results in the dashboard under the 'Verification Status' section."
        },
        {
          "question": "Can I download verification data?",
          "answer": "Yes, you can download your verification report from the results section after completion."
        }
      ]
    }
  ]
}
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const wp = percentage => (SCREEN_WIDTH * percentage) / 100;
export const hp = percentage => (SCREEN_HEIGHT * percentage) / 100;

const FAQScreen = () => {

    const [openIndex, setOpenIndex] = useState(null);
    const [searchText, setSearchText] = useState('');

    const toggleDropdown = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    let count = 0;

    return (
        <ScrollView style={styles.container}>

            {/* Title */}
            <Text style={styles.title}>{faqData.title}</Text>

            {/* Search Bar */}
            <View style={styles.search}>
                <Search
                    name="search"
                    size={18}
                    style={{ marginLeft: wp(2.5), opacity: 0.4 }}
                />
                <TextInput
                    style={{ flex: 1, fontFamily: 'Nunito-Regular' }}
                    placeholder="Search by..."
                    value={searchText}
                    onChangeText={(text) => setSearchText(text)}
                />
            </View>

            {/* Sections */}
            {faqData.sections.map((section, sIndex) => {

                const filteredQuestions = section.questions.filter((item) =>
                    item.question.toLowerCase().includes(searchText.toLowerCase())
                );

                // Hide section if no results
                if (filteredQuestions.length === 0) return null;

                return (
                    <View key={sIndex} style={styles.section}>

                        <Text style={styles.sectionTitle}>
                            {section.sectionTitle}
                        </Text>

                        {filteredQuestions.map((item, qIndex) => {
                            const currentIndex = count++;

                            return (
                                <View key={qIndex} style={styles.card}>

                                    {/* Question */}
                                    <TouchableOpacity
                                        onPress={() => toggleDropdown(currentIndex)}
                                        style={styles.questionRow}
                                    >
                                        <Text style={styles.question}>
                                            {item.question}
                                        </Text>

                                        <Icon
                                            name="keyboard-arrow-down"
                                            size={22}
                                            color="#a5a4a4"
                                        />
                                    </TouchableOpacity>

                                    {/* Answer */}
                                    {openIndex === currentIndex && (
                                        <Text style={styles.answer}>
                                            {item.answer}
                                        </Text>
                                    )}

                                </View>
                            );
                        })}

                    </View>
                );
            })}

        </ScrollView>
    );
};

export default FAQScreen;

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

