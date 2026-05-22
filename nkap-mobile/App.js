import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import Screens
import AuthScreen from './screens/AuthScreen';
import DashboardScreen from './screens/DashboardScreen';
import TontineDetailScreen from './screens/TontineDetailScreen';
import ChatScreen from './screens/ChatScreen';
import TontineMarketScreen from './screens/TontineMarketScreen';
import CreateTontineScreen from './screens/CreateTontineScreen';
import KycScreen from './screens/KycScreen';
import LinkAccountScreen from './screens/LinkAccountScreen';
import AlertScreen from './screens/AlertScreen';
import SupportScreen from './screens/SupportScreen';

import { COLORS } from './constants/theme';

const Stack = createStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    'HankenGrotesk-Regular': require('./assets/fonts/HankenGrotesk-Regular.ttf'),
    'HankenGrotesk-SemiBold': require('./assets/fonts/HankenGrotesk-SemiBold.ttf'),
    'HankenGrotesk-Bold': require('./assets/fonts/HankenGrotesk-Bold.ttf'),
    'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
    'Inter-SemiBold': require('./assets/fonts/Inter-SemiBold.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Auth"
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: COLORS.surfaceBright },
          }}
        >
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="TontineDetail" component={TontineDetailScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen name="TontineMarket" component={TontineMarketScreen} />
          <Stack.Screen name="CreateTontine" component={CreateTontineScreen} />
          <Stack.Screen name="Kyc" component={KycScreen} />
          <Stack.Screen name="LinkAccount" component={LinkAccountScreen} />
          <Stack.Screen name="Alert" component={AlertScreen} />
          <Stack.Screen name="Support" component={SupportScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceBright,
  },
});
