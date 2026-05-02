// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';
// import BuscarCuidador from '../pages/BuscarCuidador';
// import AvaliarCuidador from '../pages/AvaliarCuidador';
// import MenuLateral from '../components/MenuLateral';

// const Stack = createNativeStackNavigator();

// export default function Main() {
//   return (
//     <Stack.Navigator
//       initialRouteName="TelaInicialTemporaria"
//       screenOptions={{ header: () => null }}
//     >
//       <Stack.Screen name="TelaInicialTemporaria" component={TelaInicialTemporaria} />
//       <Stack.Screen name="BuscarCuidador" component={BuscarCuidador} />
//       <Stack.Screen name="AvaliarCuidador" component={AvaliarCuidador} />
//       <Stack.Screen name="MenuLateral" component={MenuLateral} />
//     </Stack.Navigator>
//   );
// }

import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaInicialTemporaria from '../pages/TelaInicialTemporaria';
import BuscarCuidador from '../pages/BuscarCuidador';
import AvaliarCuidador from '../pages/AvaliarCuidador';
import MenuLateral from '../components/MenuLateral';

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
        options={{ title: 'Início' }}
      />
      <Drawer.Screen
        name="BuscarCuidador"
        component={BuscarCuidador}
        options={{ title: 'Buscar Cuidador' }}
      />
      <Drawer.Screen
        name="AvaliarCuidador"
        component={AvaliarCuidador}
        options={{ title: 'Avaliar Cuidador' }}
      />
    </Drawer.Navigator>
  );
}
