import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Drawer } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';
import { Button } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MenuLateral({ navigation, state }) {
  const { user, setUser, setSigned } = useUser();
  const rotaAtual = state ? state.routeNames[state.index] : '';
  const perfilFormatado = user?.perfil.charAt(0).toUpperCase() + user?.perfil.slice(1);
  const telaInicial = `HomePage${perfilFormatado}`;

  return (
    <View style={styles.container}>
      <Drawer.Section title="MediTime Menu" style={styles.section}>
        <Drawer.Item
          icon="home"
          label="Início"
          active={rotaAtual === telaInicial}
          onPress={() => navigation.navigate(telaInicial)}
        />
        {(user?.perfil === 'idoso' || user?.perfil === 'familiar') && (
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

        <Drawer.Item
          icon="heart-pulse"
          label="Sinais Vitais"
          active={rotaAtual === 'SinaisVitais'}
          onPress={() => navigation.navigate('SinaisVitais')}
        />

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
        <Drawer.Item
          icon="medical-bag"
          label="Cadastrar Medicamento"
          active={rotaAtual === 'CadastrarMedicamento'}
          onPress={() => navigation.navigate('CadastrarMedicamento')}
        />
        <Drawer.Item
          icon="account-group"
          label="Meu Perfil"
          active={rotaAtual === 'PerfilStack'}
          onPress={() => navigation.navigate('PerfilStack', { screen: 'MeuPerfil' })}
        />
        {user?.perfil === 'idoso' && (
          <Drawer.Item
            icon="alert-box"
            label="Editar Botão de pânico"
            active={rotaAtual === 'ConfigPanico'}
            onPress={() => navigation.navigate('ConfigPanico', { contexto: 'editarPerfil' })}
          />
        )}
      </Drawer.Section>
      <Button
        mode="contained"
        onPress={async () => {
          setUser(''); // Limpa o contexto de usuario ao deslogar
          setSigned(false);
          await AsyncStorage.removeItem('@TOKEN_KEY');
        }}
      >
        Sair
      </Button>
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
