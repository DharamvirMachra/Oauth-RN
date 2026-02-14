import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';

export default function SelectVerificationMethodScreen({ navigation, route }: any) {
    const { email, client_id, redirect_uri, state, scope } = route.params || {};
    const [selectedMethod, setSelectedMethod] = useState<'text' | 'email' | null>('text');
    const [loading, setLoading] = useState(false);

    // Mocked phone number for demo
    const phoneNumber = '+1 ***-***-0405';

    const handleSendPasscode = () => {
        if (!selectedMethod) return;

        setLoading(true);

        // Simulate network delay for "Sending one-time passcode"
        setTimeout(() => {
            setLoading(false);
            navigation.navigate('OTP', {
                email,
                method: selectedMethod,
                contactInfo: selectedMethod === 'text' ? phoneNumber : email,
                client_id,
                redirect_uri,
                state,
                scope
            });
        }, 2000); // 2 seconds delay
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#006fcf" style={styles.spinner} />
                <Text style={styles.loadingText}>Sending one-time passcode</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>Select Verification Method</Text>
                <Text style={styles.subtitle}>
                    We'll send a one-time passcode to confirm your identity. Please select how you would like to receive this code.
                </Text>

                <TouchableOpacity
                    style={[styles.option, selectedMethod === 'text' && styles.selectedOption]}
                    onPress={() => setSelectedMethod('text')}
                >
                    <View style={styles.optionContent}>
                        <Text style={styles.optionLabel}>Text Message</Text>
                        <Text style={styles.optionValue}>{phoneNumber}</Text>
                        <Text style={styles.optionNote}>Messages and data rates may apply</Text>
                    </View>
                    {selectedMethod === 'text' && <Text style={styles.checkMark}>✓</Text>}
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.option, selectedMethod === 'email' && styles.selectedOption]}
                    onPress={() => setSelectedMethod('email')}
                >
                    <View style={styles.optionContent}>
                        <Text style={styles.optionLabel}>Email</Text>
                        <Text style={styles.optionValue}>{email}</Text>
                    </View>
                    {selectedMethod === 'email' && <Text style={styles.checkMark}>✓</Text>}
                </TouchableOpacity>

                <Text style={styles.footerNote}>
                    To update your contact info, please call the number on the back of your Card.
                </Text>

            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.button} onPress={handleSendPasscode}>
                    <Text style={styles.buttonText}>Send Passcode</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#f4f6f8', // Match image background usually or white
        justifyContent: 'center',
        alignItems: 'center',
    },
    spinner: {
        marginBottom: 20,
    },
    loadingText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    backButton: {
        padding: 10,
    },
    backButtonText: {
        fontSize: 24,
        color: '#002663',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    title: {
        fontSize: 22,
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
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    selectedOption: {
        // Optional styling for selected state container
    },
    optionContent: {
        flex: 1,
    },
    optionLabel: {
        fontSize: 16,
        color: '#333',
        marginBottom: 5,
    },
    optionValue: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
        marginBottom: 5,
    },
    optionNote: {
        fontSize: 12,
        color: '#999',
    },
    checkMark: {
        color: '#006fcf',
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    footerNote: {
        marginTop: 30,
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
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
