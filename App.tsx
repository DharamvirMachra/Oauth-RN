import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import { createNavigationContainerRef } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

const navigationRef = createNavigationContainerRef();

export default function App() {
    useEffect(() => {
        const handleDeepLink = (event: { url: string }) => {
            console.log("Amex app opened with:", event.url);

            try {
                // Basic URL parsing
                if (event.url.includes('?')) {
                    const query = event.url.split('?')[1];
                    const params = query.split('&').reduce((acc, current) => {
                        const [key, value] = current.split('=');
                        if (key && value) {
                            acc[key] = decodeURIComponent(value);
                        }
                        return acc;
                    }, {} as Record<string, string>);

                    if (navigationRef.isReady()) {
                        // Check if it's an authorization request (you might want to check path too)
                        // e.g. com.amex.auth.demo://authorize
                        if (event.url.includes('authorize')) {
                            // Navigate to Login first, passing the auth params
                            (navigationRef.navigate as any)('AccountSelection', params);
                        }
                    }
                }
            } catch (e) {
                console.error("Deep link parsing error", e);
            }
        };

        const sub = Linking.addEventListener("url", handleDeepLink);

        // handle cold start
        Linking.getInitialURL().then((url) => {
            if (url) handleDeepLink({ url: url });
        });

        return () => sub.remove();
    }, []);

    return <AppNavigator navigationRef={navigationRef} />;
}
