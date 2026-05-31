import React, { useState, useContext, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} 
from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { UserContext } from '../contexts/UserContext';
import API from '../services/webapi.services';
import { BASE_URL } from '../services/urls';

export default function HomePageIdoso({ navigation }) {
  const { user } = useContext(UserContext);
  const [medicineTaken, setMedicineTaken] = useState(false);
  const [proximoMedicamento, setProximoMedicamento] = useState(null);
  const [listaCompleta, setListaCompleta] = useState([]);
  const [alertados, setAlertados] = useState([]);

const obterMedicamentoMaisProximo = (lista) => {
    if (!lista || lista.length === 0) return null;

    const listaComTimestamps = lista.map(med => {
      let timestampDose;
      if (med.proximoTimestamp) {
        timestampDose = med.proximoTimestamp;
      } else {
        const horaBase = med.horario || "00:00";
        const [h, m] = horaBase.split(':').map(Number);
        const dataBase = new Date();
        dataBase.setHours(h, m, 0, 0);
        timestampDose = dataBase.getTime();
      }
      return { ...med, timestampReal: timestampDose };
    });

    listaComTimestamps.sort((a, b) => a.timestampReal - b.timestampReal);

    return listaComTimestamps[0];
  };

  useFocusEffect(
    useCallback(() => {
      const fetchProximoMedicamento = async () => {
        try {
          const response = await API.get(`${BASE_URL}/medicamentos?userId=${user.id}`);
          const medicamentos = response.data;

          setListaCompleta(medicamentos);
          
          if (medicamentos && medicamentos.length > 0) {
            setProximoMedicamento(obterMedicamentoMaisProximo(medicamentos));
          } else {
            setProximoMedicamento(null);
          }
        } catch (error) {
          console.error("Erro ao buscar medicamentos:", error);
        }
      };

      if (user && user.id) {
        fetchProximoMedicamento();
      }
    }, [user])
  );

useEffect(() => {
    const relogioInterno = setInterval(() => {
      if (listaCompleta.length > 0 && proximoMedicamento) {
        
        const agora = new Date().getTime();
        
        if (agora > proximoMedicamento.timestampReal && !alertados.includes(proximoMedicamento.id)) {
          
          setAlertados(prev => [...prev, proximoMedicamento.id]);
          Alert.alert("Atenção!", `O horário do seu remédio (${proximoMedicamento.nome}) já passou!`);
        }
      }
    }, 10000);

    return () => clearInterval(relogioInterno);
    
  }, [listaCompleta, proximoMedicamento, alertados]);

const handleConcluirRemedio = async () => {
    if (!proximoMedicamento) return;
    setMedicineTaken(true);
    
    const textoFrequencia = proximoMedicamento.frequencia || "";
    const numerosExtraidos = textoFrequencia.match(/\d+/);
    const intervaloHoras = numerosExtraidos ? parseInt(numerosExtraidos[0], 10) : 24;
    
    const dataFutura = new Date();
    dataFutura.setHours(dataFutura.getHours() + intervaloHoras);
    
    const novoHorario = `${String(dataFutura.getHours()).padStart(2, '0')}:${String(dataFutura.getMinutes()).padStart(2, '0')}`;
    const novoTimestamp = dataFutura.getTime();
    const dataHoje = new Date().toLocaleDateString('pt-BR');

    try {
      await API.patch(`${BASE_URL}/medicamentos/${proximoMedicamento.id}`, {
        proximoHorario: novoHorario,
        proximoTimestamp: novoTimestamp,
        ultimaDoseTomada: dataHoje
      });

      const listaAtualizada = listaCompleta.map(med => 
        med.id === proximoMedicamento.id 
          ? { ...med, proximoHorario: novoHorario, proximoTimestamp: novoTimestamp, ultimaDoseTomada: dataHoje } 
          : med
      );
      setListaCompleta(listaAtualizada);
      setProximoMedicamento(obterMedicamentoMaisProximo(listaAtualizada));
      setMedicineTaken(false);

    } catch (error) {
      console.error("Erro ao atualizar horário:", error);
      setMedicineTaken(false);
    }
  };

  const verificaSeTodosForamTomados = () => {
    if (!proximoMedicamento || listaCompleta.length === 0) return false;
    
    const fimDeHoje = new Date();
    fimDeHoje.setHours(23, 59, 59, 999);

    return proximoMedicamento.timestampReal > fimDeHoje.getTime();
  };

  const todosTomados = verificaSeTodosForamTomados();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeSection}>
          <Text style={styles.greetingTitle}>Olá,</Text>
          <Text style={styles.greetingName}>{user?.nome}</Text>
        </View>

        {todosTomados ? (
          
          <View style={[styles.medCard, { borderColor: '#22c55e', backgroundColor: '#ecfdf5' }]}>
            <MaterialIcons name="verified" size={64} color="#22c55e" />
            <Text style={[styles.medTitle, { color: '#065f46', fontSize: 32 }]}>
              Tudo certo!
            </Text>
            <Text style={[styles.medTimeText, { textAlign: 'center', fontSize: 20 }]}>
              Você já tomou todos os remédios de hoje.{'\n\n'}
              O próximo é só amanhã às {proximoMedicamento.proximoHorario || proximoMedicamento.horario}.
            </Text>
          </View>

        ) : (

          <>
            <View style={styles.medCard}>
              <Text style={styles.medSubtitle}>PRÓXIMO REMÉDIO</Text>
              
              <Text style={styles.medTitle}>
                {proximoMedicamento ? proximoMedicamento.nome : 'Sem remédios'}
              </Text>

              <View style={styles.medTimeWrapper}>
                <MaterialIcons name="alarm" size={30} color="#475569" />
                <Text style={styles.medTimeText}>
                  Horário: {proximoMedicamento ? (proximoMedicamento.proximoHorario || proximoMedicamento.horario) : '--:--'}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.actionBtn, medicineTaken && { backgroundColor: '#16a34a' }]}
              onPress={handleConcluirRemedio}
              activeOpacity={0.8}
              disabled={medicineTaken}
            >
              <MaterialIcons name="check-circle" size={48} color="white" />
              <Text style={styles.actionBtnText}>
                {medicineTaken ? 'Remédio Tomado' : 'Tomei meu remédio'}
              </Text>
            </TouchableOpacity>
          </>
        )}

        <View style={styles.gridActions}>
          <TouchableOpacity
            style={styles.gridItem}
            onPress={() => navigation.navigate('MinhasConsultas')}
          >
            <MaterialIcons name="calendar-month" size={36} color="#2e9cdc" />
            <Text style={styles.gridItemText}>Minhas Consultas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.gridItem}
            onPress={() => navigation.navigate('ConfigPanico', { contexto: 'editarPerfil' })}
          >
            <MaterialIcons name="emergency" size={36} color="#2e9cdc" />
            <Text style={styles.gridItemText}>Editar botão de Pânico</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.panicBtn}
        activeOpacity={0.7}
        onLongPress={() => navigation.navigate('AtivacaoPanico')}
      >
        <MaterialIcons name="emergency" size={36} color="white" />
        <Text style={styles.panicText}>BOTÃO DE{'\n'}PÂNICO</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  welcomeSection: {
    marginBottom: 8,
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#475569',
  },
  greetingName: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
    color: '#0f172a',
  },
  mainContent: {
    padding: 24,
    gap: 24,
    paddingBottom: 130,
  },
  medCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderWidth: 4,
    borderColor: '#2e9cdc',
    padding: 32,
    alignItems: 'center',
    gap: 24,
    elevation: 5,
  },
  medSubtitle: {
    color: '#2e9cdc',
    fontWeight: 'bold',
    fontSize: 20,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  medTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
  },
  medTimeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  medTimeText: {
    fontSize: 30,
    fontWeight: '600',
    color: '#475569',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22c55e',
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 24,
    gap: 16,
    elevation: 6,
  },
  actionBtnText: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  gridActions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  gridItem: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    gap: 8,
  },
  gridItemText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
  },
  panicBtn: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#ffffff',
    elevation: 12,
    zIndex: 50,
  },
  panicText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 12,
    marginTop: 4,
  },
});
