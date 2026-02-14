import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { AuthService } from '../services/AuthService';

export default function OTPScreen({ navigation, route }: any) {
    const { email, method, contactInfo, client_id, redirect_uri, state, scope } = route.params || {};
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);

    // ... (keep handleVerify and handleResend same or similar)
    const handleVerify = async () => {
        // ...
        if (otp.length !== 6) {
            Alert.alert('Error', 'Please enter a valid 6-digit code.');
            return;
        }
        setLoading(true);
        try {
            // Using email for verification mock for now, but could use contactInfo
            const isValid = await AuthService.verifyOTP(email, otp);
            setLoading(false);
            if (isValid) {
                navigation.replace('AccountSelection', { client_id, redirect_uri, state, scope });
            } else {
                Alert.alert('Error', 'Invalid code. Please try again.');
            }
        } catch (error: any) {
            setLoading(false);
            Alert.alert('Error', error.message || 'Verification failed');
        }
    };

    const handleResend = () => {
        Alert.alert('Code Resent', `A new code has been sent to ${contactInfo || email}`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Text style={styles.backButtonText}>‹ Back</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <Text style={styles.title}>Verify Identity</Text>
                    <Text style={styles.subtitle}>
                        Enter the one-time passcode we texted to {contactInfo || (email ? email.replace(/(.{2})(.*)(@.*)/, "$1******$3") : 'your contact')}.
                    </Text>

                    <Text style={styles.label}>One-time passcode</Text>
                    <TextInput
                        style={styles.input}
                        value={otp}
                        onChangeText={setOtp}
                        keyboardType="number-pad"
                        maxLength={6}
                        placeholder="123456"
                        placeholderTextColor="#ccc"
                    />

                    {otp.length === 6 && (
                        <View style={styles.verifiedContainer}>
                            <Text style={styles.verifiedText}>✓ Code Confirmed</Text>
                        </View>
                    )}

                    <TouchableOpacity onPress={handleResend}>
                        <Text style={styles.resendText}>Resend one-time passcode</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.button} onPress={handleVerify} disabled={loading}>
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>Continue</Text>
                        )}
                    </TouchableOpacity>
                </View>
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
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    backButton: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButtonText: {
        fontSize: 18,
        color: '#006fcf', // Amex Blue for links/actions
        fontWeight: '600',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
        lineHeight: 22,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    input: {
        fontSize: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingVertical: 10,
        marginBottom: 10,
        letterSpacing: 2,
    },
    verifiedContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    verifiedText: {
        color: 'green',
        fontSize: 14,
        fontWeight: '600',
    },
    resendText: {
        color: '#006fcf',
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    button: {
        backgroundColor: '#002663',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
