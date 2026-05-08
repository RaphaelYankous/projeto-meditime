import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RedeDeApoioIndex from '../pages/redeDeApoio/RedeDeApoioIndex';
import CadastrarIdoso from '../pages/redeDeApoio/CadastrarIdoso';
import VincularIdoso from '../pages/redeDeApoio/VincularIdoso';
import { useUser } from '../contexts/UserContext';
import CustomHeader from '../components/CustomHeader';
import HeaderAvatarButton from '../components/HeaderAvatarButton';
import HeaderRightButton from '../components/HeaderRightButton';

const Stack = createNativeStackNavigator();

export default function RedeDeApoioStack() {
  const { user } = useUser();
  return (
    <Stack.Navigator
      initialRouteName="RedeDeApoioIndex"
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
      }}
    >
      <Stack.Screen
        name="RedeDeApoioIndex"
        component={RedeDeApoioIndex}
        options={({ navigation }) => ({
          title: 'Rede de Apoio',
          headerRight: () =>
            user.perfil !== 'idoso' ? (
              <HeaderRightButton
                telaDestino="VincularIdoso"
                icone="account-plus"
                navigation={navigation}
              />
            ) : (
              <HeaderAvatarButton />
            ),
        })}
      />
      <Stack.Screen
        name="VincularIdoso"
        component={VincularIdoso}
        options={{
          title: 'Vincular Idoso',
        }}
      />
      <Stack.Screen
        name="CadastrarIdoso"
        component={CadastrarIdoso}
        options={{
          title: 'Cadastrar Idoso',
        }}
      />
    </Stack.Navigator>
  );
}
