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

export default function HomePageCuidador({ navigation }) {
  const { user } = useUser();

  const plantao = {
    paciente: 'Sr. José Silva',
    tipo: 'Paciente Diário',
    horasRestantes: '04:30',
  };

  const tarefas = [
    {
      id: 1,
      titulo: 'Dar remédio das 12:00',
      descricao: 'Losartana 50mg',
      icone: 'medication',
      corFundo: '#fee2e2',
      corTexto: '#7f1d1d',
    },
    {
      id: 2,
      titulo: 'Trocar curativo',
      descricao: 'Perna direita',
      icone: 'healing',
      corFundo: '#d0eaff',
      corTexto: '#001e30',
    },
    {
      id: 3,
      titulo: 'Medir pressão',
      descricao: 'Anotar no diário',
      icone: 'favorite',
      corFundo: '#ebeef4',
      corTexto: '#0f172a',
    },
  ];

  const handleConfirmar = (id) => {
    console.log(`Tarefa ${id} confirmada pelo cuidador.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeSection}>
          <Text style={styles.greetingTitle}>Olá, {user?.nome || 'Cuidador'}</Text>
          <Text style={styles.greetingSubtitle}>Acompanhamento de plantão</Text>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroTitle}>Seu Plantão Hoje</Text>
            <Text style={styles.heroSubtitle}>Sr. José</Text>
          </View>
          <View style={styles.timerBox}>
            <Text style={styles.timerNumber}>{plantao.horasRestantes}</Text>
            <Text style={styles.timerLabel}>Horas Restantes</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Próximas Tarefas</Text>
          <View style={styles.taskList}>
            {tarefas.map((tarefa) => (
              <View key={tarefa.id} style={styles.taskCard}>
                <View style={styles.taskInfo}>
                  <View style={[styles.iconBox, { backgroundColor: tarefa.corFundo }]}>
                    <MaterialIcons name={tarefa.icone} size={28} color={tarefa.corTexto} />
                  </View>
                  <View style={styles.taskTextData}>
                    <Text style={styles.taskTitle}>{tarefa.titulo}</Text>
                    <Text style={styles.taskDesc}>{tarefa.descricao}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.btnConfirmar}
                  onPress={() => handleConfirmar(tarefa.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.btnConfirmarText}>Confirmar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sidebar}>
          <View style={styles.patientCard}>
            <View style={styles.patientHeaderColor} />
            <View style={styles.avatarCircle}>
              <MaterialIcons name="elderly" size={40} color="#94a3b8" />
            </View>
            <View style={styles.patientDetails}>
              <Text style={styles.patientName}>{plantao.paciente}</Text>
              <Text style={styles.patientType}>{plantao.tipo}</Text>

              <TouchableOpacity style={styles.btnProntuario} activeOpacity={0.8}>
                <MaterialIcons name="folder-open" size={22} color="#0f172a" />
                <Text style={styles.btnProntuarioText}>Acessar Prontuário</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.alertContainer}>
            <View style={styles.alertHeader}>
              <MaterialIcons name="warning" size={24} color="#ef4444" />
              <Text style={styles.alertTitle}>Alertas & Avisos</Text>
            </View>
            <View style={styles.alertMessage}>
              <Text style={styles.alertMsgTitle}>Aviso da Família</Text>
              <Text style={styles.alertMsgText}>
                Hoje o almoço será servido às 13h excepcionalmente.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  content: {
    padding: 24,
    paddingBottom: 40,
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

  heroCard: {
    backgroundColor: '#d0eaff',
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 3,
  },
  heroTextContainer: { flex: 1 },
  heroTitle: { fontSize: 26, fontWeight: 'bold', color: '#001e30', marginBottom: 4 },
  heroSubtitle: { fontSize: 22, fontWeight: '500', color: '#001e30', opacity: 0.9 },
  timerBox: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    minWidth: 110,
    elevation: 2,
  },
  timerNumber: { fontSize: 30, fontWeight: '900', color: '#2e9cdc' },
  timerLabel: { fontSize: 12, fontWeight: '600', color: '#2e9cdc', marginTop: 4 },

  section: { gap: 16 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
  taskList: { gap: 12 },
  taskCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  taskInfo: { flexDirection: 'row', alignItems: 'center', gap: 16, flex: 1 },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskTextData: { flex: 1 },
  taskTitle: { fontSize: 17, fontWeight: 'bold', color: '#0f172a' },
  taskDesc: { fontSize: 14, color: '#475569', marginTop: 4 },
  btnConfirmar: {
    backgroundColor: '#22c55e',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  btnConfirmarText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },

  sidebar: { gap: 24 },
  patientCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderTopWidth: 4,
    borderTopColor: '#2e9cdc',
    elevation: 3,
    overflow: 'hidden',
  },
  patientHeaderColor: { height: 90, backgroundColor: '#d0eaff' },
  avatarCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#e2e8f0',
    borderWidth: 4,
    borderColor: '#ffffff',
    position: 'absolute',
    top: 55,
    left: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  patientDetails: { paddingTop: 45, paddingBottom: 24, paddingHorizontal: 24 },
  patientName: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
  patientType: { fontSize: 14, color: '#475569', marginTop: 4, marginBottom: 20 },
  btnProntuario: {
    backgroundColor: '#ebeef4',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  btnProntuarioText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },

  alertContainer: { backgroundColor: '#ffffff', borderRadius: 16, padding: 24, elevation: 2 },
  alertHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  alertTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f172a' },
  alertMessage: { backgroundColor: '#fee2e2', padding: 16, borderRadius: 12 },
  alertMsgTitle: { fontWeight: 'bold', color: '#7f1d1d', fontSize: 15 },
  alertMsgText: { color: '#7f1d1d', fontSize: 14, marginTop: 4 },
});
