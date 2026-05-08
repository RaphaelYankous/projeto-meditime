import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';
import BuscarCuidador from '../pages/BuscarCuidador';
import AvaliarCuidador from '../pages/AvaliarCuidador';
import MenuLateral from '../components/MenuLateral';
import RedeDeApoioStack from './RedeDeApoioStack';
<<<<<<< HEAD
import SinaisVitaisStack from './SinaisVitaisStack';
=======
import ConsultaStack from './ConsultaStack';
>>>>>>> main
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
<<<<<<< HEAD
        name="Consultas"
        component={Consultas}
        options={{ title: 'Consultas' }}  
      />
      <Drawer.Screen name="Consultas" component={Consultas} options={{ title: 'Consultas' }} />
=======
        name="MinhasConsultas"
        component={ConsultaStack}
        options={{
          headerShown: false,
        }}
      />
>>>>>>> main
    </Drawer.Navigator>
  );
}