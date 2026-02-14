import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function CardVerificationMethodScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope, cardNumber } = route.params || {};
    const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

    const handlePersonalSecurityCode = () => {
        setSelectedMethod('personal_code');
    };

    const handleCSC = () => {
        setSelectedMethod('csc');
    };

    const handleContinue = () => {
        if (selectedMethod === 'personal_code') {
            navigation.navigate('PersonalSecurityCode');
        } else if (selectedMethod === 'csc') {
            navigation.navigate('CardSecurityCode', { cardNumber });
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    {/* Close Button */}
                    <TouchableOpacity style={styles.closeButton} onPress={handleBack}>
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Choose a Method to Verify Your Identity</Text>
                            <Text style={styles.description}>
                                For security purposes, we need to verify your identify before proceeding.
                            </Text>
                        </View>

                        {/* Option 1: Personal Security Code */}
                        <TouchableOpacity
                            style={[styles.optionContainer, selectedMethod === 'personal_code' && styles.optionSelected]}
                            onPress={handlePersonalSecurityCode}
                        >
                            <View style={styles.optionContent}>
                                <Text style={styles.optionTitle}>Enter Personal Security Code</Text>
                                <Text style={styles.optionSubtitle}>Personal Security Code</Text>
                            </View>
                            {selectedMethod === 'personal_code' && (
                                <Ionicons name="checkmark-circle" size={24} color="#006fcf" />
                            )}
                        </TouchableOpacity>

                        {/* Option 2: 3-digit CSC */}
                        <TouchableOpacity
                            style={[styles.optionContainer, selectedMethod === 'csc' && styles.optionSelected]}
                            onPress={handleCSC}
                        >
                            <View style={styles.optionContent}>
                                <Text style={styles.optionTitle}>3-digit CSC</Text>
                                <Text style={styles.cscNumber}>****61002</Text>
                                <Text style={styles.optionDescription}>
                                    You'll be asked to verify the 3-digit security code on the back of your Card.
                                </Text>
                            </View>
                            {selectedMethod === 'csc' && (
                                <Ionicons name="checkmark-circle" size={24} color="#006fcf" />
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Continue Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.continueButton, selectedMethod ? styles.continueButtonActive : styles.continueButtonDisabled]}
                            onPress={handleContinue}
                            disabled={!selectedMethod}
                        >
                            <Text style={[styles.continueButtonText, selectedMethod ? styles.continueButtonTextActive : styles.continueButtonTextDisabled]}>Continue</Text>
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
        backgroundColor: '#f5f5f5',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 150,
    },
    closeButton: {
        alignSelf: 'flex-end',
        marginBottom: 20,
        padding: 5,
    },
    closeButtonText: {
        fontSize: 28,
        color: '#002663',
        fontWeight: '300',
    },
    contentContainer: {
        flex: 1,
    },
    headerContainer: {
        marginBottom: 30,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 12,
    },
    description: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
    },
    optionContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    optionSelected: {
        borderColor: '#006fcf',
        backgroundColor: '#f0f8ff',
    },
    optionContent: {
        flex: 1,
        paddingVertical: 8,
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 8,
    },
    optionSubtitle: {
        fontSize: 13,
        color: '#999',
        marginBottom: 12,
    },
    cscNumber: {
        fontSize: 14,
        color: '#002663',
        fontWeight: '500',
        marginBottom: 12,
    },
    optionDescription: {
        fontSize: 13,
        color: '#666',
        lineHeight: 18,
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: '#f5f5f5',
        paddingVertical: 10,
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
        fontSize: 18,
        fontWeight: '600',
    },
    continueButtonTextDisabled: {
        color: '#999',
    },
    continueButtonTextActive: {
        color: '#fff',
    },
});
