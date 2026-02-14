import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function PersonalSecurityCodeScreen({ navigation }: any) {
    const [code, setCode] = useState('');
    const [isSecure, setIsSecure] = useState(true);

    const handleContinue = () => {
        console.log('Personal Security Code Entered:', code);
        try {
            navigation.navigate('ContactVerificationMethod');
            console.log('Navigation attempted');
        } catch (error: any) {
            console.error('Navigation error:', error);
            Alert.alert('Navigation Error', 'Could not navigate to ContactVerificationMethod: ' + error.message);
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleClose = () => {
        navigation.popToTop(); // Or wherever the close button should take the user
    };

    const isValid = code.length >= 6 && code.length <= 9; // Based on description "6-9 digit"

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <TouchableOpacity style={styles.headerButton} onPress={handleBack}>
                            <Ionicons name="arrow-back" size={24} color="#002663" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.headerButton} onPress={handleClose}>
                            <Ionicons name="close" size={24} color="#002663" />
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>Enter Personal Security Code</Text>

                        <Text style={styles.subtitle}>Personal Security Code</Text>
                        <Text style={styles.description}>
                            This is the 6-9 digit memorable code you created for identity verification.
                        </Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Personal Security Code</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    value={code}
                                    onChangeText={(text) => setCode(text.replace(/[^0-9]/g, ''))}
                                    secureTextEntry={isSecure}
                                    keyboardType="number-pad"
                                    maxLength={9}
                                    autoFocus={true}
                                />
                                <TouchableOpacity onPress={() => setIsSecure(!isSecure)} style={styles.eyeIcon}>
                                    <Ionicons name={isSecure ? "eye-off-outline" : "eye-outline"} size={24} color="#666" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Footer Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.continueButton, isValid ? styles.continueButtonActive : styles.continueButtonDisabled]}
                            onPress={handleContinue}
                            disabled={!isValid}
                        >
                            <Text style={[styles.continueButtonText, isValid ? styles.continueButtonTextActive : styles.continueButtonTextDisabled]}>Continue</Text>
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 10,
    },
    headerButton: {
        padding: 5,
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
    subtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 30,
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 5,
        fontWeight: '500',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingVertical: 5,
    },
    input: {
        flex: 1,
        fontSize: 18,
        color: '#000',
        paddingVertical: 5,
    },
    eyeIcon: {
        padding: 5,
    },
    buttonContainer: {
        marginBottom: 20,
    },
    continueButton: {
        paddingVertical: 15,
        borderRadius: 4,
        alignItems: 'center',
        marginTop: 20,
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
