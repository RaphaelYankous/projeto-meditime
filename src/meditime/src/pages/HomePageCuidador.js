import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useUser } from '../contexts/UserContext';
import { useFocusEffect } from '@react-navigation/native';
import API from '../services/webapi.services';
import { BASE_URL } from '../services/urls';

export default function HomePageCuidador({ navigation }) {
  const { user } = useUser();
  const [idoso, setIdoso] = useState(null);
  const [familiar, setFamiliar] = useState(null);
  const [tarefas, setTarefas] = useState([]);
  const [status, setStatus] = useState({
    mensagem: 'Buscando dados...',
    ultimaAtualizacao: 'Aguarde um momento',
    dosesHoje: '0%',
    proximaDose: '--:--',
    corBorda: '#94a3b8',
    corIcone: '#94a3b8',
    icone: 'sync',
  });

  const carregarDadosDoIdoso = async () => {
    try {
      const redeResp = await API.get(`${BASE_URL}/redeDeApoio?cuidadorId=${user.id}`);
      if (redeResp.data && redeResp.data.length > 0) {
        const idosoId = redeResp.data[0].idosoId;

        const idosoResp = await API.get(`${BASE_URL}/users/${idosoId}`);
        setIdoso(idosoResp.data);

        const redeCompletaResp = await API.get(`${BASE_URL}/redeDeApoio?idosoId=${idosoId}`);
        const vinculoFamiliar = redeCompletaResp.data.find(item => item.familiarId);
        if (vinculoFamiliar) {
          const familiarResp = await API.get(`${BASE_URL}/users/${vinculoFamiliar.familiarId}`);
          setFamiliar(familiarResp.data);
        }

        const medsResp = await API.get(`${BASE_URL}/medicamentos?userId=${idosoId}`);
        const medicamentos = medsResp.data;

        const listaComTimestamps = medicamentos.map(med => {
          let timestampDose = med.proximoTimestamp || new Date().setHours(...(med.horario || "00:00").split(':').map(Number), 0, 0);
          return { ...med, timestampReal: timestampDose };
        }).sort((a, b) => a.timestampReal - b.timestampReal);

        const proximoMedicamento = listaComTimestamps[0];
        const dataHoje = new Date().toLocaleDateString('pt-BR');
        const tomadosHoje = medicamentos.filter(med => med.ultimaDoseTomada === dataHoje);
        const porcentagem = medicamentos.length > 0 ? Math.round((tomadosHoje.length / medicamentos.length) * 100) : 0;

        const pendentesHoje = medicamentos
          .filter(med => med.ultimaDoseTomada !== dataHoje)
          .map(med => ({
            id: med.id,
            titulo: `Dar remédio às ${med.proximoHorario || med.horario}`,
            descricao: `${med.nome} ${med.dosagem}mg`,
            icone: 'medication',
            corFundo: '#fee2e2',
            corTexto: '#7f1d1d',
            medicamentoReal: med
          }));

        setTarefas(pendentesHoje);

        if (!proximoMedicamento) {
          setStatus({ mensagem: `${idosoResp.data.nome} sem remédios`, ultimaAtualizacao: 'Nenhum tratamento', dosesHoje: '0%', proximaDose: '--:--', corBorda: '#e2e8f0', corIcone: '#94a3b8', icone: 'info' });
        } else {
          const agora = new Date().getTime();
          const fimDeHoje = new Date().setHours(23, 59, 59, 999);

          if (proximoMedicamento.timestampReal > fimDeHoje) {
            setStatus({ mensagem: `${idosoResp.data.nome} está bem`, ultimaAtualizacao: 'Todas as doses dadas', dosesHoje: `${porcentagem}%`, proximaDose: 'Amanhã', corBorda: '#22c55e', corIcone: '#22c55e', icone: 'check-circle' });
          } else if (agora > proximoMedicamento.timestampReal) {
            setStatus({ mensagem: 'Atenção: Atrasado!', ultimaAtualizacao: `Remédio ${proximoMedicamento.nome} atrasado`, dosesHoje: `${porcentagem}%`, proximaDose: proximoMedicamento.proximoHorario || proximoMedicamento.horario, corBorda: '#ef4444', corIcone: '#ef4444', icone: 'warning' });
          } else {
            setStatus({ mensagem: `${idosoResp.data.nome} está bem`, ultimaAtualizacao: 'Nenhum atraso no plantão', dosesHoje: `${porcentagem}%`, proximaDose: proximoMedicamento.proximoHorario || proximoMedicamento.horario, corBorda: '#2e9cdc', corIcone: '#2e9cdc', icone: 'check-circle' });
          }
        }
      } else {
        setStatus({ mensagem: 'Sem paciente', ultimaAtualizacao: 'Você não está vinculado', dosesHoje: '0%', proximaDose: '--:--', corBorda: '#e2e8f0', corIcone: '#94a3b8', icone: 'person-off' });
      }
    } catch (error) { console.error(error); }
  };

  useFocusEffect(
    useCallback(() => {
      if (user && user.id) carregarDadosDoIdoso();
    }, [user])
  );

  const handleConfirmar = async (tarefa) => {
    const med = tarefa.medicamentoReal;
    const textoFrequencia = med.frequencia || "";
    const numerosExtraidos = textoFrequencia.match(/\d+/);
    const intervaloHoras = numerosExtraidos ? parseInt(numerosExtraidos[0], 10) : 24;

    const dataFutura = new Date();
    dataFutura.setHours(dataFutura.getHours() + intervaloHoras);

    const novoHorario = `${String(dataFutura.getHours()).padStart(2, '0')}:${String(dataFutura.getMinutes()).padStart(2, '0')}`;
    const novoTimestamp = dataFutura.getTime();
    const dataHoje = new Date().toLocaleDateString('pt-BR');

    try {
      await API.patch(`${BASE_URL}/medicamentos/${med.id}`, {
        proximoHorario: novoHorario,
        proximoTimestamp: novoTimestamp,
        ultimaDoseTomada: dataHoje
      });

      Alert.alert('Pronto!', `Você confirmou a dose de ${med.nome}.`);
      carregarDadosDoIdoso();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível confirmar a tarefa.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        <View style={styles.welcomeSection}>
          <Text style={styles.greetingTitle}>Olá, {user?.nome || 'Cuidador'}</Text>
          <Text style={styles.greetingSubtitle}>Acompanhamento de plantão</Text>
        </View>

        <View style={[styles.vitalityCard, { borderColor: status.corBorda }]}>
          <View style={[styles.vitalityIconWrapper, { backgroundColor: status.corIcone }]}>
            <MaterialIcons name={status.icone} size={40} color="#ffffff" />
          </View>
          <View style={styles.vitalityTextWrapper}>
            <Text style={styles.vitalityTitle}>{status.mensagem}</Text>
            <View style={styles.updateWrapper}>
              <MaterialIcons name="schedule" size={14} color="#475569" />
              <Text style={styles.vitalitySubtitle}>{status.ultimaAtualizacao}</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIconBox, { backgroundColor: '#cae6ff' }]}>
              <MaterialIcons name="medication" size={32} color="#2e9cdc" />
            </View>
            <Text style={styles.statValue}>{status.dosesHoje}</Text>
            <Text style={styles.statLabel}>Doses Dadas</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconBox, { backgroundColor: '#f1f5f9' }]}>
              <MaterialIcons name="hourglass-bottom" size={32} color="#475569" />
            </View>
            <Text style={styles.statValue}>{status.proximaDose}</Text>
            <Text style={styles.statLabel}>Próxima Dose</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Próximas Tarefas</Text>
          <View style={styles.taskList}>
            {tarefas.length === 0 ? (
              <Text style={{ color: '#64748b' }}>Todas as tarefas de medicação de hoje foram concluídas!</Text>
            ) : (
              tarefas.map((tarefa) => (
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
                    onPress={() => handleConfirmar(tarefa)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.btnConfirmarText}>Confirmar</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.sidebar}>
          <View style={styles.patientCard}>
            <View style={styles.patientHeaderColor} />
            <View style={styles.avatarCircle}>
              <MaterialIcons name="elderly" size={40} color="#94a3b8" />
            </View>
            <View style={styles.patientDetails}>
              <Text style={styles.patientName}>{idoso ? idoso.nome : 'Buscando...'}</Text>
              <Text style={styles.patientType}>Paciente Atual</Text>
            </View>
          </View>

          <View style={styles.alertContainer}>
            <View style={styles.alertHeader}>
              <MaterialIcons name="family-restroom" size={24} color="#001e30" />
              <Text style={styles.alertTitle}>Familiar Responsável</Text>
            </View>
            <View style={styles.alertMessage}>
              <Text style={styles.alertMsgTitle}>{familiar ? familiar.nome : 'Sem Vínculo'}</Text>
              <Text style={styles.alertMsgText}>
                Em caso de emergência ou dúvidas sobre as medicações de hoje, entre em contato direto pelo chat ou chamada.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f8' },
  content: { padding: 24, paddingBottom: 40, gap: 24 },
  welcomeSection: { marginBottom: -8 },
  greetingTitle: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  greetingSubtitle: { fontSize: 16, color: '#475569', marginTop: 4 },

  vitalityCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 3, padding: 24, flexDirection: 'row', alignItems: 'center', gap: 16, elevation: 4 },
  vitalityIconWrapper: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  vitalityTextWrapper: { flex: 1 },
  vitalityTitle: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  updateWrapper: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  vitalitySubtitle: { fontSize: 15, color: '#475569', fontWeight: '500' },

  statsGrid: { flexDirection: 'row', gap: 16, marginBottom: 8 },
  statCard: { flex: 1, backgroundColor: '#ffffff', borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0', elevation: 2 },
  statIconBox: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  statValue: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
  statLabel: { fontSize: 14, fontWeight: '500', color: '#475569', marginTop: 4 },

  section: { gap: 16 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
  taskList: { gap: 12 },
  taskCard: { backgroundColor: '#ffffff', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', elevation: 2 },
  taskInfo: { flexDirection: 'row', alignItems: 'center', gap: 16, flex: 1 },
  iconBox: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  taskTextData: { flex: 1 },
  taskTitle: { fontSize: 17, fontWeight: 'bold', color: '#0f172a' },
  taskDesc: { fontSize: 14, color: '#475569', marginTop: 4 },
  btnConfirmar: { backgroundColor: '#22c55e', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },
  btnConfirmarText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },

  sidebar: { gap: 24 },
  patientCard: { backgroundColor: '#ffffff', borderRadius: 16, borderTopWidth: 4, borderTopColor: '#2e9cdc', elevation: 3, overflow: 'hidden' },
  patientHeaderColor: { height: 90, backgroundColor: '#d0eaff' },
  avatarCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#e2e8f0', borderWidth: 4, borderColor: '#ffffff', position: 'absolute', top: 55, left: 24, justifyContent: 'center', alignItems: 'center', elevation: 4 },
  patientDetails: { paddingTop: 45, paddingBottom: 24, paddingHorizontal: 24 },
  patientName: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
  patientType: { fontSize: 14, color: '#475569', marginTop: 4, marginBottom: 20 },
  btnProntuario: { backgroundColor: '#ebeef4', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, borderRadius: 12, gap: 8 },
  btnProntuarioText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },

  alertContainer: { backgroundColor: '#ffffff', borderRadius: 16, padding: 24, elevation: 2 },
  alertHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  alertTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f172a' },
  alertMessage: { backgroundColor: '#d0eaff', padding: 16, borderRadius: 12 },
  alertMsgTitle: { fontWeight: 'bold', color: '#001e30', fontSize: 15 },
  alertMsgText: { color: '#001e30', fontSize: 14, marginTop: 4 },
});