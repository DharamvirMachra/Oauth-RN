import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CardRecoveryScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope } = route.params || {};
    const [cardNumber, setCardNumber] = useState('');
    const [loading, setLoading] = useState(false);

    const handleContinue = async () => {
        if (!cardNumber.trim()) {
            Alert.alert('Error', 'Please enter your 15-digit card number.');
            return;
        }

        if (cardNumber.length !== 15) {
            Alert.alert('Error', 'Card number must be 15 digits.');
            return;
        }

        setLoading(true);

        try {
            // In a real app, this would validate the card
            await new Promise(resolve => setTimeout(resolve, 1000));

            setLoading(false);

            // Navigate to CardID screen for 4-digit verification
            navigation.push('CardID', { client_id, redirect_uri, state, scope, cardNumber });
        } catch (error: any) {
            setLoading(false);
            const errorMessage = error.message || 'Unknown error occurred';
            Alert.alert('Verification Failed', errorMessage);
        }
    };

    const handleCancel = () => {
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" scrollEventThrottle={16}>
                    {/* Header */}
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={handleCancel}>
                            <Text style={styles.backButton}>‹</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleCancel}>
                            <Text style={styles.cancelButton}>Cancel</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Enter Card Number</Text>
                            <Text style={styles.description}>
                                This is the 15-digit number on the front or the back of the Card.
                            </Text>
                        </View>

                        {/* Input Field */}
                        <TextInput
                            style={styles.input}
                            value={cardNumber}
                            onChangeText={(text) => setCardNumber(text.replace(/[^0-9]/g, ''))}
                            placeholder="15-Digit Card Number"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            maxLength={15}
                            editable={!loading}
                        />

                        {/* Card Image */}
                        <View style={styles.cardImageContainer}>
                            <View style={styles.cardFront}>
                                {/* AMERICAN EXPRESS Header */}
                                <Text style={styles.amexHeader}>AMERICAN EXPRESS</Text>

                                {/* Top Row: Chip + NFC */}
                                <View style={styles.topRow}>
                                    <View style={styles.chipContainer}>
                                        <View style={styles.chip} />
                                    </View>
                                    <View style={styles.nfcSymbol}>
                                        <Text style={styles.nfcText}>7957</Text>
                                    </View>
                                </View>

                                {/* Card Number */}
                                <View style={styles.cardNumberContainer}>
                                    <Text style={styles.cardNumberDots}>3159 876543 21001</Text>
                                </View>

                                {/* Bottom Row: Cardholder + Amex Logo */}
                                <View style={styles.bottomRow}>
                                    <View style={styles.cardholderInfo}>
                                        <Text style={styles.cardholderLabel}>CARDHOLDER NAME</Text>
                                    </View>
                                    <View style={styles.amexLogoContainer}>
                                        <Text style={styles.amexLogoSmall}>AMERICAN</Text>
                                        <Text style={styles.amexLogoSmall}>EXPRESS</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Continue Button */}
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
        paddingTop: 10,
        paddingBottom: 150,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        paddingVertical: 10,
    },
    backButton: {
        fontSize: 32,
        color: '#002663',
        fontWeight: '300',
    },
    cancelButton: {
        fontSize: 16,
        color: '#002663',
        fontWeight: '500',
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
    inputLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#fff',
        paddingVertical: 15,
        paddingHorizontal: 12,
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 4,
        marginBottom: 30,
    },
    cardImageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    cardFront: {
        width: 280,
        height: 170,
        backgroundColor: '#006fcf',
        borderRadius: 12,
        padding: 20,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        position: 'relative',
    },
    amexHeader: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 1.5,
        marginBottom: 10,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 15,
    },
    chipContainer: {
        width: 45,
        height: 36,
    },
    chip: {
        width: '100%',
        height: '100%',
        backgroundColor: '#d4af37',
        borderRadius: 4,
    },
    nfcSymbol: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 48,
        height: 48,
        borderWidth: 2.5,
        borderColor: '#fff',
        borderRadius: 24,
    },
    nfcText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
        letterSpacing: 0.5,
    },
    cardNumberContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    cardNumberDots: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        letterSpacing: 1.5,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    cardholderInfo: {
        flex: 1,
    },
    cardholderLabel: {
        fontSize: 9,
        color: '#fff',
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    amexLogoContainer: {
        alignItems: 'flex-end',
    },
    amexLogoSmall: {
        fontSize: 8,
        color: '#fff',
        fontWeight: 'bold',
        lineHeight: 10,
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
});
