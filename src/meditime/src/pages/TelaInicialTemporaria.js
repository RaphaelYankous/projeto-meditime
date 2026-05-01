import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';

export default function TelaInicialTemporaria() {
  const { setSigned, user, setUser } = useUser();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estamos na tela inicial!</Text>
      <Text style={styles.subtitle}>Seja Bem Vindo: {user?.nome}</Text>
      <Button
        mode="contained"
        onPress={() => {
          setUser(''); // Limpa o contexto de usuario ao deslogar
          setSigned(false);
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
