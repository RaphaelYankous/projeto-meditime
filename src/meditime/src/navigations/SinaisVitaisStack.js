import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import MedTimeHome from '../pages/sinaisVitais/Home';
import SinaisVitais from '../pages/sinaisVitais/Sinais-Vitais';
import SinaisVitaisRelatorio from '../pages/sinaisVitais/Relatorio-Sinais-Vitais';

const Stack = createNativeStackNavigator();

export default function SinaisVitaisStack() {
  return (
    <Stack.Navigator 
      initialRouteName="HomeSinais" 
      screenOptions={{
        // Desativamos temporariamente os headers customizados para não quebrar o app
        headerStyle: { backgroundColor: '#006880' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="HomeSinais" 
        component={MedTimeHome} 
        options={{ title: 'MedTime' }} 
      />
      <Stack.Screen 
        name="RegistrarSinais" 
        component={SinaisVitais} 
        options={{ title: 'Registrar Medições' }} 
      />
      <Stack.Screen 
        name="RelatoriosSinais" 
        component={SinaisVitaisRelatorio} 
        options={{ title: 'Seu Histórico' }} 
      />
    </Stack.Navigator>
  );
}