import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import UserProvider from './src/contexts/UserContext';
import Routes from './src/navigations/Routes';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <UserProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <Routes />
        </NavigationContainer>
      </SafeAreaProvider>
    </UserProvider>
  );
}
