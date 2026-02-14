import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function VerifyIdentityScreen({ navigation, route }: any) {
    const { method, destination } = route.params || { method: 'text', destination: '+1 ***-***-0405' };
    const [otp, setOtp] = useState('');
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Simulate OTP validation
    useEffect(() => {
        if (otp === '123456') {
            setIsConfirmed(true);
        } else {
            setIsConfirmed(false);
        }
    }, [otp]);

    const handleContinue = () => {
        if (isConfirmed) {
            console.log('OTP Verified');
            navigation.navigate('CreateNewPassword');
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleResend = () => {
        Alert.alert('Code Resent', `A new code has been sent to ${destination}`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                            <Ionicons name="arrow-back" size={24} color="#002663" />
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>Verify Identity</Text>

                        <Text style={styles.description}>
                            Enter the one-time passcode we {method === 'email' ? 'emailed' : 'texted'} to {destination}.
                        </Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>One-time passcode</Text>
                            <TextInput
                                style={styles.input}
                                value={otp}
                                onChangeText={setOtp}
                                keyboardType="number-pad"
                                maxLength={6}
                                placeholder="One-time passcode"
                                autoFocus={true}
                            />
                            {isConfirmed && (
                                <Text style={styles.confirmedText}>Code Confirmed</Text>
                            )}
                        </View>

                        <TouchableOpacity onPress={handleResend}>
                            <Text style={styles.resendLink}>Resend one-time passcode</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Continue Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.continueButton, isConfirmed ? styles.continueButtonActive : styles.continueButtonDisabled]}
                            onPress={handleContinue}
                            disabled={!isConfirmed}
                        >
                            <Text style={[styles.continueButtonText, isConfirmed ? styles.continueButtonTextActive : styles.continueButtonTextDisabled]}>Continue</Text>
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
    headerRow: {
        marginBottom: 20,
        alignItems: 'flex-start',
    },
    backButton: {
        padding: 5,
        marginLeft: -5,
    },
    contentContainer: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 20,
    },
    description: {
        fontSize: 16,
        color: '#000',
        marginBottom: 30,
        lineHeight: 22,
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    input: {
        fontSize: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingVertical: 5,
        color: '#000',
        marginBottom: 5,
    },
    confirmedText: {
        color: 'green',
        fontSize: 12,
        marginTop: 5,
    },
    resendLink: {
        color: '#006fcf',
        fontSize: 16,
        fontWeight: '500',
    },
    buttonContainer: {
        marginBottom: 20,
        marginTop: 40,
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
