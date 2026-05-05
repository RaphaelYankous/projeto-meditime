import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RedeDeApoioIndex from '../pages/redeDeApoio/RedeDeApoioIndex';
import CadastrarIdoso from '../pages/redeDeApoio/CadastrarIdoso';
import VincularIdoso from '../pages/redeDeApoio/VincularIdoso';
import { TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';

const Stack = createNativeStackNavigator();

export default function RedeDeApoioStack() {
  const { user } = useUser();
  return (
    <Stack.Navigator
      initialRouteName="RedeDeApoioLista"
      screenOptions={({ navigation }) => ({
        headerBackButtonDisplayMode: 'minimal',
      })}
    >
      <Stack.Screen
        name="RedeDeApoioLista"
        component={RedeDeApoioIndex}
        options={({ navigation }) => ({
          title: 'Rede de Apoio',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{
                marginLeft: 4,
                marginRight: 4,
              }}
            >
              <Icon source="menu" size={28} />
            </TouchableOpacity>
          ),

          headerRight: () =>
            user.perfil !== 'idoso' ? (
              <TouchableOpacity
                onPress={() => navigation.navigate('CadastrarIdoso')}
                style={{
                  marginLeft: 4,
                  marginRight: 4,
                }}
              >
                <Icon source="account-plus" size={28} />
              </TouchableOpacity>
            ) : null,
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
