import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function CardSecurityCodeScreen({ navigation, route }: any) {
    const [csc, setCsc] = useState('');
    const [verificationStatus, setVerificationStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const { cardNumber } = route.params || {};

    // Simulated verification effect
    useEffect(() => {
        if (csc.length === 3) {
            // Simulate validation logic
            if (csc === '777') {
                setVerificationStatus('error');
            } else {
                setVerificationStatus('success');
            }
        } else {
            setVerificationStatus('idle');
        }
    }, [csc]);

    const handleContinue = () => {
        console.log('handleContinue called', verificationStatus);
        if (verificationStatus === 'success') {
            console.log('CSC Verified:', csc);
            // Navigate to next step
            try {
                navigation.navigate('ContactVerificationMethod');
                console.log('Navigation attempted');
            } catch (error: any) {
                console.error('Navigation error:', error);
                Alert.alert('Navigation Error', 'Could not navigate to ContactVerificationMethod: ' + error.message);
            }
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const isContinueEnabled = verificationStatus === 'success';

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    {/* Header with Close Button */}
                    <View style={styles.headerRow}>
                        <TouchableOpacity style={styles.closeButton} onPress={handleBack}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>


                    {/* Main Content */}
                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>Enter Card Security Code</Text>

                        <View style={styles.cardInfoRow}>
                            <Ionicons name="card-outline" size={24} color="#666" style={styles.cardIcon} />
                            <View>
                                <Text style={styles.cardInfoText}>American Express® Platinum Card</Text>
                                <Text style={styles.cardInfoText}>•••• {cardNumber ? cardNumber.slice(-5) : '43340'}</Text>
                            </View>
                        </View>

                        <Text style={styles.description}>
                            This is the 3-digit code on the back of the Card.
                        </Text>

                        {/* Visible Input Field */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Card Security Code</Text>
                            <TextInput
                                style={styles.input}
                                value={csc}
                                onChangeText={(text) => setCsc(text.replace(/[^0-9]/g, ''))}
                                keyboardType="number-pad"
                                maxLength={3}
                                placeholder=""
                                autoFocus={true}
                                accessibilityLabel="Card Security Code Input"
                            />
                            {/* Verification Message */}
                            {verificationStatus === 'success' && (
                                <View style={styles.verificationRow}>
                                    <Ionicons name="checkmark-circle" size={16} color="green" />
                                    <Text style={styles.successText}>Card Security Code verified</Text>
                                </View>
                            )}
                            {verificationStatus === 'error' && (
                                <View style={styles.verificationRow}>
                                    <Ionicons name="alert-circle-outline" size={16} color="#d9534f" />
                                    <Text style={styles.errorText}>Unable to verify Card Security Code</Text>
                                </View>
                            )}
                        </View>

                        {/* Visual Rep of Card Back */}
                        <View style={styles.cardVisualContainer}>
                            <View style={styles.cardBack}>
                                <View style={styles.magneticStrip} />
                                <View style={styles.signatureStripRow}>
                                    <View style={styles.signatureStripWhite}>
                                        <View style={styles.signatureLines} />
                                        <View style={styles.signatureLines} />
                                        <View style={styles.signatureLines} />
                                    </View>
                                    <View style={styles.cscBox}>
                                        <Text style={styles.cscPlaceholder}>{csc || '000'}</Text>
                                    </View>
                                </View>
                                <Text style={styles.hiddenCardNumber}>•••• •••••• •••••</Text>
                                <Ionicons name="finger-print" size={24} color="#555" style={styles.hologram} />
                            </View>
                            <Text style={styles.visualLabel}>Back of the Card</Text>
                        </View>

                    </View>

                    {/* Continue Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.continueButton, isContinueEnabled ? styles.continueButtonActive : styles.continueButtonDisabled]}
                            onPress={handleContinue}
                            disabled={!isContinueEnabled}
                        >
                            <Text style={[styles.continueButtonText, isContinueEnabled ? styles.continueButtonTextActive : styles.continueButtonTextDisabled]}>Continue</Text>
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
        alignItems: 'flex-end',
        marginBottom: 20,
    },
    closeButton: {
        padding: 10,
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
        marginBottom: 20,
    },
    cardInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    cardIcon: {
        marginRight: 10,
    },
    cardInfoText: {
        fontSize: 14,
        color: '#666',
    },
    description: {
        fontSize: 16,
        color: '#000',
        marginBottom: 20,
        fontWeight: '500',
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
        marginBottom: 5,
        color: '#000',
        letterSpacing: 2,
    },
    verificationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    successText: {
        color: 'green',
        fontSize: 12,
        marginLeft: 5,
    },
    errorText: {
        color: '#d9534f',
        fontSize: 12,
        marginLeft: 5,
    },
    cardVisualContainer: {
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 40,
    },
    cardBack: {
        width: 280,
        height: 170,
        backgroundColor: '#333',
        borderRadius: 12,
        paddingTop: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        position: 'relative',
    },
    magneticStrip: {
        width: '100%',
        height: 35,
        backgroundColor: '#000',
        marginBottom: 15,
    },
    signatureStripRow: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        alignItems: 'center',
        marginBottom: 10,
    },
    signatureStripWhite: {
        flex: 1,
        height: 30,
        backgroundColor: '#fff',
        marginRight: 10,
        justifyContent: 'center',
        paddingHorizontal: 5,
    },
    signatureLines: {
        height: 1,
        backgroundColor: '#ddd',
        marginVertical: 2,
    },
    cscBox: {
        width: 50,
        height: 30,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#007AFF', // Blue border like selected
    },
    cscPlaceholder: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    hiddenCardNumber: {
        color: '#aaa',
        fontSize: 10,
        paddingHorizontal: 15,
        letterSpacing: 2,
    },
    hologram: {
        position: 'absolute',
        bottom: 15,
        right: 15,
        opacity: 0.5,
    },
    visualLabel: {
        marginTop: 10,
        fontSize: 14,
        color: '#000',
        fontWeight: '600',
    },
    buttonContainer: {
        marginBottom: 20,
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
