import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BuscarCuidador() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela de Busca!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
