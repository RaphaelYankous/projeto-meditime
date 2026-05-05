import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';
import BuscarCuidador from '../pages/BuscarCuidador';
import AvaliarCuidador from '../pages/AvaliarCuidador';
import Consultas from '../pages/Consultas';
import MenuLateral from '../components/MenuLateral';
import RedeDeApoioStack from './RedeDeApoioStack';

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
          title: 'Início',
        }}
      />
      <Drawer.Screen
        name="BuscarCuidador"
        component={BuscarCuidador}
        options={{
          title: 'Buscar Cuidador',
        }}
      />
      <Drawer.Screen
        name="AvaliarCuidador"
        component={AvaliarCuidador}
        options={{
          title: 'Avaliar Cuidador',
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
           <Drawer.Screen
        name="Consultas"
        component={Consultas}
        options={{ title: 'Consultas' }}  
      />
    </Drawer.Navigator>
  );
}
