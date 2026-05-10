import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';
import BuscarCuidador from '../pages/BuscarCuidador';
import AvaliarCuidador from '../pages/AvaliarCuidador';
import MenuLateral from '../components/MenuLateral';
import RedeDeApoioStack from './RedeDeApoioStack';
import SinaisVitaisStack from './SinaisVitaisStack';
import ConsultaStack from './ConsultaStack';
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';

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
      
      <Drawer.Screen
        name="SinaisVitais"
        component={SinaisVitaisStack}
        options={{
          title: 'Sinais Vitais',
          headerShown: false,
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
          headerShown: false,
        }}
      />

      <Drawer.Screen
        name="MinhasConsultas"
        component={ConsultaStack}
        options={{ 
          title: 'Minhas Consultas',
          headerShown: false 
        }}  
      />
    </Drawer.Navigator>
  );
}