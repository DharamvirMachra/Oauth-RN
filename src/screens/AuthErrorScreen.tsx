import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AuthErrorScreen({ navigation }: any) {
    const handleReturn = () => {
        // Return to Login or Home.
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>AMERICAN EXPRESS</Text>
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.iconContainer}>
                        <View style={styles.warningIconBg}>
                            <Ionicons name="warning" size={50} color="#fff" />
                        </View>
                    </View>

                    <Text style={styles.title}>We're Sorry</Text>

                    <Text style={styles.description}>
                        We're unable to complete your request at this time. Please contact Charles Schwab for more information.
                    </Text>

                    <Text style={styles.subDescription}>
                        You are now leaving American Express and returning to Charles Schwab.
                    </Text>
                </ScrollView>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.returnButton} onPress={handleReturn}>
                        <Text style={styles.returnButtonText}>Return to Charles Schwab</Text>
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
        justifyContent: 'center',
        flexGrow: 0.8,
    },
    iconContainer: {
        marginBottom: 30,
        alignItems: 'center',
    },
    warningIconBg: {
        backgroundColor: '#FF3B30',
        width: 80,
        height: 80,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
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
    returnButton: {
        backgroundColor: '#0070f3',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
    },
    returnButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
