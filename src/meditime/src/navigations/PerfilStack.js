import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MeuPerfil from '../pages/perfil/MeuPerfil';
import EditarPerfil from '../pages/perfil/EditarPerfil';
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';

const Stack = createNativeStackNavigator();

export default function PerfilStack() {
  return (
    <Stack.Navigator
      initialRouteName="MeuPerfil"
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
        headerRight: () => <HeaderAvatarButton />,
      }}
    >
      <Stack.Screen
        name="MeuPerfil"
        component={MeuPerfil}
      />
      <Stack.Screen
        name="EditarPerfil"
        component={EditarPerfil}
        options={{
          title: 'Editar Perfil',
        }}
      />
    </Stack.Navigator>
  );
}
