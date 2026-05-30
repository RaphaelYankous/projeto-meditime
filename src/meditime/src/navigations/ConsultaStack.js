import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MinhasConsultas from '../pages/MinhasConsultas';
import NovaConsulta from '../pages/NovaConsulta';
import EditarConsulta from '../pages/EditarConsulta';
import CustomHeader from '../components/CustomHeader';
import HeaderRightButton from '../components/HeaderRightButton';

const Stack = createNativeStackNavigator();

export default function ConsultaStack() {
  return (
    <Stack.Navigator
      initialRouteName="MinhasConsultas"
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
      }}
    >
      <Stack.Screen
        name="MinhasConsultas"
        component={MinhasConsultas}
        options={({ navigation }) => ({
          title: 'Minhas Consultas',
          headerRight: () => (
            <HeaderRightButton telaDestino="NovaConsulta" icone="plus" navigation={navigation} />
          ),
        })}
      />
      <Stack.Screen
        name="NovaConsulta"
        component={NovaConsulta}
        options={{
          title: 'Nova Consulta',
        }}
      />
        <Stack.Screen
        name="EditarConsulta"
        component={EditarConsulta}
        options={{ title: 'Editar Consulta' }}
      />
    </Stack.Navigator>
  );
}
