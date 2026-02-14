import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import SelectVerificationMethodScreen from '../screens/SelectVerificationMethodScreen';
import HomeScreen from '../screens/HomeScreen';
import AccountSelectionScreen from '../screens/AccountSelectionScreen';
import AddDeviceScreen from '../screens/AddDeviceScreen';
import ConfirmAuthorizationScreen from '../screens/ConfirmAuthorizationScreen';
import AuthorizationCanceledScreen from '../screens/AuthorizationCanceledScreen';
import AuthErrorScreen from '../screens/AuthErrorScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ navigationRef }: { navigationRef?: any }) {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="SelectVerificationMethod" component={SelectVerificationMethodScreen} />
                <Stack.Screen name="OTP" component={OTPScreen} />
                <Stack.Screen name="AccountSelection" component={AccountSelectionScreen} />
                <Stack.Screen name="AddDevice" component={AddDeviceScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="ConfirmAuthorization" component={ConfirmAuthorizationScreen} />
                <Stack.Screen name="AuthorizationCanceled" component={AuthorizationCanceledScreen} />
                <Stack.Screen name="AuthError" component={AuthErrorScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
