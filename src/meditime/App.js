import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import UserProvider from './src/contexts/UserContext';
import Routes from './src/navigations/Routes';

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <Routes />
      </NavigationContainer>
    </UserProvider>
  );
}
