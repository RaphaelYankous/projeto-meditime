import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';

const Stack = createNativeStackNavigator();

export default function Main() {
  return (
    <Stack.Navigator
      initialRouteName="TelaInicialTemporaria"
      screenOptions={{ header: () => null }}
    >
      <Stack.Screen
        name="TelaInicialTemporaria"
        component={TelaInicialTemporaria}
      />
    </Stack.Navigator>
  );
}
