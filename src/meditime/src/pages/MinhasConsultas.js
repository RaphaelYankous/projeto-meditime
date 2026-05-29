import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Platform,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useUser } from "../contexts/UserContext";
import { getConsultas, deletarConsulta } from "../services/consultasService";

export default function MinhasConsultas({ navigation }) {
  const { user } = useUser();
  const [consultas, setConsultas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    carregarConsultas();
    const unsubscribe = navigation.addListener("focus", carregarConsultas);
    return unsubscribe;
  }, [navigation]);

  async function carregarConsultas() {
    setLoading(true);
    setErro(null);
    const data = await getConsultas(user.id);
    if (data.erro) {
      setErro(data.erro);
    } else {
      setConsultas(data);
    }
    setLoading(false);
  }

  function confirmarDelecao(consulta) {
    const mensagem = `Deseja excluir a consulta com ${consulta.medico} em ${consulta.data} às ${consulta.horario}?`;

    if (Platform.OS === 'web') {
      const confirmado = window.confirm(mensagem);
      if (confirmado) handleDeletar(consulta.id);
    } else {
      Alert.alert(
        "Excluir consulta",
        mensagem,
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Excluir", style: "destructive", onPress: () => handleDeletar(consulta.id) },
        ]
      );
    }
  }

  async function handleDeletar(id) {
    const resultado = await deletarConsulta(id);
    if (resultado.erro) {
      Alert.alert("Erro", resultado.erro);
      return;
    }
    // Remove da lista local imediatamente sem precisar recarregar
    setConsultas((prev) => prev.filter((c) => c.id !== id));
  }

  function IconEspecialidade({ destaque }) {
    return (
      <View style={[styles.iconBox, destaque ? styles.iconBoxDestaque : styles.iconBoxNormal]}>
        <Text style={styles.iconEmoji}>🏥</Text>
      </View>
    );
  }

  function IconLocal({ tipo }) {
    return (
      <Text style={styles.localIcon}>{tipo === "online" ? "📹" : "📍"}</Text>
    );
  }

  function formatarDataCard(data) {
    if (!data) return "";
    const [dia, mes, ano] = data.split("/");
    if (!dia || !mes || !ano) return data;
    const dataConsulta = new Date(Number(ano), Number(mes) - 1, Number(dia));
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    if (dataConsulta.getTime() === hoje.getTime()) return "HOJE";
    return `${dia}/${mes}/${ano.slice(-2)}`;
  }

  const consultasComDestaque = consultas.map((c, i) => ({ ...c, destaque: i === 0 }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>
            Seu próximo {"\n"}
            <Text style={styles.heroTextDestaque}>cuidado médico</Text>
          </Text>
        </View>

        {loading && (
          <ActivityIndicator size="large" color="#2e9cdc" style={{ marginTop: 40 }} />
        )}

        {!loading && erro && (
          <View style={styles.feedbackBox}>
            <Text style={styles.feedbackTexto}>{erro}</Text>
            <TouchableOpacity onPress={carregarConsultas} style={styles.btnRetry}>
              <Text style={styles.btnRetryText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        )}

        {!loading && !erro && consultas.length === 0 && (
          <View style={styles.feedbackBox}>
            <Text style={styles.feedbackTexto}>Nenhuma consulta agendada ainda.</Text>
          </View>
        )}

        {/* Cards */}
        {!loading && !erro && consultasComDestaque.map((consulta) => (
          <View
            key={consulta.id}
            style={[styles.card, consulta.destaque ? styles.cardDestaque : styles.cardNormal]}
          >
            {/* Cabeçalho com ícone, data e ações */}
            <View style={styles.cardHeader}>
              <IconEspecialidade destaque={consulta.destaque} />
              <View style={styles.cardDataBox}>
                <Text style={[
                  styles.cardDataLabel,
                  consulta.destaque ? styles.cardDataLabelDestaque : styles.cardDataLabelNormal,
                ]}>
                  {formatarDataCard(consulta.data)}
                </Text>
                <Text style={styles.cardHorario}>{consulta.horario}</Text>
              </View>
            </View>

            {/* Nome e especialidade */}
            <View style={styles.cardBody}>
              <Text style={styles.cardMedico}>{consulta.medico}</Text>
              <Text style={styles.cardEspecialidade}>{consulta.especialidade}</Text>
            </View>

            {/* Local */}
            <View style={styles.cardLocal}>
              <IconLocal tipo={consulta.tipo} />
              <Text style={styles.cardLocalText}>{consulta.local}</Text>
            </View>

            {/* Ações — lápis e lixeira */}
            <View style={styles.cardAcoes}>
              <TouchableOpacity
                style={styles.btnEditar}
                activeOpacity={0.8}
                onPress={() => navigation.navigate("EditarConsulta", { consulta })}
              >
                <MaterialIcons name="edit" size={20} color="#2e9cdc" />
                <Text style={styles.btnEditarTexto}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.btnDeletar}
                activeOpacity={0.8}
                onPress={() => confirmarDelecao(consulta)}
              >
                <MaterialIcons name="delete-outline" size={20} color="#ef4444" />
                <Text style={styles.btnDeletarTexto}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Botão nova consulta */}
        <TouchableOpacity
          style={styles.btnNovaConsulta}
          activeOpacity={0.85}
          onPress={() => navigation.navigate("NovaConsulta")}
        >
          <Text style={styles.btnNovaConsultaIcon}>➕</Text>
          <Text style={styles.btnNovaConsultaText}>Agendar Nova Consulta</Text>
        </TouchableOpacity>

        {/* Card suporte */}
        <View style={styles.suporteCard}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkIBfXX-4XFyIGD_9kiZXfARX0nJn9joay8Iepp4SphyS06yB1cCellQHi5tbeRLz47zgS2vCGmoYcM_eOEE-GYP9mPM1N_Piyy32N-pNRYa0Lo2CuD-lOuo56wYehqAgp1ZO049FRVr_voh4RNHgSg72mNZebNYF9Ad1q_FtJK23mhsmJCmB8TswOXzkLEnd6scmLv8Ap9nIfoWqk2B-VKsre5UlOwAh4ao_9CUIHDFMnbxG5LR7iMFEE6_J5vCmJfEdTIDcudGO9",
            }}
            style={styles.suporteAvatar}
          />
          <View style={styles.suporteTexto}>
            <Text style={styles.suporteTitulo}>Precisa de ajuda?</Text>
            <Text style={styles.suporteDescricao}>
              Fale com nossa equipe de suporte para reagendamentos.
            </Text>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const PRIMARY = "#2e9cdc";
const PRIMARY_CONTAINER = "#d0eaff";
const SECONDARY = "#475569";
const ON_SURFACE = "#0f172a";
const ON_SURFACE_VARIANT = "#475569";
const TERTIARY = "#22c55e";
const OUTLINE_VARIANT = "#e2e8f0";
const SURFACE_CONTAINER_HIGH = "#ebeef4";

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f6f7f8" },
  scrollContent: { paddingHorizontal: 20, paddingTop: 28, gap: 16 },
  heroSection: { marginBottom: 8 },
  heroText: { fontSize: 32, fontWeight: "900", color: ON_SURFACE, lineHeight: 40 },
  heroTextDestaque: { color: PRIMARY },
  feedbackBox: { alignItems: "center", paddingVertical: 40, gap: 16 },
  feedbackTexto: { fontSize: 18, color: SECONDARY, textAlign: "center" },
  btnRetry: { backgroundColor: PRIMARY, borderRadius: 12, paddingHorizontal: 24, paddingVertical: 12 },
  btnRetryText: { color: "#ffffff", fontWeight: "700", fontSize: 16 },
  card: {
    backgroundColor: "#ffffff", borderRadius: 20, padding: 20, gap: 14, borderLeftWidth: 7,
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 },
      android: { elevation: 5 },
    }),
  },
  cardDestaque: { borderLeftColor: PRIMARY },
  cardNormal: { borderLeftColor: OUTLINE_VARIANT },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  iconBox: { width: 60, height: 60, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  iconBoxDestaque: { backgroundColor: "rgba(46,156,220,0.2)" },
  iconBoxNormal: { backgroundColor: "rgba(46,156,220,0.1)" },
  iconEmoji: { fontSize: 28 },
  cardDataBox: { alignItems: "flex-end" },
  cardDataLabel: { fontSize: 16, fontWeight: "700" },
  cardDataLabelDestaque: { color: PRIMARY },
  cardDataLabelNormal: { color: SECONDARY },
  cardHorario: { fontSize: 28, fontWeight: "900", color: ON_SURFACE },
  cardBody: { gap: 2 },
  cardMedico: { fontSize: 24, fontWeight: "900", color: ON_SURFACE, lineHeight: 28 },
  cardEspecialidade: { fontSize: 16, fontWeight: "500", color: ON_SURFACE_VARIANT },
  cardLocal: { flexDirection: "row", alignItems: "center", gap: 8 },
  localIcon: { fontSize: 18 },
  cardLocalText: { fontSize: 16, color: ON_SURFACE_VARIANT, flex: 1 },
  cardAcoes: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: OUTLINE_VARIANT,
    paddingTop: 12,
    marginTop: 2,
  },
  btnEditar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: PRIMARY_CONTAINER,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  btnEditarTexto: { fontSize: 15, fontWeight: "700", color: PRIMARY },
  btnDeletar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#fee2e2",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  btnDeletarTexto: { fontSize: 15, fontWeight: "700", color: "#ef4444" },
  btnNovaConsulta: {
    backgroundColor: TERTIARY, borderRadius: 20, paddingVertical: 24,
    alignItems: "center", justifyContent: "center", gap: 6,
    borderBottomWidth: 4, borderBottomColor: "#15803d", marginTop: 8,
    ...Platform.select({
      ios: { shadowColor: TERTIARY, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10 },
      android: { elevation: 6 },
    }),
  },
  btnNovaConsultaIcon: { fontSize: 32 },
  btnNovaConsultaText: { fontSize: 22, fontWeight: "900", color: "#ffffff" },
  suporteCard: {
    backgroundColor: SURFACE_CONTAINER_HIGH, borderRadius: 20, padding: 20,
    flexDirection: "row", alignItems: "center", gap: 16,
  },
  suporteAvatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: "#ffffff" },
  suporteTexto: { flex: 1, gap: 4 },
  suporteTitulo: { fontSize: 18, fontWeight: "700", color: ON_SURFACE },
  suporteDescricao: { fontSize: 14, color: ON_SURFACE_VARIANT, lineHeight: 20 },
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
  navItem: { alignItems: "center", justifyContent: "center", padding: 8, gap: 2, borderRadius: 12 },
  navItemActive: { backgroundColor: "#e0f2fe", paddingHorizontal: 16 },
  navIcon: { fontSize: 22 },
  navLabel: { fontSize: 12, fontWeight: "700", color: "#64748b" },
  navLabelActive: { color: "#075985" },
});