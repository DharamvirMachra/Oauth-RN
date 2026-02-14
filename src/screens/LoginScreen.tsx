import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ActivityIndicator,
    ScrollView,
    SafeAreaView,
    StatusBar,
    ImageBackground
} from 'react-native';
import { AuthService } from '../services/AuthService';
// Using Ionicons for the eye icon, assuming usage of Expo or react-native-vector-icons
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation, route }: any) {
    const { client_id, redirect_uri, state, scope } = route.params || {};
    const [username, setUsername] = useState('myuserid'); // Default as per image/requirement, can be empty
    const [password, setPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    // Logging state (internal logs)
    const [logs, setLogs] = useState<string[]>([]);

    // Auto-fill for demo purposes if needed, or keeping empty. 
    // The image shows "myuserid" filled in.

    const addLog = (message: string) => {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `[${timestamp}] ${message}`;
        console.log(logEntry); // Log to console as requested
        setLogs(prev => [logEntry, ...prev]);
    };

    useEffect(() => {
        addLog('LoginScreen mounted');
    }, []);

    const handleLogin = async () => {
        if (!username || !password) {
            Alert.alert('Error', 'Please enter both User ID and Password.');
            return;
        }

        setLoading(true);
        addLog(`Attempting login for user: ${username}`);

        try {
            const data = await AuthService.login(username, password);
            addLog(`Login successful: ${JSON.stringify(data)}`);
            setLoading(false);
            navigation.navigate('SelectVerificationMethod', { email: username, client_id, redirect_uri, state, scope });
        } catch (error: any) {
            setLoading(false);
            const errorMessage = error.message || 'Unknown error';
            addLog(`Login Failed: ${errorMessage}`);
            Alert.alert('Login Failed', errorMessage);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f2f2f2" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Header Section */}
                    <View style={styles.headerContainer}>
                        {/* FDIC Compliance Text */}
                        <View style={styles.fdicContainer}>
                            <Text style={styles.fdicText}>
                                <Text style={styles.fdicBold}>FDIC</Text> FDIC-Insured - Backed by the full faith and credit of the U.S. Government
                            </Text>
                        </View>

                        <Text style={styles.amexLogoText}>AMERICAN EXPRESS</Text>
                        <Text style={styles.greetingText}>Good afternoon</Text>
                    </View>

                    {/* Login Form Card */}
                    <View style={styles.cardContainer}>
                        {/* User ID Field */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>User ID</Text>
                            <TextInput
                                style={styles.input}
                                value={username}
                                onChangeText={setUsername}
                                placeholder="User ID"
                                placeholderTextColor="#999"
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Divider Line */}
                        <View style={styles.divider} />

                        {/* Password Field */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Password</Text>
                            <View style={styles.passwordRow}>
                                <TextInput
                                    style={[styles.input, styles.passwordInput]}
                                    value={password}
                                    onChangeText={setPassword}
                                    placeholder="Password"
                                    placeholderTextColor="#999"
                                    secureTextEntry={!isPasswordVisible}
                                />
                                <TouchableOpacity
                                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                                    style={styles.eyeIcon}
                                >
                                    <Ionicons
                                        name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
                                        size={24}
                                        color="#006fcf"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Log In Button - Disabled if fields are empty */}
                        <TouchableOpacity
                            style={[
                                styles.loginButton,
                                (!username || !password) && styles.disabledButton
                            ]}
                            onPress={handleLogin}
                            disabled={loading || !username || !password}
                        >
                            {loading ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.loginButtonText}>Log in</Text>
                            )}
                        </TouchableOpacity>

                        {/* Additional Links */}
                        <TouchableOpacity style={styles.linkButton}>
                            <Text style={styles.linkText}>Log In with Face ID</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.linkButton}>
                            <Text style={styles.linkText}>Forgot User ID or Password?</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Create Account Button */}
                    <TouchableOpacity style={styles.createAccountButton}>
                        <Text style={styles.createAccountText}>Create Account</Text>
                    </TouchableOpacity>

                    {/* Footer */}
                    <View style={styles.footerContainer}>
                        <View style={styles.footerLinksRow}>
                            <Text style={styles.footerLink}>HELP / CONTACT US</Text>
                            <Text style={styles.footerSeparator}>|</Text>
                            <Text style={styles.footerLink}>LEGAL / PRIVACY</Text>
                        </View>
                        <Text style={styles.disclaimerText}>
                            All access to and use of this App subject to Privacy Statement and End User License Agreement terms of Service.
                        </Text>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f6f8', // Light gray/white background
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    headerContainer: {
        alignItems: 'center',
        paddingTop: 10,
        paddingBottom: 20,
    },
    fdicContainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        marginBottom: 30,
        alignSelf: 'stretch',
    },
    fdicText: {
        fontSize: 10,
        color: '#666',
        textAlign: 'left',
    },
    fdicBold: {
        fontWeight: 'bold',
        color: '#333',
    },
    amexLogoText: {
        color: '#002663', // Amex Blue
        fontSize: 22,
        fontWeight: 'bold',
        letterSpacing: 0.5,
        marginBottom: 10,
        fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif',
    },
    greetingText: {
        color: '#666',
        fontSize: 16,
        fontWeight: '500',
    },
    cardContainer: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        borderRadius: 8,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        marginBottom: 20,
    },
    inputContainer: {
        marginBottom: 5,
    },
    inputLabel: {
        color: '#666',
        fontSize: 14,
        marginBottom: 5,
    },
    input: {
        fontSize: 18,
        color: '#333',
        paddingVertical: 10,
        borderBottomWidth: 0, // Removed default border
    },
    passwordRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    passwordInput: {
        flex: 1,
    },
    eyeIcon: {
        padding: 5,
    },
    divider: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 15,
    },
    loginButton: {
        backgroundColor: '#006fcf', // Amex bright blue for button
        borderRadius: 8,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
    },
    loginButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    disabledButton: {
        backgroundColor: '#a0c4e8', // Lighter/Greyed out blue
        opacity: 0.7,
    },
    linkButton: {
        alignItems: 'center',
        marginBottom: 15,
    },
    linkText: {
        color: '#006fcf',
        fontSize: 15,
        fontWeight: '500',
    },
    createAccountButton: {
        marginHorizontal: 16,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#002663',
        borderRadius: 8,
        paddingVertical: 15,
        alignItems: 'center',
        marginBottom: 30,
    },
    createAccountText: {
        color: '#002663',
        fontSize: 16,
        fontWeight: 'bold',
    },
    footerContainer: {
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    footerLinksRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 15,
    },
    footerLink: {
        color: '#006fcf',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    footerSeparator: {
        color: '#ccc',
        marginHorizontal: 10,
    },
    disclaimerText: {
        color: '#666',
        fontSize: 11,
        textAlign: 'center',
        lineHeight: 16,
    },
});
