import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Drawer } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';

export default function MenuLateral({ navigation, state }) {
<<<<<<< HEAD
  // Mantém a lógica do grupo para identificar qual aba está ativa
=======
  const { user } = useUser();
>>>>>>> main
  const rotaAtual = state ? state.routeNames[state.index] : '';

  return (
    <View style={styles.container}>
      <Drawer.Section title="MediTime Menu" style={styles.section}>
        <Drawer.Item
          icon="home"
          label="Início"
          active={rotaAtual === 'TelaInicialTemporaria'}
          onPress={() => navigation.navigate('TelaInicialTemporaria')}
        />

    { (user?.perfil === 'idoso' || user?.perfil === 'familiar') && (
      <>
        <Drawer.Item
          icon="account-search"
          label="Buscar Cuidador"
          active={rotaAtual === 'BuscarCuidador'}
          onPress={() => navigation.navigate('BuscarCuidador')}
        />

        <Drawer.Item
          icon="star"
          label="Avaliar Cuidador"
          active={rotaAtual === 'AvaliarCuidador'}
          onPress={() => navigation.navigate('AvaliarCuidador')}
        />
      </>
    )}

<<<<<<< HEAD
        {/* Módulo de Sinais Vitais integrado ao padrão do grupo */}
        <Drawer.Item
          icon="heart-pulse"
          label="Sinais Vitais"
          active={rotaAtual === 'SinaisVitais'}
          onPress={() => navigation.navigate('SinaisVitais')}
        />

=======

        
>>>>>>> main
        <Drawer.Item
          icon="account-group"
          label="Rede de Apoio"
          active={rotaAtual === 'RedeDeApoio'}
          onPress={() => navigation.navigate('RedeDeApoio')}
        />

        <Drawer.Item
          icon="calendar-month"
          label="Minhas Consultas"
          active={rotaAtual === 'MinhasConsultas'}
          onPress={() => navigation.navigate('MinhasConsultas')}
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