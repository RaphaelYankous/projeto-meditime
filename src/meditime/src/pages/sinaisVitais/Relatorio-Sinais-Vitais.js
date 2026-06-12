import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSinais } from '../../navigations/SinaisContext';

const COLORS = {
  background: '#f8fdff', surface: '#ffffff', primary: '#006880',
  textPrimary: '#191c1e', textSecondary: '#41484d', border: '#e1e8ed',
  normalText: '#00a050', elevadaText: '#7b1fa2', alteradaText: '#d50000',
};

export default function SinaisVitaisRelatorio() {
  const navigation = useNavigation();
  const { historico, excluirRegistro } = useSinais();
  const [periodo, setPeriodo] = useState('Dia');

  const getStatusPressao = (sis, dia) => {
    if (sis >= 140 || dia >= 90) return { label: 'ALTERADA', color: COLORS.alteradaText };
    if (sis >= 130 || dia >= 80) return { label: 'ELEVADA', color: COLORS.elevadaText };
    return { label: 'NORMAL', color: COLORS.normalText };
  };

  const formatarParaDataObjeto = (dataStr) => {
    if (!dataStr) return new Date();
    const partes = dataStr.split('/');
    if (partes.length === 3) return new Date(partes[2], partes[1] - 1, partes[0]);
    return !isNaN(Date.parse(dataStr)) ? new Date(dataStr) : new Date();
  };

  const dadosFiltrados = useMemo(() => {
    if (!historico) return [];
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return historico.filter(item => {
      const dataItem = formatarParaDataObjeto(item.data);
      dataItem.setHours(0, 0, 0, 0);
      const diferencaDias = Math.floor((hoje - dataItem) / (1000 * 60 * 60 * 24));
      if (periodo === 'Dia') return diferencaDias === 0;
      if (periodo === 'Semana') return diferencaDias >= 0 && diferencaDias <= 6;
      if (periodo === 'Mês') return diferencaDias >= 0 && diferencaDias <= 30;
      return true;
    });
  }, [historico, periodo]);

  const médiasDoPeriodo = useMemo(() => {
    if (dadosFiltrados.length === 0) return { glicose: '--', bpm: '--' };
    const totalGlicose = dadosFiltrados.reduce((acc, item) => acc + (Number(item.glicose) || 0), 0);
    const totalBpm = dadosFiltrados.reduce((acc, item) => acc + (Number(item.bpm) || 0), 0);
    return {
      glicose: Math.round(totalGlicose / dadosFiltrados.length),
      bpm: Math.round(totalBpm / dadosFiltrados.length)
    };
  }, [dadosFiltrados]);

  const gerarDicaSaude = () => {
    const { glicose, bpm } = médiasDoPeriodo;
    if (glicose === '--') return "Registre seus sinais para receber orientações.";
    let msg = "";
    if (glicose > 125) msg += "Glicemia média alta; consulte um médico. ";
    else if (glicose < 70) msg += "Glicemia média baixa; mantenha um lanche por perto. ";
    else msg += "Glicemia está excelente! ";
    if (bpm > 100) msg += "Frequência cardíaca elevada; tente relaxar.";
    return msg;
  };

  const dadosAgrupadosPorData = useMemo(() => {
    const grupos = {};
    dadosFiltrados.forEach(item => {
      if (!grupos[item.data]) grupos[item.data] = [];
      grupos[item.data].push(item);
    });
    return grupos;
  }, [dadosFiltrados]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.mainTitle}>Histórico de Saúde</Text>
        
        <View style={styles.periodoContainer}>
          {['Dia', 'Semana', 'Mês'].map((p) => (
            <TouchableOpacity key={p} onPress={() => setPeriodo(p)} style={[styles.periodoBtn, periodo === p && styles.periodoBtnAtivo]}>
              <Text style={periodo === p ? styles.periodoTextAtivo : styles.periodoText}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.containerGraficosVertical}>
          <View style={[styles.premiumCardGraph, { backgroundColor: '#f4f9f9' }]}>
            <Text style={styles.graphCardTitle}>💧 Glicemia Média</Text>
            <Text style={styles.mainGraphValue}>{médiasDoPeriodo.glicose} <Text style={styles.graphUnitLabel}>mg/dL</Text></Text>
          </View>
          <View style={[styles.premiumCardGraph, { backgroundColor: '#7A5CFF' }]}>
            <Text style={[styles.graphCardTitle, { color: '#fff' }]}>🤍 Frequência Média</Text>
            <Text style={[styles.mainGraphValue, { color: '#fff' }]}>{médiasDoPeriodo.bpm} <Text style={[styles.graphUnitLabel, { color: '#fff' }]}>BPM</Text></Text>
          </View>
        </View>

        <View style={styles.dicaCard}>
          <Text style={styles.dicaTitulo}>💡 Dica de Saúde</Text>
          <Text style={styles.dicaTexto}>{gerarDicaSaude()}</Text>
        </View>

        {Object.keys(dadosAgrupadosPorData).sort((a, b) => formatarParaDataObjeto(b) - formatarParaDataObjeto(a)).map((dataGrupo) => (
          <View key={dataGrupo} style={styles.diaAgrupamentoContainer}>
            <Text style={styles.dataTextoHeader}>📆 {dataGrupo}</Text>
            {dadosAgrupadosPorData[dataGrupo].map((item) => {
              const statusPres = getStatusPressao(item.sis, item.dia);
              return (
                <View key={item.id || item.key} style={styles.cartaoRegistroUnico}>
                  <View style={styles.cartaoHeaderRow}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={styles.horaTexto}>⏰ {item.hora}</Text>
                      <View style={[styles.statusBadge, { borderColor: statusPres.color }]}>
                        <Text style={[styles.statusBadgeText, { color: statusPres.color }]}>{statusPres.label}</Text>
                      </View>
                    </View>
                    <View style={styles.acoesContainer}>
                      <TouchableOpacity style={[styles.btnFisico, styles.btnEditar]} onPress={() => navigation.navigate('RegistrarSinais', { itemParaEditar: { ...item, id: item.id || item.key } })}>
                        <Text style={styles.btnFisicoTexto}>Editar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={[styles.btnFisico, styles.btnExcluir]} onPress={() => Alert.alert("Apagar", "Remover?", [{text: "Excluir", onPress: () => excluirRegistro(item.id || item.key)}])}>
                        <Text style={styles.btnFisicoTexto}>Excluir</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={styles.floatingActionButton} 
        onPress={() => Alert.alert("Exportar", `Gerar PDF para o período ${periodo}?`)}
      >
        <Text style={styles.fabIconText}>📄</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 110 },
  mainTitle: { fontSize: 24, fontWeight: '800', marginBottom: 20 },
  periodoContainer: { flexDirection: 'row', backgroundColor: '#eef4f6', borderRadius: 16, padding: 4, marginBottom: 20 },
  periodoBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  periodoBtnAtivo: { backgroundColor: '#ffffff', elevation: 2 },
  periodoText: { color: COLORS.textSecondary, fontWeight: '600' },
  periodoTextAtivo: { color: '#006880', fontWeight: '700' },
  containerGraficosVertical: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  premiumCardGraph: { flex: 1, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  graphCardTitle: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  mainGraphValue: { fontSize: 26, fontWeight: '900', color: COLORS.textPrimary, marginTop: 4 },
  graphUnitLabel: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary },
  dicaCard: { backgroundColor: '#fffbe6', padding: 16, borderRadius: 14, borderWidth: 1, borderColor: '#ffe58f', marginBottom: 20 },
  dicaTitulo: { fontSize: 14, fontWeight: '800', color: '#856404', marginBottom: 4 },
  dicaTexto: { fontSize: 13, color: '#533f03', lineHeight: 18 },
  diaAgrupamentoContainer: { marginBottom: 16 },
  dataTextoHeader: { fontSize: 14, fontWeight: '700', color: '#006880', marginBottom: 8 },
  cartaoRegistroUnico: { backgroundColor: COLORS.surface, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  cartaoHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  horaTexto: { fontSize: 12 },
  statusBadge: { marginLeft: 8, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, borderWidth: 1 },
  statusBadgeText: { fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
  acoesContainer: { flexDirection: 'row', gap: 6 },
  btnFisico: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  btnEditar: { backgroundColor: '#e1f5fe', borderWidth: 1, borderColor: '#b3e5fc' },
  btnExcluir: { backgroundColor: '#ffebee', borderWidth: 1, borderColor: '#ffcdd2' },
  btnFisicoTexto: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary },
  floatingActionButton: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#006880', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 6 },
  fabIconText: { fontSize: 22, color: '#ffffff' }
});