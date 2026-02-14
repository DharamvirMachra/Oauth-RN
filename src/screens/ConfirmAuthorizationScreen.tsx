import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ConfirmAuthorizationScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope } = route.params || {};

    const handleConfirm = () => {
        console.log("Confirming auth for:", client_id);

        if (redirect_uri) {
            // Mock auth code generation
            const auth_code = 'Splr_Auth_Code_' + Math.floor(Math.random() * 100000);
            const callbackUrl = `${redirect_uri}?code=${auth_code}&state=${state || ''}`;

            console.log("Redirecting to:", callbackUrl);
            Linking.openURL(callbackUrl).catch(err => {
                console.error("Failed to open callback URL:", err);
                // Fallback or alert user
                navigation.navigate('AuthError');
            });
        } else {
            // Fallback if no redirect_uri
            navigation.navigate('Home');
        }
    };

    const handleCancel = () => {
        // if (redirect_uri) {
        //     const callbackUrl = `${redirect_uri}?error=access_denied&state=${state || ''}`;
        //     Linking.openURL(callbackUrl).catch(err => console.error("Failed to redirect cancel:", err));
        // }

        // Navigate back to AccountSelectionScreen, preserving the context
        navigation.navigate('AccountSelection', { client_id, redirect_uri, state, scope });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>AMERICAN EXPRESS</Text>
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="checkmark-circle" size={80} color="#4CD964" />
                    </View>

                    <Text style={styles.title}>Confirm Your Authorization</Text>

                    <Text style={styles.description}>
                        You are authorizing American Express to display your American Express card Account information in your Charles Schwab account.
                    </Text>

                    <Text style={styles.subDescription}>
                        Tap 'Confirm' to complete your authorization. You will be automatically redirected to Charles Schwab, where all use is governed by Schwab's terms and conditions and subject to its privacy and security policies and practices.
                    </Text>
                </ScrollView>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                        <Text style={styles.confirmButtonText}>Confirm</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    headerTitle: {
        color: '#006fcf',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    content: {
        paddingHorizontal: 30,
        alignItems: 'center',
        paddingBottom: 20,
    },
    iconContainer: {
        marginBottom: 20,
        marginTop: 40,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 20,
    },
    description: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 24,
    },
    subDescription: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 20,
    },
    footer: {
        padding: 30,
        paddingBottom: 40,
    },
    confirmButton: {
        backgroundColor: '#0070f3',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
        marginBottom: 15,
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cancelButton: {
        paddingVertical: 10,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#888',
        fontSize: 16,
    },
});
