import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AvaliarCuidador() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Avalie o cuidador!!</Text>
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
});
