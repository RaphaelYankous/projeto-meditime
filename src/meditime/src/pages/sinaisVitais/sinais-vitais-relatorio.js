import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function SinaisVitaisRelatorio({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color="#00838F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Relatórios</Text>
      </View>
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
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#00838F', marginLeft: 15 },
  backButton: { padding: 8, borderRadius: 12, backgroundColor: '#F0F9FA' },
  content: { padding: 20 },
  card: { backgroundColor: '#FFF', padding: 25, borderRadius: 20, elevation: 2 },
  cardText: { color: '#7F8C8D', textAlign: 'center' }
});