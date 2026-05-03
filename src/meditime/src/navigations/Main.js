import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Medicamento from '../pages/Medicamento';
import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';

const Stack = createNativeStackNavigator();

export default function Main() {
  return (
    <Stack.Navigator
      initialRouteName="Medicamento"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Medicamento"
        component={Medicamento}
      />

      <Stack.Screen
        name="TelaInicialTemporaria"
        component={TelaInicialTemporaria}
      />
    </Stack.Navigator>
  );
}