import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ForgotPasswordScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope } = route.params || {};
    const [userIdOrEmail, setUserIdOrEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (message: string) => {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `[${timestamp}] ${message}`;
        console.log(logEntry);
        setLogs(prev => [logEntry, ...prev]);
    };

    const handleContinue = async () => {
        if (!userIdOrEmail.trim()) {
            Alert.alert('Error', 'Please enter your User ID or Email.');
            return;
        }

        setLoading(true);
        addLog(`Initiating password recovery for: ${userIdOrEmail}`);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            addLog(`User validated: ${userIdOrEmail}`);
            setLoading(false);

            // Navigate to Card Verification Method screen
            navigation.navigate('CardVerificationMethod', {
                userId: userIdOrEmail,
                client_id,
                redirect_uri,
                state,
                scope
            });

        } catch (error: any) {
            setLoading(false);
            const errorMessage = error.message || 'Unknown error occurred';
            addLog(`Validation Failed: ${errorMessage}`);
            Alert.alert('Error', errorMessage);
        }
    };

    const handleUseCard = () => {
        // Navigate to card-based verification screen
        navigation.push('CardRecovery', { client_id, redirect_uri, state, scope });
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
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" scrollEventThrottle={16}>
                    {/* Close Button */}
                    <TouchableOpacity style={styles.closeButton} onPress={handleBack}>
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>

                    {/* Content Container */}
                    <View style={styles.contentContainer}>
                        {/* Header */}
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Enter User ID or Email</Text>
                            <Text style={styles.description}>
                                Please enter your User ID or email to begin recovering or resetting your credentials.
                            </Text>
                        </View>

                        {/* Input Field */}
                        <Text style={styles.inputLabel}>User ID or Email</Text>
                        <TextInput
                            style={styles.input}
                            value={userIdOrEmail}
                            onChangeText={setUserIdOrEmail}
                            placeholder=""
                            placeholderTextColor="#999"
                            autoCapitalize="none"
                            keyboardType="email-address"
                            editable={!loading}
                        />

                        {/* Alternative Action */}
                        <TouchableOpacity style={styles.alternativeButton} onPress={handleUseCard} disabled={loading}>
                            <Text style={styles.alternativeButtonText}>Use your Card instead</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Continue Button - Bottom Fixed Position */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.continueButton, loading && styles.continueButtonDisabled]}
                            onPress={handleContinue}
                            disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator color="#002663" />
                            ) : (
                                <Text style={styles.continueButtonText}>Continue</Text>
                            )}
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
        paddingTop: 40,
        paddingBottom: 200,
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
    formContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 0,
        fontWeight: '500',
        paddingLeft: 12,
    },
    input: {
        backgroundColor: 'transparent',
        paddingVertical: 12,
        paddingHorizontal: 0,
        paddingLeft: 12,
        fontSize: 16,
        color: '#333',
        borderWidth: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#d0d0d0',
        marginTop: -2,
        marginBottom: 0,
        marginLeft: 12,
        marginRight: 0,
    },
    alternativeButton: {
        marginTop: 2,
        paddingVertical: 15,
    },
    alternativeButtonText: {
        fontSize: 14,
        color: '#002663',
        fontWeight: '600',
        paddingLeft: 12,
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 100,
        left: 20,
        right: 20,
        backgroundColor: '#f5f5f5',
        paddingVertical: 10,
    },
    continueButton: {
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#002663',
        paddingVertical: 16,
        borderRadius: 4,
        alignItems: 'center',
    },
    continueButtonDisabled: {
        opacity: 0.6,
    },
    continueButtonText: {
        color: '#002663',
        fontSize: 18,
        fontWeight: '600',
    },
    logsContainer: {
        marginTop: 20,
        marginBottom: 20,
        backgroundColor: '#000',
        padding: 10,
        borderRadius: 5,
        height: 150,
        width: '100%',
    },
    logsTitle: {
        color: '#0f0',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    logsScroll: {
        flex: 1,
    },
    logText: {
        color: '#0f0',
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        fontSize: 10,
        marginBottom: 2,
    },
});
