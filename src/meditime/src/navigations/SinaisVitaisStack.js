import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importações corrigidas conforme a imagem image_76f455.png
import MedTimeHome from '../pages/sinaisVitais/sinais-vitais-home';
import SinaisVitais from '../pages/sinaisVitais/sinais-vitais';
import SinaisVitaisRelatorio from '../pages/sinaisVitais/sinais-vitais-relatorio';
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';

const Stack = createNativeStackNavigator();

export default function SinaisVitaisStack() {
  return (
    <Stack.Navigator 
      initialRouteName="HomeSinais" 
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
        headerRight: () => <HeaderAvatarButton />,
      }}
    >
      <Stack.Screen name="HomeSinais" component={MedTimeHome} />
      <Stack.Screen name="RegistrarSinais" component={SinaisVitais} />
      <Stack.Screen name="RelatoriosSinais" component={SinaisVitaisRelatorio} />
    </Stack.Navigator>
  );
}