import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Platform,
  Alert,
} from "react-native";
import { useUser } from "../contexts/UserContext";
import { atualizarConsulta } from "../services/consultasService";
import { agendarNotificacaoAlarme, cancelarNotificacaoPorConsulta } from "../services/notificacoes.service";

// ── Formatadores (mesmos do NovaConsulta) ─────────────────
function formatarData(texto) {
  const numeros = texto.replace(/\D/g, "").slice(0, 8);
  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

function formatarHorario(texto) {
  const numeros = texto.replace(/\D/g, "").slice(0, 4);
  if (numeros.length <= 2) return numeros;
  return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
}

function validarData(data) {
  if (data.length !== 10) return { valida: false, erro: "Data incompleta." };
  const [dia, mes, ano] = data.split("/").map(Number);
  const dataConsulta = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  if (
    dataConsulta.getDate() !== dia ||
    dataConsulta.getMonth() !== mes - 1 ||
    dataConsulta.getFullYear() !== ano
  ) return { valida: false, erro: "Data inválida." };
  if (dataConsulta < hoje) return { valida: false, erro: "Não é possível agendar em uma data passada." };
  return { valida: true };
}

function validarHorario(horario, data) {
  if (horario.length !== 5) return { valido: false, erro: "Horário incompleto." };
  const [horas, minutos] = horario.split(":").map(Number);
  if (horas > 23) return { valido: false, erro: "Hora inválida (máximo 23h)." };
  if (minutos > 59) return { valido: false, erro: "Minutos inválidos (máximo 59)." };
  const [dia, mes, ano] = data.split("/").map(Number);
  const dataConsulta = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  if (dataConsulta.getTime() === hoje.getTime()) {
    const agora = new Date();
    const horaAtual = agora.getHours();
    const minutoAtual = agora.getMinutes();
    if (horas < horaAtual || (horas === horaAtual && minutos <= minutoAtual)) {
      return {
        valido: false,
        erro: `Para hoje, o horário deve ser após ${String(horaAtual).padStart(2, "0")}:${String(minutoAtual).padStart(2, "0")}.`,
      };
    }
  }
  return { valido: true };
}

function montarDataHoraConsulta(dataTexto, horarioTexto) {
  const [dia, mes, ano] = dataTexto.split("/").map(Number);
  const [horas, minutos] = horarioTexto.split(":").map(Number);
  return new Date(ano, mes - 1, dia, horas, minutos, 0, 0);
}
// ─────────────────────────────────────────────────────────

export default function EditarConsulta({ navigation, route }) {
  const { consulta } = route.params; // objeto completo vindo do card
  const { user } = useUser();

  const [medico, setMedico] = useState(consulta.medico || "");
  const [data, setData] = useState(consulta.data || "");
  const [horario, setHorario] = useState(consulta.horario || "");
  const [localizacao, setLocalizacao] = useState(consulta.local || "");
  const [salvando, setSalvando] = useState(false);
  const [erroData, setErroData] = useState(null);
  const [erroHorario, setErroHorario] = useState(null);

  function handleChangeData(texto) {
    const formatada = formatarData(texto);
    setData(formatada);
    if (formatada.length === 10) {
      const validacao = validarData(formatada);
      setErroData(validacao.valida ? null : validacao.erro);
    } else {
      setErroData(null);
    }
  }

  function handleChangeHorario(texto) {
    const formatado = formatarHorario(texto);
    setHorario(formatado);
    if (formatado.length === 5) {
      const validacao = validarHorario(formatado, data);
      setErroHorario(validacao.valido ? null : validacao.erro);
    } else {
      setErroHorario(null);
    }
  }

  async function handleAtualizar() {
    if (!medico.trim()) {
      Alert.alert("Campo obrigatório", "Informe o médico ou especialidade.");
      return;
    }
    const validacaoData = validarData(data);
    if (!validacaoData.valida) {
      Alert.alert("Data inválida", validacaoData.erro);
      return;
    }
    const validacaoHorario = validarHorario(horario, data);
    if (!validacaoHorario.valido) {
      Alert.alert("Horário inválido", validacaoHorario.erro);
      return;
    }

    setSalvando(true);

    const consultaAtualizada = {
      userId: user.id,
      medico,
      especialidade: consulta.especialidade || '',
      data,
      horario,
      local: localizacao,
      tipo: consulta.tipo || "presencial",
    };

    await cancelarNotificacaoPorConsulta(consulta.id);

    const resultado = await atualizarConsulta(consulta.id, consultaAtualizada);
    setSalvando(false);

    if (resultado.erro) {
      Alert.alert("Erro", resultado.erro);
      return;
    }

    try {
      const agendamento = await agendarNotificacaoAlarme({
        titulo: "Lembrete de consulta",
        corpo: `${medico} - ${data} às ${horario}`,
        dataHora: montarDataHoraConsulta(data, horario),
        tipo: "consulta",
        tela: "AvisoConsulta",
        parametros: {
          consultaId: consulta.id,
          consulta: {
            ...consulta,
            ...consultaAtualizada,
          },
        },
      });

      if (agendamento?.erro) {
        Alert.alert("Aviso", `Consulta atualizada, mas não foi possível reagendar o lembrete: ${agendamento.erro}`);
      }
    } catch (e) {
      Alert.alert("Aviso", `Consulta atualizada, mas falha ao reagendar lembrete: ${e?.message || e}`);
    }

    navigation.goBack(); // volta para MinhasConsultas, que recarrega pelo listener focus
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>Editar consulta</Text>
          <View style={styles.heroAccent} />
        </View>

        {/* Médico */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Médico ou Especialidade</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputIcon}>🩺</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Dr. Silva ou Cardiologista"
              placeholderTextColor="#94a3b8"
              value={medico}
              onChangeText={setMedico}
            />
          </View>
        </View>

        {/* Data */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data</Text>
          <View style={[styles.inputWrapper, erroData ? styles.inputWrapperErro : null]}>
            <Text style={styles.inputIcon}>📅</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={data}
              onChangeText={handleChangeData}
              maxLength={10}
            />
          </View>
          {erroData && (
            <View style={styles.erroInline}>
              <Text style={styles.erroInlineIcone}>⚠️</Text>
              <Text style={styles.erroInlineTexto}>{erroData}</Text>
            </View>
          )}
        </View>

        {/* Horário */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Horário</Text>
          <View style={[styles.inputWrapper, erroHorario ? styles.inputWrapperErro : null]}>
            <Text style={styles.inputIcon}>🕐</Text>
            <TextInput
              style={styles.input}
              placeholder="HH:MM"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={horario}
              onChangeText={handleChangeHorario}
              maxLength={5}
            />
          </View>
          {erroHorario && (
            <View style={styles.erroInline}>
              <Text style={styles.erroInlineIcone}>⚠️</Text>
              <Text style={styles.erroInlineTexto}>{erroHorario}</Text>
            </View>
          )}
        </View>

        {/* Localização */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Localização ou Clínica</Text>
          <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
            <Text style={[styles.inputIcon, styles.inputIconTop]}>📍</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Endereço completo da clínica"
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={3}
              value={localizacao}
              onChangeText={setLocalizacao}
            />
          </View>
        </View>

        {/* Botão Salvar */}
        <TouchableOpacity
          style={[styles.btnSalvar, salvando && styles.btnSalvarDisabled]}
          activeOpacity={0.85}
          onPress={handleAtualizar}
          disabled={salvando}
        >
          <Text style={styles.btnSalvarIcon}>{salvando ? "⏳" : "✓"}</Text>
          <Text style={styles.btnSalvarText}>
            {salvando ? "Salvando..." : "Salvar Alterações"}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const PRIMARY = "#2e9cdc";
const PRIMARY_CONTAINER = "#d0eaff";
const SECONDARY = "#475569";
const ON_SURFACE = "#0f172a";
const TERTIARY = "#22c55e";
const ON_TERTIARY_CONTAINER = "#14532d";

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f6f7f8" },
  scrollContent: { paddingHorizontal: 20, paddingTop: 28, gap: 24 },
  heroSection: { gap: 12 },
  heroText: { fontSize: 24, fontWeight: "700", color: ON_SURFACE, lineHeight: 32 },
  heroAccent: { width: 80, height: 6, backgroundColor: PRIMARY, borderRadius: 999 },
  inputGroup: { gap: 8 },
  label: { fontSize: 18, fontWeight: "700", color: SECONDARY, paddingHorizontal: 4 },
  inputWrapper: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#ffffff",
    borderWidth: 3, borderColor: PRIMARY_CONTAINER, borderRadius: 20, paddingHorizontal: 16,
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },
  inputWrapperErro: { borderColor: "#ef4444", backgroundColor: "#fff5f5" },
  textAreaWrapper: { alignItems: "flex-start", paddingVertical: 8 },
  inputIcon: { fontSize: 22, marginRight: 10 },
  inputIconTop: { marginTop: 14 },
  input: { flex: 1, fontSize: 18, color: ON_SURFACE, paddingVertical: 18 },
  textArea: { minHeight: 80, textAlignVertical: "top" },
  erroInline: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 4, marginTop: 2 },
  erroInlineIcone: { fontSize: 16 },
  erroInlineTexto: { fontSize: 15, color: "#ef4444", fontWeight: "600", flex: 1 },
  btnSalvar: {
    backgroundColor: TERTIARY, borderRadius: 20, paddingVertical: 22,
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 12, borderBottomWidth: 6, borderBottomColor: ON_TERTIARY_CONTAINER,
    ...Platform.select({
      ios: { shadowColor: TERTIARY, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10 },
      android: { elevation: 7 },
    }),
  },
  btnSalvarDisabled: { opacity: 0.6 },
  btnSalvarIcon: { fontSize: 28, color: "#ffffff", fontWeight: "900" },
  btnSalvarText: { fontSize: 24, fontWeight: "900", color: "#ffffff" },
});