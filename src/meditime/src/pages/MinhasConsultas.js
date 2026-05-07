import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Platform,
  Image,
} from "react-native";

export default function MinhasConsultas({ navigation }) {

  const consultas = [
    {
      id: 1,
      medico: "Dr. Ricardo Silva",
      especialidade: "Cardiologia Geral",
      data: "HOJE",
      horario: "14:30",
      local: "Hospital Santa Luzia, Bloco B",
      tipo: "presencial",
      destaque: true,
    },
    {
      id: 2,
      medico: "Dra. Helena Costa",
      especialidade: "Neurologia",
      data: "22 JAN",
      horario: "09:00",
      local: "Consulta Online (Telemedicina)",
      tipo: "online",
      destaque: false,
    },
    {
      id: 3,
      medico: "Dr. Marcos Viana",
      especialidade: "Oftalmologia",
      data: "05 FEV",
      horario: "16:15",
      local: "Centro Clínico Azure, Sala 402",
      tipo: "presencial",
      destaque: false,
    },
  ];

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
          <Text style={styles.topBarTitle}>Minhas Consultas</Text>
        </View>
        <TouchableOpacity style={styles.topBarBtn} activeOpacity={0.7}>
          <Text style={styles.topBarIcon}>✚</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.topBarDivider} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Headline ── */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>
            Seu próximo {"\n"}
            <Text style={styles.heroTextDestaque}>cuidado médico</Text>
          </Text>
        </View>

        {/* ── Cards de Consulta ── */}
        {consultas.map((consulta) => (
          <View
            key={consulta.id}
            style={[
              styles.card,
              consulta.destaque ? styles.cardDestaque : styles.cardNormal,
            ]}
          >
            {/* Cabeçalho do card */}
            <View style={styles.cardHeader}>
              <IconEspecialidade destaque={consulta.destaque} />
              <View style={styles.cardDataBox}>
                <Text style={[styles.cardDataLabel, consulta.destaque ? styles.cardDataLabelDestaque : styles.cardDataLabelNormal]}>
                  {consulta.data}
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
          </View>
        ))}

        {/* ── Botão Nova Consulta ── */}
        <TouchableOpacity
          style={styles.btnNovaConsulta}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('NovaConsulta')}
        >
          <Text style={styles.btnNovaConsultaIcon}>➕</Text>
          <Text style={styles.btnNovaConsultaText}>Agendar Nova Consulta</Text>
        </TouchableOpacity>

        {/* ── Card de Suporte ── */}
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

        {/* Espaço para o BottomNavBar */}
        <View style={{ height: 100 }} />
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
    fontSize: 26,
    color: PRIMARY,
    fontWeight: "700",
  },
  topBarTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: PRIMARY,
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
    gap: 16,
  },

  /* ── Hero ── */
  heroSection: {
    marginBottom: 8,
  },
  heroText: {
    fontSize: 32,
    fontWeight: "900",
    color: ON_SURFACE,
    lineHeight: 40,
  },
  heroTextDestaque: {
    color: PRIMARY,
  },

  /* ── Cards ── */
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    gap: 14,
    borderLeftWidth: 7,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: { elevation: 5 },
    }),
  },
  cardDestaque: {
    borderLeftColor: PRIMARY,
  },
  cardNormal: {
    borderLeftColor: OUTLINE_VARIANT,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBoxDestaque: {
    backgroundColor: "rgba(46,156,220,0.2)",
  },
  iconBoxNormal: {
    backgroundColor: "rgba(46,156,220,0.1)",
  },
  iconEmoji: {
    fontSize: 28,
  },
  cardDataBox: {
    alignItems: "flex-end",
  },
  cardDataLabel: {
    fontSize: 16,
    fontWeight: "700",
  },
  cardDataLabelDestaque: {
    color: PRIMARY,
  },
  cardDataLabelNormal: {
    color: SECONDARY,
  },
  cardHorario: {
    fontSize: 28,
    fontWeight: "900",
    color: ON_SURFACE,
  },
  cardBody: {
    gap: 2,
  },
  cardMedico: {
    fontSize: 24,
    fontWeight: "900",
    color: ON_SURFACE,
    lineHeight: 28,
  },
  cardEspecialidade: {
    fontSize: 16,
    fontWeight: "500",
    color: ON_SURFACE_VARIANT,
  },
  cardLocal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  localIcon: {
    fontSize: 18,
  },
  cardLocalText: {
    fontSize: 16,
    color: ON_SURFACE_VARIANT,
    flex: 1,
  },

  /* ── Botão Nova Consulta ── */
  btnNovaConsulta: {
    backgroundColor: TERTIARY,
    borderRadius: 20,
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderBottomWidth: 4,
    borderBottomColor: "#15803d",
    marginTop: 8,
    ...Platform.select({
      ios: {
        shadowColor: TERTIARY,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
  btnNovaConsultaIcon: {
    fontSize: 32,
  },
  btnNovaConsultaText: {
    fontSize: 22,
    fontWeight: "900",
    color: "#ffffff",
  },

  /* ── Card Suporte ── */
  suporteCard: {
    backgroundColor: SURFACE_CONTAINER_HIGH,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  suporteAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  suporteTexto: {
    flex: 1,
    gap: 4,
  },
  suporteTitulo: {
    fontSize: 18,
    fontWeight: "700",
    color: ON_SURFACE,
  },
  suporteDescricao: {
    fontSize: 14,
    color: ON_SURFACE_VARIANT,
    lineHeight: 20,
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
    fontSize: 22,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748b",
  },
  navLabelActive: {
    color: "#075985",
  },
});