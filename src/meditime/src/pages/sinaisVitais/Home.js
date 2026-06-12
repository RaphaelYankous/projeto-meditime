import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';


const ActionButton = ({ title, subtitle, emoji, iconBg, onPress }) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.actionIconContainer, { backgroundColor: iconBg }]}>
      <Text style={styles.emojiIcon}>{emoji}</Text>
    </View>
    <View style={styles.actionTextContent}>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSubtitle}>{subtitle}</Text>
    </View>
    <Text style={styles.chevron}>➔</Text>
  </TouchableOpacity>
);

export default function MedTimeHome() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.greetingSection}>
          <Text style={styles.greetingSubtitle}>Olá,</Text>
          <Text style={styles.greetingTitle}>Sr. Jose 👋</Text>
        </View>

        <ActionButton 
          title="Registrar Sinais" 
          subtitle="Pressão e Glicose" 
          emoji="🩺" 
          iconBg="rgba(0, 188, 212, 0.12)"
          onPress={() => navigation.navigate('RegistrarSinais')} 
        />

        <ActionButton 
          title="Relatórios" 
          subtitle="Histórico mensal" 
          emoji="📊" 
          iconBg="rgba(103, 58, 183, 0.12)"
          onPress={() => navigation.navigate('RelatoriosSinais')} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  scrollContent: { padding: 25, flexGrow: 1 },
  greetingSection: { marginBottom: 30 },
  greetingSubtitle: { color: '#7F8C8D', fontSize: 18 },
  greetingTitle: { color: '#1A1A1A', fontSize: 36, fontWeight: '800' },
  actionButton: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  actionIconContainer: { width: 60, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  emojiIcon: { fontSize: 26 },
  actionTextContent: { flex: 1, marginLeft: 18 },
  actionTitle: { color: '#1A1A1A', fontSize: 18, fontWeight: '700' },
  actionSubtitle: { color: '#95A5A6', fontSize: 14 },
  chevron: { color: '#C7C7CC', fontSize: 18, fontWeight: 'bold' }
});