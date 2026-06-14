import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import MedTimeHome from '../pages/sinaisVitais/Home';
import SinaisVitais from '../pages/sinaisVitais/Sinais-Vitais';
import SinaisVitaisRelatorio from '../pages/sinaisVitais/Relatorio-Sinais-Vitais';
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';

const Stack = createNativeStackNavigator();

export default function SinaisVitaisStack() {
  return (
    <Stack.Navigator
      initialRouteName="HomeSinais"
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
        headerRight: () => <HeaderAvatarButton />, // <-- Componente adicionado aqui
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
