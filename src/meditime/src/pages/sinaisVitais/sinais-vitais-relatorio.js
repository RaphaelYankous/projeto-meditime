import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';

export default function SinaisVitaisRelatorio({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardText}>Seus dados de saúde aparecerão aqui em breve.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  content: { padding: 20 },
  card: { backgroundColor: '#FFF', padding: 25, borderRadius: 20, elevation: 2 },
  cardText: { color: '#7F8C8D', textAlign: 'center' }
});