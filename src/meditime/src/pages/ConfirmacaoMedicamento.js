import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, Image, ScrollView } from 'react-native';
import { Button, Provider as PaperProvider } from 'react-native-paper';
import { getMedicamentos, confirmarMedicamento, getRegistrosIngestaoPorMedicamento } from '../services/medicamentosService';
import { useUser } from '../contexts/UserContext';
import { agendarSoneca, cancelarNotificacaoPorMedicamento } from '../services/notificacoes.service';

function formatarDataHoraMedicamento(medicamento) {
  if (!medicamento) return '-';

  const candidatos = [
    medicamento.inicio_tratamento,
    medicamento.inicioTratamento,
    medicamento.horario,
  ].filter(Boolean);

  for (const valor of candidatos) {
    const data = new Date(valor);
    if (!Number.isNaN(data.getTime())) {
      return data.toLocaleString('pt-BR');
    }
  }

  return candidatos[0] ? String(candidatos[0]) : '-';
}

function formatarDosagemMedicamento(medicamento) {
  const valor = medicamento?.dosagem || medicamento?.dose || medicamento?.quantidade || '';
  return String(valor || '-').trim();
}

export default function ConfirmacaoMedicamento({ route, navigation }) {
  const [medicamento, setMedicamento] = useState(null);
  const [pendingCount, setPendingCount] = useState(1);
  const [dosesPerDay, setDosesPerDay] = useState(1);
  const [dosesTakenToday, setDosesTakenToday] = useState(0);
  const params = route?.params || {};
  const medicamentoParam = params.medicamento || params.params?.medicamento || params.notification?.medicamento || null;
  const medicamentoId = params.medicamentoId || params.params?.medicamentoId || params.notification?.medicamentoId || medicamentoParam?.id || null;

  const { user } = useUser();

  const userId = user?.id || user?.userId || user?.usuarioId;

  useEffect(() => {
    if (medicamentoParam) {
      setMedicamento(medicamentoParam);
      return;
    }

    if (!medicamentoId) {
      Alert.alert("Erro", "Nenhum ID de medicamento fornecido.");
      return;
    }

    const userId = user?.id || user?.userId || user?.usuarioId;

    // Busca os medicamentos do usuário e filtra pelo que tem o ID correto.
    getMedicamentos(userId).then(data => {
      if (data && !data.erro) {
        const medAtual = data.find(m => String(m.id) === String(medicamentoId));
        if (medAtual) {
          setMedicamento(medAtual);
        } else {
          Alert.alert("Erro", "Medicamento não encontrado.");
        }
      } else {
        Alert.alert("Erro", data.erro || "Não foi possível carregar os dados do medicamento.");
      }
    });
  }, [medicamentoId, medicamentoParam, user]);

  // Quando temos o medicamento carregado, buscar todos e calcular quantos
  // estão agendados para o mesmo horário (indicador de quantos faltam)
  useEffect(() => {
    if (!medicamento || !userId) return;

    getMedicamentos(userId).then(data => {
      if (!data || data.erro) return;
      try {
        const iguais = data.filter(m => formatarHoraSomente(m) === formatarHoraSomente(medicamento));
        setPendingCount(Math.max(1, iguais.length || 1));
      } catch (e) {
        console.warn('Erro ao calcular pendingCount:', e);
        setPendingCount(1);
      }
    }).catch(err => {
      console.warn('Falha ao buscar medicamentos para contador:', err);
    });
  }, [medicamento, userId]);

  // Calcular progresso heurístico de doses com base na frequência e confirmação local
  useEffect(() => {
    if (!medicamento) return;

    let perDay = 1;
    const freq = String(medicamento.frequencia || medicamento.freq || '').toLowerCase();
    if (freq.includes('8')) perDay = 3;
    else if (freq.includes('12')) perDay = 2;
    else if (freq.includes('6')) perDay = 4;
    else if (freq.includes('uma vez') || freq.includes('uma vez ao dia') || freq.includes('diaria')) perDay = 1;
    setDosesPerDay(perDay);

    // tentar inferir quantas doses já foram tomadas hoje a partir de campos locais
    // Preferir contagem precisa via endpoint de registros quando disponível
    (async () => {
      try {
        const registros = await getRegistrosIngestaoPorMedicamento(medicamento.id || medicamentoId);
        if (Array.isArray(registros)) {
          const hoje = new Date();
          const tomadasHoje = registros.filter(r => {
            const status = String(r.status || r.estado || r.status_ingestao || '').toLowerCase();
            if (status !== 'confirmado' && status !== 'confirmada' && status !== 'confirm') return false;
            const dt = new Date(r.data_hora || r.dataHora || r.data_hora_ingestao || r.createdAt || r.created_at || r.data);
            return dt.getFullYear() === hoje.getFullYear() && dt.getMonth() === hoje.getMonth() && dt.getDate() === hoje.getDate();
          }).length;
          setDosesTakenToday(Math.min(tomadasHoje, perDay));
        } else {
          // fallback heurístico se endpoint não disponibilizar array
          let taken = 0;
          const confirmadoEm = medicamento.confirmadoEm || medicamento.confirmado_em || medicamento.confirmadoem;
          if (confirmadoEm) {
            const d = new Date(confirmadoEm);
            const hoje = new Date();
            if (d.getFullYear() === hoje.getFullYear() && d.getMonth() === hoje.getMonth() && d.getDate() === hoje.getDate()) {
              taken = 1;
            }
          }
          setDosesTakenToday(taken);
        }
      } catch (e) {
        console.warn('Erro ao obter registros de ingestão:', e);
      }
    })();
  }, [medicamento, medicamentoId]);

  const handleConfirmar = () => {
    const idParaConfirmar = medicamento?.id || medicamentoId;

    if (!idParaConfirmar) {
      Alert.alert('Erro', 'Nenhum ID de medicamento disponível para confirmação.');
      return;
    }

    confirmarMedicamento(idParaConfirmar).then(response => {
      if (response.erro) {
        Alert.alert('Erro', response.erro);
      } else {
        // cancelar notificação agendada para este medicamento
        cancelarNotificacaoPorMedicamento(idParaConfirmar).then((resCancel) => {
          if (resCancel && resCancel.erro) {
            // logar, mas continuar
            console.warn('Cancelar notificação:', resCancel.erro);
          }
          Alert.alert('Sucesso', 'Medicamento confirmado!');
          // Aqui, você pode adicionar lógica para notificar o familiar/cuidador
          navigation.goBack();
        }).catch((err) => {
          console.warn('Erro ao cancelar notificação:', err);
          Alert.alert('Sucesso', 'Medicamento confirmado!');
          navigation.goBack();
        });
      }
    });
  };

  const handleSoneca = () => {
    // Agendar soneca para 5 minutos
    if (!medicamento) {
      Alert.alert('Erro', 'Nenhum medicamento disponível para adiamento.');
      return;
    }

    agendarSoneca({
      minutos: 5,
      titulo: `Soneca: ${medicamento.nome}`,
      corpo: `${medicamento.dosagem} — Toque para confirmar.`,
      tipo: 'medicamento',
      tela: 'ConfirmacaoMedicamento',
      parametros: { medicamentoId: medicamento.id, medicamento },
    }).then((res) => {
      if (res && res.erro) {
        Alert.alert('Erro', res.erro);
      } else {
        Alert.alert('Adiado', 'O lembrete foi adiado por 5 minutos.');
        navigation.goBack();
      }
    });
  };
  
  const handlePular = () => {
    // Lógica para pular a dose - ex: registrar que não tomou e notificar familiar
    Alert.alert('Dose Pulada', 'A dose foi marcada como não ingerida. Um familiar pode ser notificado.');
    navigation.goBack();
  };

  if (!medicamento) {
    return (
      <View style={styles.container}>
        <Text>Carregando dados do medicamento...</Text>
      </View>
    );
  }

  return (
    <PaperProvider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.header}>
          <Text style={styles.ola}>Olá, {user?.nome || user?.name || 'João'}</Text>
          <Text style={styles.subtitulo}>Sua próxima dose está pronta para ser confirmada.</Text>
        </View>

        <View style={styles.cardPrincipal}>
          <View style={styles.tagProxima}>
            <Text style={styles.tagTexto}>{pendingCount > 1 ? `💊 ${pendingCount} MEDICAMENTOS` : '💊 PRÓXIMA DOSE'}</Text>
          </View>

          <Text style={styles.horarioGrande}>{formatarHoraSomente(medicamento)}</Text>
          <Text style={styles.nomeMedicamento}>
            {medicamento.nome || 'Medicamento'} <Text style={styles.nomeMedicamentoSuave}>{formatarDosagemMedicamento(medicamento)} </Text>
          </Text>

          {medicamento.foto ? (
            <Image source={{ uri: medicamento.foto }} style={styles.imagemRemedio} resizeMode="contain" />
          ) : null}

          <View style={styles.resumoDose}>
            <Text style={styles.resumoLabel}>Horário</Text>
            <Text style={styles.resumoValor}>{formatarDataHoraMedicamento(medicamento)}</Text>
          </View>

          <View style={styles.progressoContainer}>
            <Text style={styles.progressoTexto}>{`Tomadas hoje: ${dosesTakenToday} / ${dosesPerDay}`}</Text>
            <View style={styles.progressBarSmall}>
              <View style={[styles.progressFillSmall, { width: `${Math.min(100, Math.round((dosesTakenToday / Math.max(1, dosesPerDay)) * 100))}%` }]} />
            </View>
            <Text style={styles.progressoFaltam}>{`Faltam ${Math.max(0, dosesPerDay - dosesTakenToday)} doses`}</Text>
          </View>

          <Button
            mode="contained"
            icon="check-circle-outline"
            onPress={handleConfirmar}
            style={styles.botaoConfirmar}
            contentStyle={styles.botaoConfirmarConteudo}
            labelStyle={styles.botaoLabel}
          >
            Confirmar Dose Agora
          </Button>

          <Button
            mode="outlined"
            icon="clock-outline"
            onPress={handleSoneca}
            style={styles.botaoSoneca}
            contentStyle={styles.botaoSonecaConteudo}
            labelStyle={styles.botaoSonecaLabel}
          >
            Adiar 5 minutos
          </Button>

          <Button
            mode="text"
            onPress={handlePular}
            style={styles.botaoPular}
            labelStyle={styles.botaoPularLabel}
          >
            Pular dose
          </Button>
        </View>
      </ScrollView>
    </PaperProvider>
  );
}

function formatarHoraSomente(medicamento) {
  const candidatos = [medicamento?.inicio_tratamento, medicamento?.inicioTratamento, medicamento?.horario].filter(Boolean);
  for (const valor of candidatos) {
    const data = new Date(valor);
    if (!Number.isNaN(data.getTime())) {
      return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
  }
  return medicamento?.horario || '--:--';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDFF',
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 50,
    marginBottom: 30,
  },
  ola: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#191C1E',
  },
  subtitulo: {
    fontSize: 16,
    color: '#41484D',
    marginTop: 5,
  },
  cardPrincipal: {
    backgroundColor: '#F0F1F3',
    marginHorizontal: 25,
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#191C1E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tagProxima: {
    backgroundColor: '#EEF6F9',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  tagTexto: {
    color: '#00A8D6',
    fontWeight: '700',
    fontSize: 11,
  },
  horarioGrande: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#191C1E',
  },
  nomeMedicamento: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222428',
    marginBottom: 6,
    textAlign: 'center',
  },
  nomeMedicamentoSuave: {
    color: '#8B8F92',
    fontWeight: '400',
  },
  imagemRemedio: {
    width: '100%',
    maxWidth: 220,
    height: 140,
    borderRadius: 20,
    marginBottom: 20,
    backgroundColor: '#F0F1F3',
    alignSelf: 'center',
  },
  imagemRemedioRound: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#F0F1F3',
    alignSelf: 'center',
    marginLeft: 18,
  },
  imagemRemedioRoundPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#eef6f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 18,
  },
  placeholderIcon: {
    fontSize: 34,
  },
  resumoDose: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resumoDoseInline: {
    marginTop: 8,
  },
  resumoLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00A8D6',
    marginBottom: 3,
    textTransform: 'uppercase',
  },
  resumoValor: {
    fontSize: 15,
    color: '#41484D',
  },
  progressoContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 18,
  },
  progressoRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  progressoBadge: {
    minWidth: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#00A8D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressoBadgeText: {
    color: '#fff',
    fontWeight: '700',
  },
  progressBarSmall: {
    flex: 1,
    height: 8,
    backgroundColor: '#e6eef2',
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressFillSmall: {
    height: '100%',
    backgroundColor: '#00A8D6',
  },
  progressoTexto: {
    fontSize: 13,
    color: '#334155',
    marginBottom: 6,
    textAlign: 'center',
  },
  progressoFaltam: {
    fontSize: 13,
    color: '#55606A',
    marginTop: 6,
    textAlign: 'center',
  },
  botaoConfirmar: {
    backgroundColor: '#00C0EA',
    borderRadius: 30,
    width: '100%',
    marginTop: 10,
  },
  botaoConfirmarConteudo: {
    height: 60,
    flexDirection: 'row-reverse',
  },
  botaoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'none',
  },
  botaoSoneca: {
    borderColor: '#00C0EA',
    borderRadius: 30,
    width: '100%',
    marginTop: 12,
  },
  botaoSonecaConteudo: {
    height: 54,
    flexDirection: 'row-reverse',
  },
  botaoSonecaLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'none',
    color: '#00C0EA',
  },
  botaoPular: {
    width: '100%',
    marginTop: 6,
  },
  botaoPularLabel: {
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'none',
    color: '#A0A0A0',
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 12,
  },
  botaoConfirmarSmall: {
    backgroundColor: '#00C0EA',
    borderRadius: 24,
    flex: 1,
    marginRight: 6,
  },
  botaoSonecaSmall: {
    borderColor: '#00C0EA',
    borderRadius: 24,
    flex: 1,
    marginLeft: 6,
  },
  botaoPularText: {
    width: '100%',
    marginTop: 6,
  },
});
