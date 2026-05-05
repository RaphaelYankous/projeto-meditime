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
} from "react-native";

// import { useRouter } from "expo-router";

export default function NovaConsulta({ navigation }) {
  // const router = useRouter();
  const [medico, setMedico] = useState("");
  const [data, setData] = useState("");
  const [horario, setHorario] = useState("");
  const [localizacao, setLocalizacao] = useState("");

  function handleSalvar() {
    console.log("Consulta salva:", { medico, data, horario, localizacao });
    // router.back();
  }

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* ── Top App Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
         <TouchableOpacity
            style={styles.topBarBtn}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('TelaInicialTemporaria')}
         >
            <Text style={styles.topBarIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>Nova Consulta</Text>
        </View>
        <TouchableOpacity style={styles.topBarBtn} activeOpacity={0.7}>
          <Text style={[styles.topBarIcon, styles.sosIconSmall]}>✚</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.topBarDivider} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ── Hero instrutivo ── */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>
            Salve sua consulta agendada
          </Text>
          <View style={styles.heroAccent} />
        </View>

        {/* ── Médico / Especialidade ── */}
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

        {/* ── Data ── */}
<View style={styles.inputGroup}>
  <Text style={styles.label}>Data</Text>
  <View style={styles.inputWrapper}>
    <Text style={styles.inputIcon}>📅</Text>
    <TextInput
      style={styles.input}
      placeholder="DD/MM/AAAA"
      placeholderTextColor="#94a3b8"
      keyboardType="numeric"
      value={data}
      onChangeText={setData}
    />
  </View>
</View>

{/* ── Horário ── */}
<View style={styles.inputGroup}>
  <Text style={styles.label}>Horário</Text>
  <View style={styles.inputWrapper}>
    <Text style={styles.inputIcon}>🕐</Text>
    <TextInput
      style={styles.input}
      placeholder="HH:MM"
      placeholderTextColor="#94a3b8"
      keyboardType="numeric"
      value={horario}
      onChangeText={setHorario}
    />
  </View>
</View>

        {/* ── Localização ── */}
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

        {/* ── Mapa decorativo ── */}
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

        {/* ── Botão Salvar ── */}
        <TouchableOpacity
          style={styles.btnSalvar}
          activeOpacity={0.85}
          onPress={handleSalvar}
        >
          <Text style={styles.btnSalvarIcon}>✓</Text>
          <Text style={styles.btnSalvarText}>Salvar Consulta</Text>
        </TouchableOpacity>

        {/* Espaço para o BottomNavBar não cobrir conteúdo */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Bottom Nav Bar ── */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navIcon}>💊</Text>
          <Text style={styles.navLabel}>Medicação</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navIcon}>👥</Text>
          <Text style={styles.navLabel}>Cuidados</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navItem, styles.navItemActive]} activeOpacity={0.7}>
          <Text style={styles.navIcon}>📅</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Saúde</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Text style={styles.navIcon}>✚</Text>
          <Text style={styles.navLabel}>Ajuda</Text>
        </TouchableOpacity>
      </View>

      {/* ── Botão SOS flutuante ── */}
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
  safeArea: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },

  /* ── Top Bar ── */
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  topBarLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  topBarBtn: {
    padding: 4,
  },
  topBarIcon: {
    fontSize: 28,
    color: PRIMARY,
    fontWeight: "700",
  },
  sosIconSmall: {
    color: PRIMARY,
  },
  topBarTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0369a1",
    letterSpacing: -0.5,
  },
  topBarDivider: {
    height: 4,
    backgroundColor: "#f1f5f9",
  },

  /* ── Scroll ── */
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    gap: 24,
  },

  /* ── Hero ── */
  heroSection: {
    gap: 12,
  },
  heroText: {
    fontSize: 24,
    fontWeight: "700",
    color: ON_SURFACE,
    lineHeight: 32,
  },
  heroAccent: {
    width: 80,
    height: 6,
    backgroundColor: PRIMARY,
    borderRadius: 999,
  },

  /* ── Inputs ── */
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 18,
    fontWeight: "700",
    color: SECONDARY,
    paddingHorizontal: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 3,
    borderColor: PRIMARY_CONTAINER,
    borderRadius: 20,
    paddingHorizontal: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
    }),
  },
  textAreaWrapper: {
    alignItems: "flex-start",
    paddingVertical: 8,
  },
  inputIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  inputIconTop: {
    marginTop: 14,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: ON_SURFACE,
    paddingVertical: 18,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  /* ── Row (data + horário lado a lado) ── */
  row: {
    flexDirection: "row",
    gap: 12,
  },
  rowItem: {
    flex: 1,
  },

  /* ── Mapa ── */
  mapContainer: {
    height: 160,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#ffffff",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
  mapImage: {
    width: "100%",
    height: "100%",
    opacity: 0.5,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(46,156,220,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  mapIcon: {
    fontSize: 52,
  },

  /* ── Botão Salvar ── */
  btnSalvar: {
    backgroundColor: TERTIARY,
    borderRadius: 20,
    paddingVertical: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderBottomWidth: 6,
    borderBottomColor: ON_TERTIARY_CONTAINER,
    ...Platform.select({
      ios: {
        shadowColor: TERTIARY,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
      },
      android: { elevation: 7 },
    }),
  },
  btnSalvarIcon: {
    fontSize: 28,
    color: "#ffffff",
    fontWeight: "900",
  },
  btnSalvarText: {
    fontSize: 24,
    fontWeight: "900",
    color: "#ffffff",
  },

  /* ── Bottom Nav ── */
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingBottom: Platform.OS === "ios" ? 24 : 12,
    paddingTop: 12,
    paddingHorizontal: 8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 3,
    borderTopColor: "#e0f2fe",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: { elevation: 10 },
    }),
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    gap: 2,
    borderRadius: 12,
  },
  navItemActive: {
    backgroundColor: "#e0f2fe",
    paddingHorizontal: 16,
  },
  navIcon: {
    fontSize: 24,
  },
  navLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#64748b",
  },
  navLabelActive: {
    color: "#075985",
  },

  /* ── FAB SOS ── */
  fabSos: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 110 : 90,
    right: 20,
    width: 80,
    height: 80,
    backgroundColor: ERROR,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#ffffff",
    ...Platform.select({
      ios: {
        shadowColor: ERROR,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
      },
      android: { elevation: 10 },
    }),
  },
  fabSosIcon: {
    fontSize: 28,
    color: "#ffffff",
    fontWeight: "900",
  },
  fabSosLabel: {
    fontSize: 10,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 1,
  },
});