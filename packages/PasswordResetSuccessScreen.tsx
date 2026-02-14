import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function PasswordResetSuccessScreen({ navigation }: any) {
    const handleLogin = () => {
        // Reset navigation stack to Login
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity style={styles.closeButton} onPress={handleLogin}>
                    <Ionicons name="close" size={24} color="#002663" />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.topContent}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="checkmark-circle-outline" size={40} color="#444" />
                    </View>

                    <Text style={styles.title}>Password Changed</Text>

                    <Text style={styles.message}>
                        You can now log in to the Amex app and website with this new password.
                    </Text>
                </View>

                <View style={styles.bottomContent}>
                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.buttonText}>Continue to Log In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    headerRow: {
        alignItems: 'flex-end',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    closeButton: {
        padding: 5,
    },
    content: {
        flex: 1,
        paddingHorizontal: 30,
        justifyContent: 'space-between',
        paddingBottom: 20,
    },
    topContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginTop: 60, // Move content "a little up" but with some breathing room
    },
    iconContainer: {
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 15,
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 24,
        paddingHorizontal: 10,
    },
    bottomContent: {
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#006fcf',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 4,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
