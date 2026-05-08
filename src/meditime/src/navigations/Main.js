import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';
import BuscarCuidador from '../pages/BuscarCuidador';
import AvaliarCuidador from '../pages/AvaliarCuidador';
import Consultas from '../pages/Consultas';
import MenuLateral from '../components/MenuLateral';
import RedeDeApoioStack from './RedeDeApoioStack';
<<<<<<< HEAD
// Importação do seu módulo seguindo o padrão do grupo
import SinaisVitaisStack from './SinaisVitaisStack';
=======
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';
>>>>>>> main

const Drawer = createDrawerNavigator();

export default function Main() {
  return (
    <Drawer.Navigator
      initialRouteName="TelaInicialTemporaria"
      drawerContent={(props) => <MenuLateral {...props} />}
    >
      <Drawer.Screen
        name="TelaInicialTemporaria"
        component={TelaInicialTemporaria}
        options={{
          header: (props) => <CustomHeader {...props} />,
          headerRight: () => <HeaderAvatarButton />,
        }}
      />
      <Drawer.Screen
        name="BuscarCuidador"
        component={BuscarCuidador}
        options={{
          title: 'Buscar Cuidador',
          header: (props) => <CustomHeader {...props} />,
          headerRight: () => <HeaderAvatarButton />,
        }}
      />
      
      {/* Adição do seu módulo de Sinais Vitais no padrão Drawer + Stack */}
      <Drawer.Screen
        name="SinaisVitais"
        component={SinaisVitaisStack}
        options={{
          title: 'Sinais Vitais',
          headerShown: false, // Mantendo o padrão de telas Stack que gerenciam o próprio header[cite: 3]
        }}
      />

      <Drawer.Screen
        name="AvaliarCuidador"
        component={AvaliarCuidador}
        options={{
          title: 'Avaliar Cuidador',
          header: (props) => <CustomHeader {...props} />,
          headerRight: () => <HeaderAvatarButton />,
        }}
      />
      <Drawer.Screen
        name="RedeDeApoio"
        component={RedeDeApoioStack}
        options={{
          title: 'Rede de Apoio',
          headerShown: false,
        }}
      />
<<<<<<< HEAD
      <Drawer.Screen
        name="Consultas"
        component={Consultas}
        options={{ title: 'Consultas' }}  
      />
=======
      <Drawer.Screen name="Consultas" component={Consultas} options={{ title: 'Consultas' }} />
>>>>>>> main
    </Drawer.Navigator>
  );
}