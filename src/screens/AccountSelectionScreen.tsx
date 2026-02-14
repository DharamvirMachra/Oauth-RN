import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, SafeAreaView } from 'react-native';
import { AuthService, Account } from '../services/AuthService';

// Custom Checkbox Component
const Checkbox = ({ checked }: { checked: boolean }) => (
    <View style={[styles.checkboxBase, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
    </View>
);

export default function AccountSelectionScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope } = route.params || {};
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>(['2']); // Default selected based on image (2nd item)

    useEffect(() => {
        loadAccounts();
    }, []);

    const loadAccounts = async () => {
        try {
            const data = await AuthService.getAccounts();
            setAccounts(data);
        } catch (error) {
            console.error('Failed to load accounts', error);
        }
    };

    const toggleSelection = (id: string) => {
        setSelectedAccountIds(prev => {
            // Assuming multi-select for now from UI implication, or single toggle behavior
            // If we want exact behavior from image (radio-like but with checkboxes), we might just allow multi.
            // Let's implement multi-select behavior.
            if (prev.includes(id)) {
                return prev.filter(accId => accId !== id);
            } else {
                return [...prev, id];
            }
        });
    };

    const handleAuthorize = () => {
        if (selectedAccountIds.length === 0) {
            Alert.alert('Selection Required', 'Please select at least one account to authorize.');
            return;
        }
        // Proceed to Home or next step
        navigation.replace('ConfirmAuthorization', { client_id, redirect_uri, state, scope });
    };

    const handleCancel = () => {
        navigation.replace('AuthorizationCanceled', { parent: 'AccountSelection' });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.headerContainer}>
                        <Text style={styles.headerTitle}>AMERICAN EXPRESS</Text>
                        <Text style={styles.subText}>
                            Choose the American Express Product you want 'OBE FDX Adapter' to access:
                        </Text>
                    </View>

                    <View style={styles.accountList}>
                        {accounts.map((account) => (
                            <TouchableOpacity
                                key={account.id}
                                style={styles.accountRow}
                                onPress={() => toggleSelection(account.id)}
                                activeOpacity={0.7}
                            >
                                <Checkbox checked={selectedAccountIds.includes(account.id)} />

                                <View style={[styles.cardIcon, { backgroundColor: account.color }]}>
                                    <Text style={styles.cardIconText}>AMEX</Text>
                                </View>

                                <View style={styles.accountInfo}>
                                    <Text style={styles.accountType}>{account.type}</Text>
                                    <Text style={styles.accountLast4}>({account.last4})</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={styles.footerContainer}>
                        <TouchableOpacity style={styles.termsHeader}>
                            <Text style={styles.termsTitle}>Customer Authorized Data Access Terms</Text>
                            <Text style={styles.chevron}>^</Text>
                        </TouchableOpacity>

                        <Text style={styles.disclaimerText}>
                            Tap 'Authorize' to go back to your authorized third party site where you will be governed by and subject to their co...
                        </Text>
                        <Text style={styles.disclaimerText}>
                            By tapping 'Authorize' (1) you confirm you've reviewed and agree to our Customer Authorized Data Access Terms, (2)...
                        </Text>

                        <TouchableOpacity style={styles.authorizeButton} onPress={handleAuthorize}>
                            <Text style={styles.authorizeButtonText}>Authorize</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.textButton} onPress={handleCancel}>
                            <Text style={styles.textButtonLabel}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.textButton} onPress={() => navigation.navigate('AddDevice')}>
                            <Text style={styles.textButtonLabel}>Add Device</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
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
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    headerTitle: {
        color: '#006fcf', // Amex Blue
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        letterSpacing: 0.5,
    },
    subText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
    },
    accountList: {
        marginBottom: 30,
    },
    accountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    checkboxBase: {
        width: 24,
        height: 24,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#aaa',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    checkboxChecked: {
        backgroundColor: '#0070f3', // Blue selection
        borderColor: '#0070f3',
    },
    checkmark: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    cardIcon: {
        width: 50,
        height: 35,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    cardIconText: {
        color: '#fff',
        fontSize: 8,
        fontWeight: 'bold',
    },
    accountInfo: {
        flex: 1,
    },
    accountType: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 2,
    },
    accountLast4: {
        fontSize: 14,
        color: '#888',
    },
    footerContainer: {
        marginTop: 10,
    },
    termsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    termsTitle: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    chevron: {
        fontSize: 18,
        color: '#666',
        transform: [{ rotate: '180deg' }] // Simple chevron up simulation
    },
    disclaimerText: {
        fontSize: 12,
        color: '#888',
        lineHeight: 18,
        marginBottom: 10,
    },
    authorizeButton: {
        backgroundColor: '#0070f3', // Blue
        borderRadius: 25,
        paddingVertical: 16,
        alignItems: 'center',
        marginVertical: 15,
    },
    authorizeButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    textButton: {
        alignItems: 'center',
        paddingVertical: 10,
    },
    textButtonLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
    },
});
