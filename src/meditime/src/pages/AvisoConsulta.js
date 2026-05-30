import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { Button, Provider as PaperProvider } from 'react-native-paper';
import { getConsultas, confirmarPresenca } from '../services/consultasService';
import { useUser } from '../contexts/UserContext';
import { agendarSoneca } from '../services/notificacoes.service';

function formatarEspecialidade(consulta) {
  const especialidade = String(consulta?.especialidade || '').trim();
  const medico = String(consulta?.medico || '').trim();

  if (especialidade && especialidade !== medico) return especialidade;
  return consulta?.tipo === 'online' ? 'Consulta online' : 'Consulta agendada';
}

function formatarMedico(consulta) {
  return String(consulta?.medico || consulta?.profissional || '-').trim();
}

export default function AvisoConsulta({ route, navigation }) {
  const [consulta, setConsulta] = useState(null);
  const params = route?.params || {};
  const consultaParam = params.consulta || params.params?.consulta || params.notification?.consulta || null;
  const consultaId = params.consultaId || params.params?.consultaId || params.notification?.consultaId || consultaParam?.id || null;

  const { user } = useUser();

  useEffect(() => {
    if (consultaParam) {
      setConsulta(consultaParam);
      return;
    }

    // Se não houver ID, não faz nada.
    if (!consultaId) {
      Alert.alert("Erro", "Nenhum ID de consulta fornecido.");
      return;
    }

    const userId = user?.id || user?.userId || user?.usuarioId;

    // Busca as consultas do usuário e filtra pela que tem o ID correto.
    getConsultas(userId).then(data => {
      if (data && !data.erro) {
        const consultaAtual = data.find(c => String(c.id) === String(consultaId));
        if (consultaAtual) {
          setConsulta(consultaAtual);
        } else {
          Alert.alert("Erro", "Consulta não encontrada.");
        }
      } else {
        Alert.alert("Erro", data.erro || "Não foi possível carregar os dados da consulta.");
      }
    });
  }, [consultaId, consultaParam, user]);

  const handleConfirmar = () => {
    const idParaConfirmar = consulta?.id || consultaId;

    if (!idParaConfirmar) {
      Alert.alert('Erro', 'Nenhum ID de consulta disponível para confirmação.');
      return;
    }

    confirmarPresenca(idParaConfirmar).then(response => {
      if (response.erro) {
        Alert.alert('Erro', response.erro);
      } else {
        Alert.alert('Sucesso', 'Presença confirmada!');
        navigation.goBack();
      }
    });
  };
  
  const handleAdiar = () => {
    if (!consulta) {
      Alert.alert('Erro', 'Nenhum dado da consulta disponível para reagendar.');
      return;
    }

    agendarSoneca({
      minutos: 5,
      titulo: 'Consulta adiada',
      corpo: `Consulta adiada: ${consulta.medico || 'consulta'} ${consulta.data || ''} ${consulta.horario || ''}`.trim(),
      tipo: 'consulta',
      tela: 'AvisoConsulta',
      parametros: { consultaId: consulta.id, consulta: { ...consulta, status: 'adiada' } },
    }).then((res) => {
      if (res && res.erro) {
        Alert.alert('Erro', res.erro);
        return;
      }

      navigation.goBack();
      Alert.alert('Adiado', 'O lembrete foi adiado por 5 minutos.');
    }).catch((err) => {
      console.warn('Erro ao agendar soneca da consulta:', err);
      Alert.alert('Erro', 'Não foi possível adiar a consulta.');
    });
  };

  if (!consulta) {
    return (
      <View style={styles.container}>
        <Text>Carregando dados da consulta...</Text>
      </View>
    );
  }

  return (
    <PaperProvider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.header}>
          <Text style={styles.ola}>Olá, {user?.nome || user?.name || consulta?.medico || 'João'}</Text>
          <Text style={styles.subtitulo}>{consulta?.status === 'adiada' ? 'Esta é uma consulta adiada.' : 'Lembrete importante para sua saúde.'}</Text>
        </View>

        <View style={styles.cardPrincipal}>

          <Text style={styles.dataConsulta}>{formatarDataCard(consulta)}</Text>
          <Text style={styles.horarioGrande}>{formatarHorario(consulta)}</Text>

          <Text style={styles.nomeMedico}>
            {formatarMedico(consulta)}
          </Text>
          <Text style={styles.nomeMedicoSub}>{formatarEspecialidade(consulta)}</Text>

          <View style={styles.tagProxima}>
            <Text style={styles.tagTexto}>{consulta?.status === 'adiada' ? '🔔 CONSULTA ADIADA' : '📅 CONSULTA AGENDADA'}</Text>
          </View>

          <Text style={styles.localTexto}>{consulta?.local || consulta?.localidade || consulta?.endereco || '-'}</Text>

          <View style={styles.iconeConsulta}>
            <Text style={styles.iconeTexto}>🏥</Text>
          </View>

          <Text style={styles.lembreteTexto}>
            {consulta?.status === 'adiada' ? 'Sua consulta foi adiada por 5 minutos.' : 'Lembrete importante para sua saúde.'}
          </Text>

          <Button
            mode="contained"
            icon="check-circle-outline"
            onPress={handleConfirmar}
            style={styles.botaoConfirmar}
            contentStyle={styles.botaoConfirmarConteudo}
            labelStyle={styles.botaoLabel}
          >
            Confirmar Presença
          </Button>

          <Button
            mode="outlined"
            icon="clock-outline"
            onPress={handleAdiar}
            style={styles.botaoAdiar}
            contentStyle={styles.botaoAdiarConteudo}
            labelStyle={styles.botaoAdiarLabel}
          >
            Adiar 5 minutos
          </Button>
        </View>
      </ScrollView>
    </PaperProvider>
  );
}

function formatarDataCard(consulta) {
  const data = String(consulta?.data || '').trim();
  if (!data) return '-';
  const partes = data.split('/');
  if (partes.length !== 3) return data;
  const [dia, mes] = partes;
  return `${dia} de ${mapaMeses[Number(mes) - 1] || mes}`;
}

function formatarHorario(consulta) {
  return String(consulta?.horario || '--:--').trim();
}

const mapaMeses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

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
  dataConsulta: {
    fontSize: 18,
    color: '#666',
    marginBottom: 5,
  },
  horarioGrande: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#191C1E',
  },
  nomeMedico: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222428',
    marginBottom: 6,
    textAlign: 'center',
  },
  nomeMedicoSuave: {
    color: '#8B8F92',
    fontWeight: '400',
  },
  nomeMedicoSub: {
    fontSize: 13,
    color: '#7A8185',
    fontStyle: 'italic',
    marginBottom: 8,
    textAlign: 'center',
  },
  localTexto: {
    fontSize: 14,
    color: '#55606A',
    fontStyle: 'italic',
    marginBottom: 12,
    textAlign: 'center',
  },
  iconeConsulta: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#F8FDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  iconeTexto: {
    fontSize: 42,
  },
  lembreteTexto: {
    fontSize: 16,
    color: '#41484D',
    marginBottom: 20,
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
  botaoAdiar: {
    borderColor: '#00C0EA',
    borderRadius: 30,
    width: '100%',
    marginTop: 12,
  },
  botaoAdiarConteudo: {
    height: 54,
    flexDirection: 'row-reverse',
  },
  botaoAdiarLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'none',
    color: '#00C0EA',
  },
});
