import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ContactVerificationMethodScreen({ navigation, route }: any) {
    const [selectedContact, setSelectedContact] = useState<string | null>(null);

    const handleSelectText = () => {
        setSelectedContact('text');
    };

    const handleSelectEmail = () => {
        setSelectedContact('email');
    };

    const handleContinue = () => {
        if (selectedContact) {
            console.log('Contact Method Selected:', selectedContact);
            const destination = selectedContact === 'text' ? '+1 ***-***-0405' : 'b******@gmail.com';
            navigation.navigate('VerifyIdentity', { method: selectedContact, destination });
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleClose = () => {
        navigation.popToTop();
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    {/* Close Button */}
                    <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>Choose a Method to Verify Your Identity</Text>
                        <Text style={styles.description}>
                            For security purposes, we need to verify your identify before proceeding.
                        </Text>

                        {/* Option 1: Text Message */}
                        <TouchableOpacity
                            style={[styles.optionContainer, selectedContact === 'text' && styles.optionSelected]}
                            onPress={handleSelectText}
                        >
                            <View style={styles.optionContent}>
                                <Text style={styles.optionTitle}>Text Message</Text>
                                <Text style={styles.optionDetail}>+1 ***-***-0405</Text>
                                <Text style={styles.optionDisclaimer}>Messages and data rates may apply</Text>
                            </View>
                            {selectedContact === 'text' && (
                                <Ionicons name="checkmark-circle" size={24} color="#006fcf" />
                            )}
                        </TouchableOpacity>

                        {/* Option 2: Email */}
                        <TouchableOpacity
                            style={[styles.optionContainer, selectedContact === 'email' && styles.optionSelected]}
                            onPress={handleSelectEmail}
                        >
                            <View style={styles.optionContent}>
                                <Text style={styles.optionTitle}>Email</Text>
                                <Text style={styles.optionDetail}>b******@gmail.com</Text>
                            </View>
                            {selectedContact === 'email' && (
                                <Ionicons name="checkmark-circle" size={24} color="#006fcf" />
                            )}
                        </TouchableOpacity>

                        <Text style={styles.footerText}>
                            To update your contact info, please call the number on the back of your Card.
                        </Text>
                    </View>

                    {/* Continue Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.continueButton, selectedContact ? styles.continueButtonActive : styles.continueButtonDisabled]}
                            onPress={handleContinue}
                            disabled={!selectedContact}
                        >
                            <Text style={[styles.continueButtonText, selectedContact ? styles.continueButtonTextActive : styles.continueButtonTextDisabled]}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 5,
        marginBottom: 20,
    },
    closeButtonText: {
        fontSize: 24,
        color: '#002663',
    },
    contentContainer: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
        lineHeight: 22,
    },
    optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    optionSelected: {
        // Optional styling for selected state container if needed, functionality handled by icon
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 5,
    },
    optionDetail: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
    },
    optionDisclaimer: {
        fontSize: 12,
        color: '#666',
    },
    footerText: {
        fontSize: 12,
        color: '#666',
        marginTop: 30,
        lineHeight: 18,
    },
    buttonContainer: {
        marginBottom: 20,
        marginTop: 20,
    },
    continueButton: {
        paddingVertical: 16,
        borderRadius: 4,
        alignItems: 'center',
    },
    continueButtonDisabled: {
        backgroundColor: '#d3d3d3',
    },
    continueButtonActive: {
        backgroundColor: '#006fcf',
    },
    continueButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
    continueButtonTextDisabled: {
        color: '#999',
    },
    continueButtonTextActive: {
        color: '#fff',
    },
});
