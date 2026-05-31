import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSinais } from '../../navigations/SinaisContext';

const COLORS = {
  background: '#f8fdff',
  primary: '#006880',
  primaryDim: '#00c0ea',
  secondary: '#006b51',
  surfaceContainer: '#f0f1f3',
  outlineVariant: '#dee3e6',
  onSurface: '#191c1e',
  onSurfaceVariant: '#41484d',
  white: '#ffffff',
};

export default function SinaisVitais() {
  const navigation = useNavigation();
  const route = useRoute();
  const { salvarRegistro } = useSinais();

  const itemParaEditar = route.params?.itemParaEditar;

  const [sistolica, setSistolica] = useState('');
  const [diastolica, setDiastolica] = useState('');
  const [bpm, setBpm] = useState('');
  const [glicose, setGlicose] = useState('');

  useEffect(() => {
    if (itemParaEditar) {
      setSistolica(itemParaEditar.sis.toString());
      setDiastolica(itemParaEditar.dia.toString());
      setBpm(itemParaEditar.bpm.toString());
      setGlicose(itemParaEditar.glicose.toString());
    }
  }, [itemParaEditar]);

  const handleNumericChange = (text, setter) => {
    const limpo = text.replace(/[^0-9]/g, '');
    setter(limpo);
  };

  const handleSalvar = () => {
    if (!sistolica || !diastolica || !bpm || !glicose) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    salvarRegistro({
      id: itemParaEditar?.id,
      data: itemParaEditar?.data || '30 de mai.',
      hora: itemParaEditar?.hora || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sis: Number(sistolica),
      dia: Number(diastolica),
      bpm: Number(bpm),
      glicose: Number(glicose)
    });

    navigation.setParams({ itemParaEditar: undefined });
    navigation.navigate('RelatoriosSinais');
  };

  // Lógica de Status de Pressão Arterial atualizada conforme a OMS
  const getPressaoStatus = () => {
    if (!sistolica || !diastolica) {
      return { text: 'AGUARDANDO', color: COLORS.onSurfaceVariant, bg: COLORS.surfaceContainer };
    }
    
    const sis = Number(sistolica);
    const dia = Number(diastolica);

    // Hipertensão Estágio 2 (Grave)
    if (sis >= 140 || dia >= 90) {
      return { text: 'ALTA (E2)', color: '#BA1A1A', bg: '#BA1A1A15' };
    }
    // Hipertensão Estágio 1
    if ((sis >= 130 && sis <= 139) || (dia >= 80 && dia <= 89)) {
      return { text: 'ALTA (E1)', color: '#E28700', bg: '#E2870015' };
    }
    // Pressão Elevada / Pré-Hipertensão
    if (sis >= 120 && sis <= 129 && dia < 80) {
      return { text: 'ELEVADA', color: '#3256A8', bg: '#3256A815' };
    }
    // Pressão Normal
    return { text: 'NORMAL', color: COLORS.secondary, bg: COLORS.secondary + '15' };
  };

  const getBpmStatus = () => {
    if (!bpm) return { text: 'AGUARDANDO', color: COLORS.onSurfaceVariant, bg: COLORS.surfaceContainer };
    const valorBpm = Number(bpm);
    return (valorBpm > 100) ? { text: 'ALTA', color: '#BA1A1A', bg: '#BA1A1A15' } : { text: 'NORMAL', color: COLORS.secondary, bg: COLORS.secondary + '15' };
  };

  const getGlicoseStatus = () => {
    if (!glicose) return { text: 'AGUARDANDO', color: COLORS.onSurfaceVariant, bg: COLORS.surfaceContainer };
    const valorGlicose = Number(glicose);
    return (valorGlicose >= 126) ? { text: 'ALTA', color: '#BA1A1A', bg: '#BA1A1A15' } : { text: 'NORMAL', color: COLORS.secondary, bg: COLORS.secondary + '15' };
  };

  const statusPressao = getPressaoStatus();
  const statusBpm = getBpmStatus();
  const statusGlicose = getGlicoseStatus();

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <View style={styles.badgeRow}>
            <View style={styles.blueLine} />
            <Text style={styles.badgeText}>{itemParaEditar ? 'EDITAR DADOS' : 'NOVO REGISTRO'}</Text>
          </View>
          <Text style={styles.title}>{itemParaEditar ? 'Editar Sinais Vitais' : 'Registrar Sinais Vitais'}</Text>
        </View>

        {/* Pressão Arterial */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.rowGap}>
              <Text style={styles.sectionTitle}>Pressão Arterial</Text>
              <View style={[styles.statusBadge, { backgroundColor: statusPressao.bg }]}>
                <Text style={[styles.statusBadgeText, { color: statusPressao.color }]}>{statusPressao.text}</Text>
              </View>
            </View>
            <Text style={styles.unitText}>mmHg</Text>
          </View>

          <View style={styles.rowGap}>
            <View style={styles.vitalCard}>
              <Text style={styles.label}>SISTÓLICA ▲ (OMS: &lt;120)</Text>
              <TextInput 
                style={styles.vitalInput} placeholder="120" keyboardType="numeric" placeholderTextColor="#C0C8CC" 
                value={sistolica} onChangeText={(val) => handleNumericChange(val, setSistolica)} maxLength={3} 
              />
              <View style={styles.progressBarBg}>
                {/* Ajuste na escala da barra para corresponder ao topo máximo clínico (200 mmHg) */}
                <View style={[styles.progressBarFill, { backgroundColor: statusPressao.color === COLORS.onSurfaceVariant ? COLORS.primaryDim : statusPressao.color, width: sistolica ? `${Math.min((parseInt(sistolica)/200)*100, 100)}%` : '0%' }]} />
              </View>
            </View>

            <View style={styles.vitalCard}>
              <Text style={styles.label}>DIASTÓLICA ▼ (OMS: &lt;80)</Text>
              <TextInput 
                style={styles.vitalInput} placeholder="80" keyboardType="numeric" placeholderTextColor="#C0C8CC" 
                value={diastolica} onChangeText={(val) => handleNumericChange(val, setDiastolica)} maxLength={3} 
              />
              <View style={styles.progressBarBg}>
                {/* Ajuste na escala da barra para corresponder ao topo máximo clínico (130 mmHg) */}
                <View style={[styles.progressBarFill, { backgroundColor: statusPressao.color === COLORS.onSurfaceVariant ? COLORS.primaryDim : statusPressao.color, width: diastolica ? `${Math.min((parseInt(diastolica)/130)*100, 100)}%` : '0%' }]} />
              </View>
            </View>
          </View>
        </View>

        {/* Frequência Cardíaca */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.rowGap}>
              <Text style={styles.sectionTitle}>Frequência Cardíaca</Text>
              <View style={[styles.statusBadge, { backgroundColor: statusBpm.bg }]}>
                <Text style={[styles.statusBadgeText, { color: statusBpm.color }]}>{statusBpm.text}</Text>
              </View>
            </View>
            <Text style={styles.unitText}>BPM</Text>
          </View>
          <View style={styles.largeCard}>
            <View>
              <Text style={styles.label}>BPM ATUAL</Text>
              <View style={styles.inputWithUnit}>
                <TextInput 
                  style={styles.largeInput} placeholder="72" keyboardType="numeric" placeholderTextColor="#C0C8CC" 
                  value={bpm} onChangeText={(val) => handleNumericChange(val, setBpm)} maxLength={3} 
                />
                <Text style={styles.unitLabel}>BPM</Text>
              </View>
            </View>
            <View style={[styles.iconCircle, { borderColor: statusBpm.color === COLORS.onSurfaceVariant ? COLORS.outlineVariant : statusBpm.color + '40' }]}>
              <Text style={{ color: statusBpm.color === COLORS.onSurfaceVariant ? '#C0C8CC' : statusBpm.color, fontSize: 18, fontWeight: 'bold' }}>♥</Text>
            </View>
          </View>
        </View>

        {/* Glicose */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.rowGap}>
              <Text style={styles.sectionTitle}>Glicose</Text>
              <View style={[styles.statusBadge, { backgroundColor: statusGlicose.bg }]}>
                <Text style={[styles.statusBadgeText, { color: statusGlicose.color }]}>{statusGlicose.text}</Text>
              </View>
            </View>
            <Text style={styles.unitText}>mg/dL</Text>
          </View>
          <View style={styles.largeCard}>
            <View>
              <Text style={styles.label}>NÍVEL ATUAL</Text>
              <View style={styles.inputWithUnit}>
                <TextInput 
                  style={styles.largeInput} placeholder="94" keyboardType="numeric" placeholderTextColor="#C0C8CC" 
                  value={glicose} onChangeText={(val) => handleNumericChange(val, setGlicose)} maxLength={4} 
                />
                <Text style={styles.unitLabel}>mg/dL</Text>
              </View>
            </View>
            <View style={[styles.iconCircle, { borderColor: statusGlicose.color === COLORS.onSurfaceVariant ? COLORS.outlineVariant : statusGlicose.color + '40' }]}>
              <Text style={{ color: statusGlicose.color === COLORS.onSurfaceVariant ? '#C0C8CC' : statusGlicose.color, fontSize: 18, fontWeight: 'bold' }}>💧</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity onPress={handleSalvar} activeOpacity={0.9} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>{itemParaEditar ? 'Salvar Alterações' : 'Salvar Registro'}</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40, paddingTop: 20, flexGrow: 1 },
  header: { marginBottom: 20 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  blueLine: { width: 24, height: 2, backgroundColor: COLORS.primaryDim, marginRight: 8 },
  badgeText: { fontSize: 10, fontWeight: '800', color: COLORS.primaryDim, letterSpacing: 1 },
  title: { fontSize: 28, fontWeight: '900', color: COLORS.onSurface, letterSpacing: -0.5 },
  label: { fontSize: 8, fontWeight: '800', color: COLORS.onSurfaceVariant, letterSpacing: 1, marginBottom: 4 },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  rowGap: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.onSurface },
  statusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  statusBadgeText: { fontSize: 8, fontWeight: '800' },
  unitText: { fontSize: 10, color: COLORS.onSurfaceVariant },
  vitalCard: { flex: 1, backgroundColor: COLORS.white, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: COLORS.outlineVariant + '40' },
  vitalInput: { fontSize: 26, fontWeight: '800', color: COLORS.onSurface, paddingVertical: 4 },
  progressBarBg: { height: 4, backgroundColor: COLORS.outlineVariant + '40', borderRadius: 2, marginTop: 4 },
  progressBarFill: { height: '100%', borderRadius: 2 },
  largeCard: { backgroundColor: COLORS.white, padding: 16, borderRadius: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: COLORS.outlineVariant + '40' },
  inputWithUnit: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  largeInput: { fontSize: 34, fontWeight: '900', color: COLORS.onSurface, width: 95, padding: 0 },
  unitLabel: { fontSize: 12, fontWeight: '700', color: COLORS.onSurfaceVariant },
  iconCircle: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  saveButton: { backgroundColor: COLORS.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginTop: 10 },
  saveButtonText: { color: COLORS.white, fontSize: 16, fontWeight: '900' },
});