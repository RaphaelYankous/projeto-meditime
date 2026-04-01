import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomePage from './src/pages/HomePage';

const App = () => {
  return (
    <SafeAreaProvider>
      <HomePage />
    </SafeAreaProvider>
  );
};

export default App;
