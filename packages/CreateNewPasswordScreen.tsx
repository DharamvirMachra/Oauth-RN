import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function CreateNewPasswordScreen({ navigation }: any) {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);

    // Validation States
    const [isLengthValid, setIsLengthValid] = useState(false);
    const [hasUpperLower, setHasUpperLower] = useState(false);
    const [hasNumberSymbol, setHasNumberSymbol] = useState(false);
    const [noUserInfo, setNoUserInfo] = useState(false); // Simplified: check if contains "userid"
    const [passwordsMatch, setPasswordsMatch] = useState(false);

    // Hardcoded User ID for validation simulation
    const userId = "myuserid";

    useEffect(() => {
        // 1. Length > 8
        setIsLengthValid(password.length > 8);

        // 2. Upper and Lower case
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        setHasUpperLower(hasUpper && hasLower);

        // 3. Number and Symbol
        const hasNumber = /[0-9]/.test(password);
        const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        setHasNumberSymbol(hasNumber && hasSymbol);

        // 4. No User Info (checking if password contains userId)
        if (password && userId) {
            setNoUserInfo(!password.toLowerCase().includes(userId.toLowerCase()));
        } else {
            setNoUserInfo(true); // Default to true if empty or no userId to check against
        }

        // 5. Match (only if confirm password is not empty)
        setPasswordsMatch(password === confirmPassword && password.length > 0);

    }, [password, confirmPassword]);

    const isFormValid = isLengthValid && hasUpperLower && hasNumberSymbol && noUserInfo && passwordsMatch;

    const handleSave = () => {
        if (isFormValid) {
            // Simulate Save API call
            navigation.navigate('PasswordResetSuccess');
        }
    };

    const handleClose = () => {
        navigation.popToTop();
    };

    const renderRule = (label: string, isValid: boolean) => (
        <View style={styles.ruleItem}>
            {isValid ? (
                <Ionicons name="checkmark-sharp" size={18} color="#4caf50" style={styles.ruleIcon} />
            ) : (
                <Text style={styles.ruleBullet}>•</Text>
            )}
            <Text style={[styles.ruleText, isValid && styles.ruleTextValid]}>{label}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    {/* Header with Close Button */}
                    <View style={styles.headerRow}>
                        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={styles.contentContainer}>
                        <Text style={styles.title}>Create New Password</Text>
                        <Text style={styles.userId}>User ID: {userId}</Text>

                        <Text style={styles.description}>
                            Your new password must be more than eight characters long. It can't be the same as your User ID.
                        </Text>

                        {/* New Password Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>New password</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!isPasswordVisible}
                                    placeholder="********"
                                    placeholderTextColor="#ccc"
                                />
                                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.eyeIcon}>
                                    <Ionicons name={isPasswordVisible ? "eye-off-outline" : "eye-outline"} size={24} color="#666" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Confirm Password Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Confirm new password</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={!isConfirmVisible}
                                    placeholder="********"
                                    placeholderTextColor="#ccc"
                                />
                                <TouchableOpacity onPress={() => setIsConfirmVisible(!isConfirmVisible)} style={styles.eyeIcon}>
                                    <Ionicons name={isConfirmVisible ? "eye-off-outline" : "eye-outline"} size={24} color="#666" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Dynamic Rules List */}
                        <Text style={styles.requirementsHeader}>Password Requirements:</Text>
                        <View style={styles.requirementList}>
                            {renderRule("Be longer than 8 characters", isLengthValid)}
                            {renderRule("Contain upper and lower case letters", hasUpperLower)}
                            {renderRule("Contain numbers and symbols", hasNumberSymbol)}
                            {renderRule("Not contain User ID", noUserInfo)}
                            {renderRule("Passwords match", passwordsMatch)}
                        </View>

                    </View>

                    {/* Save Button */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.saveButton, isFormValid ? styles.saveButtonActive : styles.saveButtonDisabled]}
                            onPress={handleSave}
                            disabled={!isFormValid}
                        >
                            <Text style={[styles.saveButtonText, isFormValid ? styles.saveButtonTextActive : styles.saveButtonTextDisabled]}>Save</Text>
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
        marginBottom: 10,
    },
    closeButton: {
        padding: 5,
    },
    closeButtonText: {
        fontSize: 24,
        color: '#002663',
    },
    contentContainer: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 5,
    },
    userId: {
        fontSize: 12,
        color: '#666',
        marginBottom: 15,
    },
    description: {
        fontSize: 14,
        color: '#333',
        marginBottom: 20,
        lineHeight: 20,
    },
    inputContainer: {
        marginBottom: 15,
        marginTop: 5,
    },
    inputLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 5,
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
        fontSize: 16,
        color: '#000',
        paddingVertical: 5,
    },
    eyeIcon: {
        padding: 5,
    },
    requirementsHeader: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginTop: 20,
        marginBottom: 10,
    },
    requirementList: {
        marginTop: 5,
    },
    ruleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    ruleIcon: {
        marginRight: 8,
        width: 18,
    },
    ruleBullet: {
        fontSize: 18,
        color: '#666',
        marginRight: 8,
        width: 18,
        textAlign: 'center',
    },
    ruleText: {
        fontSize: 13,
        color: '#666',
    },
    ruleTextValid: {
        color: '#4caf50', // Green for valid text too, optional
    },
    buttonContainer: {
        marginTop: 30,
        marginBottom: 20,
    },
    saveButton: {
        paddingVertical: 14,
        borderRadius: 4,
        alignItems: 'center',
    },
    saveButtonDisabled: {
        backgroundColor: '#d3d3d3',
    },
    saveButtonActive: {
        backgroundColor: '#006fcf',
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
    saveButtonTextDisabled: {
        color: '#999',
    },
    saveButtonTextActive: {
        color: '#fff',
    },
});
