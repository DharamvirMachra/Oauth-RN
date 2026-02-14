import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CardIDScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope, cardNumber } = route.params || {};
    const [cardID, setCardID] = useState('');
    const [loading, setLoading] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState<'none' | 'verified' | 'failed'>('none');

    const getCardLastFour = () => {
        return cardNumber?.slice(-4) || 'XXXX';
    };

    const verifyCardID = async (id: string) => {
        if (id.length === 4) {
            setLoading(true);
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 600));

                // Mock verification - '0000' will fail, any other 4-digit number succeeds
                if (id === '0000') {
                    setVerificationStatus('failed');
                } else {
                    setVerificationStatus('verified');
                }
                setLoading(false);
            } catch (error: any) {
                setLoading(false);
                setVerificationStatus('failed');
            }
        } else {
            setVerificationStatus('none');
        }
    };

    const handleCardIDChange = (text: string) => {
        const numericText = text.replace(/[^0-9]/g, '');
        setCardID(numericText);
        verifyCardID(numericText);
    };

    const handleContinue = () => {
        if (verificationStatus === 'verified') {
            // Navigate to CardVerificationMethod screen
            navigation.push('CardVerificationMethod', { client_id, redirect_uri, state, scope, cardNumber });
        }
    };

    const isButtonEnabled = verificationStatus === 'verified' && !loading;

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

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Enter Card ID Number</Text>

                            {/* Card Info */}
                            <View style={styles.cardInfoContainer}>
                                <View style={styles.cardIconSmall}>
                                    <Text style={styles.cardIconText}>G</Text>
                                </View>
                                <View style={styles.cardInfoText}>
                                    <Text style={styles.cardName}>American Express® Green Card</Text>
                                    <Text style={styles.cardLast4}>•••• {getCardLastFour()}</Text>
                                </View>
                            </View>

                            <Text style={styles.description}>
                                This is the 4-digit number on the front of the Card.
                            </Text>
                        </View>

                        {/* Input Field */}
                        <Text style={styles.inputLabel}>Card ID Number</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                value={cardID}
                                onChangeText={handleCardIDChange}
                                placeholder=""
                                keyboardType="numeric"
                                maxLength={4}
                                editable={!loading}
                            />
                            {verificationStatus === 'verified' && (
                                <Text style={styles.successIcon}>✓</Text>
                            )}
                        </View>

                        {/* Verification Message */}
                        {/* {cardID.length === 4 && verificationStatus !== 'none' && (
                            <View style={styles.verificationMessageContainer}>
                                {verificationStatus === 'failed' && (
                                    <>
                                        <Text style={styles.errorIcon}>⚠</Text>
                                        <Text style={[styles.verificationMessage, styles.verificationError]}>
                                            Unable to verify Card ID number
                                        </Text>
                                    </>
                                )}
                                {verificationStatus === 'verified' && (
                                    <Text style={[styles.verificationMessage, styles.verificationSuccess]}>
                                        Card ID number verified
                                    </Text>
                                )}
                            </View>
                        )} */}

                        <View style={styles.verificationMessageContainer}>
                            {cardID.length === 4 && verificationStatus !== 'none' ? (
                                <>
                                    {verificationStatus === 'failed' && (
                                        <>
                                            <Text style={styles.errorIcon}>⚠</Text>
                                            <Text style={[styles.verificationMessage, styles.verificationError]}>
                                                Unable to verify Card ID number
                                            </Text>
                                        </>
                                    )}
                                    {verificationStatus === 'verified' && (
                                        <Text style={[styles.verificationMessage, styles.verificationSuccess]}>
                                            Card ID number verified
                                        </Text>
                                    )}
                                </>
                            ) : null}
                        </View>


                        {/* Card Image */}
                        <View style={styles.cardImageContainer}>
                            <View style={styles.cardFront}>
                                {/* Top Row: Chip + Speaker/Input Value */}
                                <View style={styles.cardTopRow}>
                                    <View style={styles.chipContainer}>
                                        <View style={styles.chip} />
                                    </View>
                                    <View style={styles.speakerSection}>
                                        <Text style={styles.speakerIcon}>🔊</Text>
                                        <Text style={styles.cardInputValue}>{cardID || '____'}</Text>
                                    </View>
                                </View>

                                {/* Middle Row - Dashes */}
                                <View style={styles.dashesContainer}>
                                    <Text style={styles.dashes}>━ ━ ━ ━ ━ ━</Text>
                                </View>

                                {/* Bottom Row: Equals + Checkbox */}
                                <View style={styles.cardBottomRow}>
                                    <Text style={styles.equalsSymbol}>=</Text>
                                    <Text style={styles.checkboxIcon}>☑</Text>
                                </View>
                            </View>
                            <Text style={styles.cardImageLabel}>Front of the Card</Text>
                        </View>
                    </View>

                    {/* Continue Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[
                                styles.continueButton,
                                isButtonEnabled ? styles.continueButtonEnabled : styles.continueButtonDisabled
                            ]}
                            onPress={handleContinue}
                            disabled={!isButtonEnabled}
                        >
                            {loading ? (
                                <ActivityIndicator color={isButtonEnabled ? '#fff' : '#999'} />
                            ) : (
                                <Text style={[
                                    styles.continueButtonText,
                                    !isButtonEnabled ? styles.continueButtonTextDisabled : {}
                                ]}>
                                    Continue
                                </Text>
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
        marginBottom: 25,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 15,
    },
    cardInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginBottom: 15,
    },
    cardIconSmall: {
        width: 40,
        height: 40,
        backgroundColor: '#90a955',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    cardIconText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    cardInfoText: {
        flex: 1,
    },
    cardName: {
        fontSize: 14,
        fontWeight: '400',
        color: '#000',
        marginBottom: 2,
    },
    cardLast4: {
        fontSize: 12,
        color: '#666',
    },
    description: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
    },
    inputLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 0,
        fontWeight: '400',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    input: {
        flex: 1,
        backgroundColor: 'transparent',
        paddingVertical: 12,
        paddingHorizontal: 0,
        fontSize: 16,
        color: '#333',
        borderWidth: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#d0d0d0',
    },
    successIcon: {
        fontSize: 20,
        color: '#4caf50',
        fontWeight: 'bold',
        marginLeft: 8,
        marginBottom: 4,
    },
    errorIcon: {
        fontSize: 16,
        color: '#f44336',
        marginRight: 6,
    },
    cardImageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    cardFront: {
        width: 280,
        height: 170,
        backgroundColor: '#1a1a1a',
        borderRadius: 8,
        padding: 20,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        position: 'relative',
    },
    cardTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    chipContainer: {
        alignItems: 'flex-start',
    },
    chip: {
        width: 40,
        height: 32,
        backgroundColor: '#d4af37',
        borderRadius: 3,
    },
    speakerSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
    },
    speakerIcon: {
        fontSize: 18,
    },
    cardInputValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0066ff',
        letterSpacing: 2,
        minWidth: 50,
    },
    dashesContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    dashes: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        letterSpacing: 2,
    },
    cardBottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    equalsSymbol: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    checkboxIcon: {
        fontSize: 20,
        color: '#0066ff',
    },
    cardImageLabel: {
        marginTop: 12,
        fontSize: 13,
        color: '#666',
        fontWeight: '500',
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
        backgroundColor: '#d3d3d3',
        borderWidth: 0,
        paddingVertical: 16,
        borderRadius: 4,
        alignItems: 'center',
    },
    continueButtonDisabled: {
        opacity: 0.6,
    },
    continueButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    continueButtonEnabled: {
        backgroundColor: '#002663',
    },
    continueButtonTextDisabled: {
        color: '#999',
    },
    verificationMessage: {
        fontSize: 13,
        fontWeight: '500',
        marginTop: 2,
        marginBottom: 2,
    },
    verificationMessageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // minHeight: 22,
        marginBottom: 12,
        marginTop: 4,
    },
    verificationSuccess: {
        color: '#4caf50',
    },
    verificationError: {
        color: '#f44336',
    },
});
