import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function AddDeviceScreen({ navigation }: any) {
    const handleAdd = () => {
        // Navigate to Confirm Authorization
        navigation.navigate('ConfirmAuthorization', { parent: 'AddDevice' });
    };

    const handleNotNow = () => {
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.headerTitle}>AMERICAN EXPRESS</Text>

                    <View style={styles.iconContainer}>
                        {/* Placeholder for Laptop Icon */}
                        <View style={styles.laptopIcon}>
                            <View style={styles.laptopScreen} />
                            <View style={styles.laptopBase} />
                        </View>
                        {/* Plus Badge */}
                        <View style={styles.plusBadge}>
                            <Text style={styles.plusText}>+</Text>
                        </View>
                    </View>

                    <Text style={styles.title}>Add This Device to Your Account</Text>

                    <Text style={styles.description}>
                        If you decide to add this device, you won't have to confirm your identity with verification codes as often when you log in. Please don't do this if you're on a public or shared device.
                    </Text>

                    <View style={styles.deviceInfoContainer}>
                        <Text style={styles.deviceInfoText}>Chrome Browser on iOS</Text>
                    </View>

                    <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                        <Text style={styles.addButtonText}>Add</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.notNowButton} onPress={handleNotNow}>
                        <Text style={styles.notNowText}>Not Now</Text>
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
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        width: '100%',
        alignItems: 'center',
    },
    headerTitle: {
        color: '#006fcf', // Amex Blue
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 40,
        letterSpacing: 0.5,
    },
    iconContainer: {
        marginBottom: 30,
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 80,
    },
    laptopIcon: {
        alignItems: 'center',
    },
    laptopScreen: {
        width: 60,
        height: 40,
        borderWidth: 3,
        borderColor: '#555',
        borderRadius: 4,
        backgroundColor: '#ddd',
    },
    laptopBase: {
        width: 70,
        height: 6,
        backgroundColor: '#555',
        borderRadius: 2,
        marginTop: 2,
    },
    plusBadge: {
        position: 'absolute',
        top: 5,
        right: 15, // Adjust based on visual
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#4CD964', // Green
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#fff',
    },
    plusText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 2,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 32,
    },
    description: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22,
        paddingHorizontal: 10,
    },
    deviceInfoContainer: {
        backgroundColor: '#f2f2f2',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginBottom: 30,
    },
    deviceInfoText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    addButton: {
        backgroundColor: '#0070f3', // Blue
        width: '100%',
        paddingVertical: 16,
        borderRadius: 30, // Pill shape
        alignItems: 'center',
        marginBottom: 20,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    notNowButton: {
        padding: 10,
    },
    notNowText: {
        color: '#888',
        fontSize: 16,
    },
});
