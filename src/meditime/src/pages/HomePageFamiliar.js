import React, { useState, useCallback } from 'react';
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
import { useFocusEffect } from '@react-navigation/native';
import API from '../services/webapi.services';
import { BASE_URL } from '../services/urls';

export default function HomePageFamiliar({ navigation }) {
  const { user } = useUser();
  const [idoso, setIdoso] = useState(null);
  const [cuidador, setCuidador] = useState(null);

  const [status, setStatus] = useState({
    mensagem: 'Buscando dados...',
    ultimaAtualizacao: 'Aguarde um momento',
    dosesHoje: '0%',
    proximaDose: '--:--',
    corBorda: '#94a3b8',
    corIcone: '#94a3b8',
    icone: 'sync',
  });

  const [atividades, setAtividades] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const carregarDadosDoIdoso = async () => {
        try {
          const redeResp = await API.get(`${BASE_URL}/redeDeApoio?familiarId=${user.id}`);
          if (redeResp.data && redeResp.data.length > 0) {
            const idosoId = redeResp.data[0].idosoId;

            const idosoResp = await API.get(`${BASE_URL}/users/${idosoId}`);
            setIdoso(idosoResp.data);

            const redeCompletaResp = await API.get(`${BASE_URL}/redeDeApoio?idosoId=${idosoId}`);
            const vinculoCuidador = redeCompletaResp.data.find(item => item.cuidadorId);

            if (vinculoCuidador) {
              const cuidadorResp = await API.get(`${BASE_URL}/users/${vinculoCuidador.cuidadorId}`);
              setCuidador(cuidadorResp.data);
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

            const historico = tomadosHoje.map(med => ({
              id: med.id, titulo: `Remédio ${med.nome} tomado`, horario: `Dose concluída hoje`, icone: 'check', corFundo: '#dcfce7', corTexto: '#14532d'
            }));
            setAtividades(historico);

            if (!proximoMedicamento) {
              setStatus({ mensagem: `${idosoResp.data.nome} sem remédios`, ultimaAtualizacao: 'Nenhum tratamento', dosesHoje: '0%', proximaDose: '--:--', corBorda: '#e2e8f0', corIcone: '#94a3b8', icone: 'info' });
            } else {
              const agora = new Date().getTime();
              const fimDeHoje = new Date().setHours(23, 59, 59, 999);

              if (proximoMedicamento.timestampReal > fimDeHoje) {
                setStatus({ mensagem: `${idosoResp.data.nome} está bem`, ultimaAtualizacao: 'Todos os remédios tomados', dosesHoje: `${porcentagem}%`, proximaDose: 'Amanhã', corBorda: '#22c55e', corIcone: '#22c55e', icone: 'check-circle' });
              } else if (agora > proximoMedicamento.timestampReal) {
                setStatus({ mensagem: 'Atenção: Atrasado!', ultimaAtualizacao: `Remédio ${proximoMedicamento.nome} atrasado`, dosesHoje: `${porcentagem}%`, proximaDose: proximoMedicamento.proximoHorario || proximoMedicamento.horario, corBorda: '#ef4444', corIcone: '#ef4444', icone: 'warning' });
              } else {
                setStatus({ mensagem: `${idosoResp.data.nome} está bem`, ultimaAtualizacao: 'Última atualização agora', dosesHoje: `${porcentagem}%`, proximaDose: proximoMedicamento.proximoHorario || proximoMedicamento.horario, corBorda: '#2e9cdc', corIcone: '#2e9cdc', icone: 'check-circle' });
              }
            }
          } else {
            setStatus({ mensagem: 'Sem vínculo', ultimaAtualizacao: 'Adicione um paciente', dosesHoje: '0%', proximaDose: '--:--', corBorda: '#e2e8f0', corIcone: '#94a3b8', icone: 'person-off' });
          }
        } catch (error) { console.error(error); }
      };

      if (user && user.id) carregarDadosDoIdoso();
    }, [user])
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>

        <View style={styles.welcomeSection}>
          <Text style={styles.greetingTitle}>Olá, {user?.nome || 'Familiar'}</Text>
          <Text style={styles.greetingSubtitle}>Acompanhamento em tempo real</Text>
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
            <Text style={styles.statLabel}>Doses de Hoje</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconBox, { backgroundColor: '#f1f5f9' }]}>
              <MaterialIcons name="hourglass-bottom" size={32} color="#475569" />
            </View>
            <Text style={styles.statValue}>{status.proximaDose}</Text>
            <Text style={styles.statLabel}>Próxima Dose</Text>
          </View>
        </View>

        <View style={styles.feedSection}>
          <Text style={styles.sectionTitle}>Atividade Recente</Text>
          <View style={styles.feedList}>
            {atividades.length === 0 ? (
              <Text style={{ color: '#64748b' }}>Ainda não há registros de remédios tomados hoje.</Text>
            ) : (
              atividades.map((item) => (
                <View key={item.id} style={styles.feedItem}>
                  <View style={[styles.feedIconBox, { backgroundColor: item.corFundo }]}>
                    <MaterialIcons name={item.icone} size={24} color={item.corTexto} />
                  </View>
                  <View style={styles.feedTextData}>
                    <Text style={styles.feedTitle}>{item.titulo}</Text>
                    <Text style={styles.feedTime}>{item.horario}</Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.caregiverCard}>
          <View style={styles.caregiverInfo}>
            <View style={styles.caregiverAvatar}>
              <MaterialIcons name="person" size={36} color="#94a3b8" />
            </View>
            <View style={styles.caregiverTextData}>
              <Text style={styles.caregiverRole}>Cuidador(a) Atual</Text>
              <Text style={styles.caregiverName}>{cuidador ? cuidador.nome : 'Nenhum'}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f8' },
  mainContent: { padding: 24, paddingBottom: 120, gap: 24 },
  welcomeSection: { marginBottom: -8 },
  greetingTitle: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  greetingSubtitle: { fontSize: 16, color: '#475569', marginTop: 4 },
  vitalityCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 3, padding: 24, flexDirection: 'row', alignItems: 'center', gap: 16, elevation: 4 },
  vitalityIconWrapper: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  vitalityTextWrapper: { flex: 1 },
  vitalityTitle: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  updateWrapper: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  vitalitySubtitle: { fontSize: 15, color: '#475569', fontWeight: '500' },
  statsGrid: { flexDirection: 'row', gap: 16 },
  statCard: { flex: 1, backgroundColor: '#ffffff', borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0', elevation: 2 },
  statIconBox: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  statValue: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
  statLabel: { fontSize: 14, fontWeight: '500', color: '#475569', marginTop: 4 },
  feedSection: { gap: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f172a' },
  feedList: { gap: 12 },
  feedItem: { backgroundColor: '#ffffff', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 16, borderWidth: 1, borderColor: '#e2e8f0' },
  feedIconBox: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  feedTextData: { flex: 1 },
  feedTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  feedTime: { fontSize: 13, color: '#475569', marginTop: 4 },
  caregiverCard: { backgroundColor: '#ffffff', borderRadius: 16, padding: 20, borderLeftWidth: 4, borderLeftColor: '#2e9cdc', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', elevation: 2 },
  caregiverInfo: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  caregiverAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' },
  caregiverRole: { fontSize: 12, fontWeight: '600', color: '#475569', textTransform: 'uppercase' },
  caregiverName: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  caregiverActions: { flexDirection: 'row', gap: 8 },
  btnChat: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#d0eaff', justifyContent: 'center', alignItems: 'center' },
  btnCall: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#2e9cdc', justifyContent: 'center', alignItems: 'center' },
});