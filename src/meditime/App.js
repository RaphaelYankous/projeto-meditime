import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import UserProvider from './src/contexts/UserContext';
import Routes from './src/navigations/Routes';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';

import { StatusBar } from 'react-native';
import { SinaisProvider } from './src/navigations/SinaisContext';


export default function App() {
  return (
    <UserProvider>
      <SinaisProvider>
        <SafeAreaProvider>
          <PaperProvider>
            <NavigationContainer>
              <Routes />
            </NavigationContainer>
          </PaperProvider>
        </SafeAreaProvider>
      </SinaisProvider>
    </UserProvider>
  );
}
