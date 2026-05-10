import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useUser } from '../contexts/UserContext';

export default function HomePageFamiliar({ navigation }) {
  const { name } = useUser();

  const status = {
    mensagem: 'Sr. José está bem',
    ultimaAtualizacao: 'Última atualização agora',
    dosesHoje: '100%',
    proximaDose: '14:00',
  };

  const atividades = [
    {
      id: 1,
      titulo: 'Remédio Losartana tomado',
      horario: 'Hoje às 08:00',
      icone: 'check',
      corFundo: '#dcfce7', // tertiary-container
      corTexto: '#14532d', // on-tertiary-container
    },
    {
      id: 2,
      titulo: 'Pressão arterial medida: 120/80',
      horario: 'Hoje às 07:30',
      icone: 'monitor-heart',
      corFundo: '#f1f5f9', // surface-variant
      corTexto: '#475569', // secondary
    },
  ];

  const cuidador = {
    nome: 'Sarah Jenkins',
    cargo: 'Cuidadora Atual',
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>
        
        {/* Saudação (Opcional, mas amigável) */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greetingTitle}>Olá, {name || 'Familiar'}</Text>
          <Text style={styles.greetingSubtitle}>Acompanhamento em tempo real</Text>
        </View>

        {/* 2. Status Header (Vitality Card) */}
        <View style={styles.vitalityCard}>
          <View style={styles.vitalityIconWrapper}>
            <MaterialIcons name="check-circle" size={40} color="#ffffff" />
          </View>
          <View style={styles.vitalityTextWrapper}>
            <Text style={styles.vitalityTitle}>{status.mensagem}</Text>
            <View style={styles.updateWrapper}>
              <MaterialIcons name="schedule" size={14} color="#475569" />
              <Text style={styles.vitalitySubtitle}>{status.ultimaAtualizacao}</Text>
            </View>
          </View>
        </View>

        {/* 3. Quick Stats (Grid) */}
        <View style={styles.statsGrid}>
          {/* Card 1: Doses */}
          <View style={styles.statCard}>
            <View style={[styles.statIconBox, { backgroundColor: '#cae6ff' }]}>
              <MaterialIcons name="medication" size={32} color="#2e9cdc" />
            </View>
            <Text style={styles.statValue}>{status.dosesHoje}</Text>
            <Text style={styles.statLabel}>Doses de Hoje</Text>
          </View>
          
          {/* Card 2: Próxima Dose */}
          <View style={styles.statCard}>
            <View style={[styles.statIconBox, { backgroundColor: '#f1f5f9' }]}>
              <MaterialIcons name="hourglass-bottom" size={32} color="#475569" />
            </View>
            <Text style={styles.statValue}>{status.proximaDose}</Text>
            <Text style={styles.statLabel}>Próxima Dose</Text>
          </View>
        </View>

        {/* 4. Activity Feed */}
        <View style={styles.feedSection}>
          <Text style={styles.sectionTitle}>Atividade Recente</Text>
          <View style={styles.feedList}>
            {atividades.map((item) => (
              <View key={item.id} style={styles.feedItem}>
                <View style={[styles.feedIconBox, { backgroundColor: item.corFundo }]}>
                  <MaterialIcons name={item.icone} size={24} color={item.corTexto} />
                </View>
                <View style={styles.feedTextData}>
                  <Text style={styles.feedTitle}>{item.titulo}</Text>
                  <Text style={styles.feedTime}>{item.horario}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 5. Caregiver Section */}
        <View style={styles.caregiverCard}>
          <View style={styles.caregiverInfo}>
            <View style={styles.caregiverAvatar}>
               <MaterialIcons name="person" size={36} color="#94a3b8" />
            </View>
            <View style={styles.caregiverTextData}>
              <Text style={styles.caregiverRole}>{cuidador.cargo}</Text>
              <Text style={styles.caregiverName}>{cuidador.nome}</Text>
            </View>
          </View>
          <View style={styles.caregiverActions}>
            <TouchableOpacity style={styles.btnChat} activeOpacity={0.8}>
              <MaterialIcons name="chat" size={24} color="#001e30" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnCall} activeOpacity={0.8}>
              <MaterialIcons name="call" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

      {/* 6. Botão SOS Flutuante */}
      <TouchableOpacity
        style={styles.panicBtn}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('AtivacaoPanico')}
      >
        <MaterialIcons name="emergency" size={36} color="#ffffff" />
        <Text style={styles.panicBtnText}>SOS</Text>
      </TouchableOpacity>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  mainContent: {
    padding: 24,
    paddingBottom: 120, // Espaço extra para o botão flutuante não sobrepor o último card
    gap: 24,
  },
  welcomeSection: {
    marginBottom: -8,
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  greetingSubtitle: {
    fontSize: 16,
    color: '#475569',
    marginTop: 4,
  },

  // 1. Vitality Card
  vitalityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#22c55e', // tertiary do seu tailwind
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    elevation: 4,
  },
  vitalityIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  vitalityTextWrapper: {
    flex: 1,
  },
  vitalityTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  updateWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  vitalitySubtitle: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },

  // 2. Stats Grid
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 2,
  },
  statIconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
    marginTop: 4,
  },

  // 3. Activity Feed
  feedSection: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  feedList: {
    gap: 12,
  },
  feedItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  feedIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  feedTextData: {
    flex: 1,
  },
  feedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  feedTime: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },

  // 4. Caregiver Section
  caregiverCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2e9cdc', // primary
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  caregiverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  caregiverAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  caregiverRole: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
  },
  caregiverName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  caregiverActions: {
    flexDirection: 'row',
    gap: 8,
  },
  btnChat: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#d0eaff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnCall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2e9cdc',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // 5. Botão SOS Flutuante
  panicBtn: {
    position: 'absolute',
    bottom: 32, // Distância do fundo
    right: 24,  // Distância da direita
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ef4444', // error do tailwind
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#ffffff',
    elevation: 8,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  panicBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
    letterSpacing: 1,
  },
});