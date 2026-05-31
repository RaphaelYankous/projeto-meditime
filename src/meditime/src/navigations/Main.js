import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import BuscarCuidador from '../pages/BuscarCuidador';
import AvaliarCuidador from '../pages/AvaliarCuidador';
import MenuLateral from '../components/MenuLateral';
import RedeDeApoioStack from './RedeDeApoioStack';
import SinaisVitaisStack from './SinaisVitaisStack';
import CadastrarMedicamento from '../pages/CadastrarMedicamento';
import ConsultaStack from './ConsultaStack';
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';
import ConfigPanico from '../pages/ConfigPanico';
import HomePageIdoso from '../pages/HomePageIdoso';
import AtivacaoPanico from '../pages/AtivacaoPanico';
import HomePageFamiliar from '../pages/HomePageFamiliar';
import HomePageCuidador from '../pages/HomePageCuidador';
import PerfilStack from './PerfilStack';
import { useUser } from '../contexts/UserContext';
import AvisoConsulta from '../pages/AvisoConsulta';
import ConfirmacaoMedicamento from '../pages/ConfirmacaoMedicamento';

const Drawer = createDrawerNavigator();

export default function Main() {
  const { user } = useUser();
  let telaInicial;

  const perfilUsuario = user?.perfil ? String(user.perfil).toLowerCase().trim() : '';

  if (perfilUsuario === 'idoso') {
    telaInicial = 'HomePageIdoso';
  } else if (perfilUsuario === 'familiar') {
    telaInicial = 'HomePageFamiliar';
  } else if (perfilUsuario === 'cuidador') {
    telaInicial = 'HomePageCuidador';
  }

  return (
    <Drawer.Navigator
      initialRouteName={telaInicial}
      drawerContent={(props) => <MenuLateral {...props} />}
    >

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
     <Drawer.Screen
  name="CadastrarMedicamento"
  component={CadastrarMedicamento}
  options={{
    title: 'Medicamentos',
    header: (props) => <CustomHeader {...props} />,
    headerRight: () => <HeaderAvatarButton />,
  }}
/>
      <Drawer.Screen
        name="AvisoConsulta"
        component={AvisoConsulta}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="ConfirmacaoMedicamento"
        component={ConfirmacaoMedicamento}
        options={{
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="HomePageFamiliar"
        component={HomePageFamiliar}
        options={{
          title: 'MediTime',
          header: (props) => <CustomHeader {...props} />,
          headerRight: () => <HeaderAvatarButton />,
        }}
      />
      <Drawer.Screen
        name="HomePageCuidador"
        component={HomePageCuidador}
        options={{
          title: 'MediTime',
          header: (props) => <CustomHeader {...props} />,
          headerRight: () => <HeaderAvatarButton />,
        }}
      />
      <Drawer.Screen
        name="ConfigPanico"
        component={ConfigPanico}
        options={({ route }) => {
          const context = route.params?.context;
          return context === 'onboard'
            ? {
              headerShown: false,
            }
            : {
              title: 'Botão de Pânico',
              header: (props) => <CustomHeader {...props} />,
              headerRight: () => <HeaderAvatarButton />,
            };
        }}
      />
      <Drawer.Screen
        name="HomePageIdoso"
        component={HomePageIdoso}
        options={{
          title: 'MediTime',
          header: (props) => <CustomHeader {...props} />,
          headerRight: () => <HeaderAvatarButton />,
        }}
      />
      <Drawer.Screen
        name="AtivacaoPanico"
        component={AtivacaoPanico}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="PerfilStack"
        component={PerfilStack}
        options={{ headerShown: false }}
      />
    </Drawer.Navigator>
  );
}