import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Drawer } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';

export default function MenuLateral({ navigation, state }) {
  const { user } = useUser();
  const rotaAtual = state ? state.routeNames[state.index] : '';

  const PerfilCuidador = user?.perfil === 'cuidador' || user?.perfil === 'familiar';

  return (
    <View style={styles.container}>
      <Drawer.Section title="MediTime Menu" style={styles.section}>
        <Drawer.Item
          icon="home"
          label="Início"
          active={rotaAtual === 'TelaInicialTemporaria'}
          onPress={() => navigation.navigate('TelaInicialTemporaria')}
        />

        {PerfilCuidador ? (
          <Drawer.Item
            icon="account-search"
            label="Buscar Cuidador"
            active={rotaAtual === 'BuscarCuidador'}
            onPress={() => navigation.navigate('BuscarCuidador')}
          />
        ) : null}

        <Drawer.Item
          icon="star"
          label="Avaliar Cuidador"
          active={rotaAtual === 'AvaliarCuidador'}
          onPress={() => navigation.navigate('AvaliarCuidador')}
        />

        <Drawer.Item
          icon="account-group"
          label="Rede de Apoio"
          active={rotaAtual === 'RedeDeApoio'}
          onPress={() => navigation.navigate('RedeDeApoio')}
        />

        <Drawer.Item
          icon="calendar-plus"
          label="Consultas"
          active={rotaAtual === 'Consultas'}
          onPress={() => navigation.navigate('Consultas')}
        />
      </Drawer.Section>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  section: {
    paddingHorizontal: 10,
  },
});