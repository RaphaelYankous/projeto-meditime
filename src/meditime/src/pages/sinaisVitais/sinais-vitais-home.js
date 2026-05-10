import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const ActionButton = ({ title, subtitle, icon, iconColor, iconBg, onPress }) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress}>
    <View style={[styles.actionIconContainer, { backgroundColor: iconBg }]}>
      <MaterialCommunityIcons name={icon} size={28} color={iconColor} />
    </View>
    <View style={styles.actionTextContent}>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSubtitle}>{subtitle}</Text>
    </View>
    <Feather name="chevron-right" size={22} color="#C7C7CC" />
  </TouchableOpacity>
);

export default function MedTimeHome({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.greetingSection}>
          <Text style={styles.greetingSubtitle}>Olá,</Text>
          <Text style={styles.greetingTitle}>Sr. José 👋</Text>
        </View>
        <ActionButton 
          title="Registrar Sinais" 
          subtitle="Pressão e Glicose" 
          icon="plus-circle" iconColor="#00BCD4" iconBg="rgba(0, 188, 212, 0.12)"
          onPress={() => navigation.navigate('RegistrarSinais')} 
        />
        <ActionButton 
          title="Relatórios" 
          subtitle="Histórico mensal" 
          icon="chart-line" iconColor="#673AB7" iconBg="rgba(103, 58, 183, 0.12)"
          onPress={() => navigation.navigate('RelatoriosSinais')} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  scrollContent: { padding: 25 },
  greetingSection: { marginBottom: 30 },
  greetingSubtitle: { color: '#7F8C8D', fontSize: 18 },
  greetingTitle: { color: '#1A1A1A', fontSize: 36, fontWeight: '800' },
  actionButton: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 16, elevation: 3 },
  actionIconContainer: { width: 60, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  actionTextContent: { flex: 1, marginLeft: 18 },
  actionTitle: { color: '#1A1A1A', fontSize: 18, fontWeight: '700' },
  actionSubtitle: { color: '#95A5A6', fontSize: 14 },
});