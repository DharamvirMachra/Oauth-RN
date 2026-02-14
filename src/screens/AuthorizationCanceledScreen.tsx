import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AuthorizationCanceledScreen({ navigation }: any) {
    const handleReturn = () => {
        // Return to AddDevice or Home, or potentially exit the flow.
        // Based on the image "Return to OBE FDX Adapter", we'll go back.
        navigation.goBack();
        // If we want to fully exit, we might popToTop, but for now goBack() allows retry.
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>AMERICAN EXPRESS</Text>
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.iconContainer}>
                        {/* Using a red warning/alert icon similar to the image */}
                        <View style={styles.triangleIcon}>
                            <Ionicons name="alert" size={50} color="#fff" />
                        </View>
                    </View>

                    <Text style={styles.title}>Authorization Canceled</Text>

                    <Text style={styles.description}>
                        You have not authorized OBE FDX Adapter to access your American Express account(s) information at this time.
                    </Text>

                    <Text style={styles.subDescription}>
                        Tap 'Return' to leave American Express and go back to OBE FDX Adapter where you will be governed by and subject to their commercial policies and practices.
                    </Text>
                </ScrollView>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.returnButton} onPress={handleReturn}>
                        <Text style={styles.returnButtonText}>Return to OBE FDX Adapter</Text>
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
        flexGrow: 0.8, // Push content slightly up/centered
    },
    iconContainer: {
        marginBottom: 30,
        alignItems: 'center',
    },
    triangleIcon: {
        backgroundColor: '#FF3B30', // Red color
        width: 90,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        // This is a rough approximation of a triangle/warning shape using border radius
        // Better to check if we can use a pure icon or SVG, but this combined with an icon inside works okay as a placeholder
        // Actually, let's just use a large icon if possible, or simple View styling.
        // Let's use the icon itself.
        borderRadius: 15, // Soft rounded rect for now as background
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
