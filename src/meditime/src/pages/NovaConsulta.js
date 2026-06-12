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
  Image,
  Alert,
} from "react-native";
import { useUser } from "../contexts/UserContext";
import { salvarConsulta } from "../services/consultasService";
import { agendarNotificacaoAlarme } from "../services/notificacoes.service";

// ── Formatadores ──────────────────────────────────────────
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
  // data no formato DD/MM/AAAA
  if (data.length !== 10) return { valida: false, erro: "Data incompleta." };

  const [dia, mes, ano] = data.split("/").map(Number);
  const dataConsulta = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (
    dataConsulta.getDate() !== dia ||
    dataConsulta.getMonth() !== mes - 1 ||
    dataConsulta.getFullYear() !== ano
  ) {
    return { valida: false, erro: "Data inválida." };
  }

  if (dataConsulta < hoje) {
    return { valida: false, erro: "Não é possível agendar em uma data passada." };
  }

  return { valida: true };
}

function validarHorario(horario, data) {
  if (horario.length !== 5) return { valido: false, erro: "Horário incompleto." };

  const [horas, minutos] = horario.split(":").map(Number);

  if (horas > 23) return { valido: false, erro: "Hora inválida (máximo 23h)." };
  if (minutos > 59) return { valido: false, erro: "Minutos inválidos (máximo 59)." };

  // Verifica se é hoje — se sim, horário deve ser futuro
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

// ─────────────────────────────────────────────────────────

export default function NovaConsulta({ navigation }) {
  const { user } = useUser();
  const [medico, setMedico] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erroData, setErroData] = useState(null);
  const [erroHorario, setErroHorario] = useState(null);

  function montarDataHoraConsulta(dataTexto, horarioTexto) {
    const [dia, mes, ano] = dataTexto.split("/").map(Number);
    const [horas, minutos] = horarioTexto.split(":").map(Number);
    return new Date(ano, mes - 1, dia, horas, minutos, 0, 0);
  }

  function handleChangeData(texto) {
    const formatada = formatarData(texto);
    setData(formatada);

    // Só valida quando estiver completa
    if (formatada.length === 10) {
      const validacao = validarData(formatada);
      setErroData(validacao.valida ? null : validacao.erro);
    } else {
      setErroData(null); // limpa erro enquanto ainda está digitando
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

  async function handleSalvar() {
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

    const novaConsulta = {
      userId: user.id,
      medico,
      especialidade: '',
      data,        // salva como DD/MM/AAAA
      horario,     // salva como HH:MM
      local: localizacao,
      tipo: "presencial",
    };

    const resultado = await salvarConsulta(novaConsulta);
    setSalvando(false);

    if (resultado.erro) {
      Alert.alert("Erro", resultado.erro);
      return;
    }

    const dataHoraConsulta = montarDataHoraConsulta(data, horario);
    const consultaId = resultado?.id || resultado?.consulta?.id || resultado?.data?.id || null;

    try {
      const agendamento = await agendarNotificacaoAlarme({
        titulo: "Lembrete de consulta",
        corpo: `${medico} - ${data} às ${horario}`,
        dataHora: dataHoraConsulta,
        tipo: "consulta",
        tela: "AvisoConsulta",
        parametros: {
          consultaId,
          consulta: {
            id: consultaId,
            medico,
            especialidade: '',
            data,
            horario,
            local: localizacao,
            tipo: "presencial",
          },
        },
      });

      if (agendamento?.erro) {
        Alert.alert("Aviso", `Consulta salva, mas não foi possível agendar o lembrete: ${agendamento.erro}`);
      }
    } catch (e) {
      Alert.alert("Aviso", `Consulta salva, mas falha ao agendar lembrete: ${e?.message || e}`);
    }

    navigation.goBack();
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
          <Text style={styles.heroText}>Salve sua consulta agendada</Text>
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
          <View style={[
            styles.inputWrapper,
            erroData ? styles.inputWrapperErro : null,
          ]}>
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
          <View style={[
            styles.inputWrapper,
            erroHorario ? styles.inputWrapperErro : null,
          ]}>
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

        {/* Mapa decorativo */}
        <View style={styles.mapContainer}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBziIDVtx_DeY6Noggn3ra27eHJ7yLTbHCZdBYVJo7ElZuc6-cWcJaWlAjqaxrDFcgDveydn044COGEyvA48qdwVZSwdos_DGU5GltCROEyHHwNOGQ57Q1KUCWOz9XF1LZBm9SsLc7Ue4QW6pc-S0wybPcu_w5yFGOOXFWc9NYPGAoX0FHWmpKRAHA4el4ReYUnUwvuYP85scfu7i2Q3N-7U4Xo0nl4vmBTGDBFdsTMnlvInSahsAhdPOqf1x3P7FRAFXda2nKKfWiJ",
            }}
            style={styles.mapImage}
          />
          <View style={styles.mapOverlay}>
            <Text style={styles.mapIcon}>🗺️</Text>
          </View>
        </View>

        {/* Botão Salvar */}
        <TouchableOpacity
          style={[styles.btnSalvar, salvando && styles.btnSalvarDisabled]}
          activeOpacity={0.85}
          onPress={handleSalvar}
          disabled={salvando}
        >
          <Text style={styles.btnSalvarIcon}>{salvando ? "⏳" : "✓"}</Text>
          <Text style={styles.btnSalvarText}>
            {salvando ? "Salvando..." : "Salvar Consulta"}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>

      
      {/* FAB SOS */}
      <TouchableOpacity style={styles.fabSos} activeOpacity={0.85}>
        <Text style={styles.fabSosIcon}>✚</Text>
        <Text style={styles.fabSosLabel}>SOS</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const PRIMARY = "#2e9cdc";
const PRIMARY_CONTAINER = "#d0eaff";
const SECONDARY = "#475569";
const ON_SURFACE = "#0f172a";
const TERTIARY = "#22c55e";
const ON_TERTIARY_CONTAINER = "#14532d";
const ERROR = "#ef4444";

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
  textAreaWrapper: { alignItems: "flex-start", paddingVertical: 8 },
  inputIcon: { fontSize: 22, marginRight: 10 },
  inputIconTop: { marginTop: 14 },
  input: { flex: 1, fontSize: 18, color: ON_SURFACE, paddingVertical: 18 },
  textArea: { minHeight: 80, textAlignVertical: "top" },
  mapContainer: {
    height: 160, borderRadius: 20, overflow: "hidden", borderWidth: 3, borderColor: "#ffffff",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 10 },
      android: { elevation: 6 },
    }),
  },
  mapImage: { width: "100%", height: "100%", opacity: 0.5 },
  mapOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(46,156,220,0.3)", alignItems: "center", justifyContent: "center" },
  mapIcon: { fontSize: 52 },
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
  bottomNav: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    flexDirection: "row", justifyContent: "space-around", alignItems: "center",
    backgroundColor: "#ffffff", paddingBottom: Platform.OS === "ios" ? 24 : 12,
    paddingTop: 12, paddingHorizontal: 8, borderTopLeftRadius: 20, borderTopRightRadius: 20,
    borderTopWidth: 3, borderTopColor: "#e0f2fe",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.08, shadowRadius: 8 },
      android: { elevation: 10 },
    }),
  },
    inputWrapperErro: {
    borderColor: "#ef4444",
    backgroundColor: "#fff5f5",
  },
  erroInline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 4,
    marginTop: 2,
  },
  erroInlineIcone: {
    fontSize: 16,
  },
  erroInlineTexto: {
    fontSize: 15,
    color: "#ef4444",
    fontWeight: "600",
    flex: 1,
  },
  navItem: { alignItems: "center", justifyContent: "center", padding: 8, gap: 2, borderRadius: 12 },
  navItemActive: { backgroundColor: "#e0f2fe", paddingHorizontal: 16 },
  navIcon: { fontSize: 24 },
  navLabel: { fontSize: 13, fontWeight: "700", color: "#64748b" },
  navLabelActive: { color: "#075985" },
  fabSos: {
    position: "absolute", bottom: Platform.OS === "ios" ? 110 : 90, right: 20,
    width: 80, height: 80, backgroundColor: ERROR, borderRadius: 40,
    alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "#ffffff",
    ...Platform.select({
      ios: { shadowColor: ERROR, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 10 },
      android: { elevation: 10 },
    }),
  },
  fabSosIcon: { fontSize: 28, color: "#ffffff", fontWeight: "900" },
  fabSosLabel: { fontSize: 10, fontWeight: "900", color: "#ffffff", letterSpacing: 1 },
});