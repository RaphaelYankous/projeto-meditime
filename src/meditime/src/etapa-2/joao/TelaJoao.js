import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Platform,
} from "react-native";

export default function TelaJoao() {
  // const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleLogin() {
    // Lógica de login aqui
    // router.push("/home");
    console.log("Login com:", email, senha);
  }

  function handleLoginRapido() {
    // router.push("/home");
    console.log("Login rápido como Sr. José");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* ── Logo e marca ── */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoIcon}>🩺</Text>
          </View>
          <Text style={styles.appName}>MediTime</Text>
          <Text style={styles.tagline}>Cuidado e tempo em harmonia.</Text>
        </View>

        {/* ── Acesso Rápido ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acesso Rápido</Text>
          <TouchableOpacity
            style={styles.quickAccessCard}
            activeOpacity={0.85}
            onPress={handleLoginRapido}
          >
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBY7YnKo8-i_LVoPCF49stOBoggUL4Uxqw5OiK7EQynxZHoCmCRHjo-vG0l0s8J2n0JIWiGL7UFKnl33Hd-Z_0IXX3bKd70ifIH9e76PnJXdoCgAp1yhXqLXhHpddkOCr_qZKjnb0ZNkXS2hECssCIW0P9MZje3oDTRFvTFWFEFEYeATfoO9pg6UxZLXesTginnQYaLsmpVRXkxLnVkgyv5JIX7eLrUWQILq-k2m_Kr6zJRsy8WrN3QhAcpku_wYOPbBi7G2upelzID",
              }}
              style={styles.avatar}
            />
            <View style={styles.quickAccessText}>
              <Text style={styles.quickAccessSub}>Bem-vindo de volta,</Text>
              <Text style={styles.quickAccessName}>Entrar como Sr. José</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* ── Divisor ── */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou use seu e-mail</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* ── Formulário ── */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="nome@exemplo.com"
              placeholderTextColor="#94a3b8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Senha</Text>
              <TouchableOpacity>
                <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />
          </View>

          <TouchableOpacity
            style={styles.btnPrimary}
            activeOpacity={0.85}
            onPress={handleLogin}
          >
            <Text style={styles.btnPrimaryText}>Entrar</Text>
          </TouchableOpacity>
        </View>

        {/* ── Login Social ── */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.btnSocial} activeOpacity={0.85}>
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaFAX7NG94VoDZEzxDAo6YRh_3v7rnGmsfsVWsk03xtkWzuZ9tgkPidRnrKgJ0Q19pBbABQmK_TgWTjMdITYTHq9GUAnxxlMrwiqfPfBrcaaMXylEXySvjORAGlCJMG64STlZVljc-14JnMHBzQYBSivQ--FOVp9InPBxesHdj5Wffq-LvYBj2lZKUailuOF1PUhdBsaDEF99eirwaBCaS79XVCqARyxWBE2tWtv_TXfEqWuOI6udntij-73tVEi3JQfw48iGmiUz2",
              }}
              style={styles.socialIcon}
            />
            <Text style={styles.btnSocialText}>Entrar com Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btnSocial, styles.btnApple]} activeOpacity={0.85}>
            <Text style={styles.appleIcon}></Text>
            <Text style={[styles.btnSocialText, styles.btnAppleText]}>Entrar com Apple</Text>
          </TouchableOpacity>
        </View>

        {/* ── Criar conta ── */}
        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Não tem uma conta? </Text>
          <TouchableOpacity>
            <Text style={styles.registerLink}>Criar agora</Text>
          </TouchableOpacity>
        </View>

        {/* ── Acessibilidade ── */}
        <View style={styles.a11ySection}>
          <Text style={styles.a11yTitle}>ACESSIBILIDADE</Text>
          <View style={styles.a11yRow}>
            <TouchableOpacity style={styles.a11yBtn}>
              <Text style={styles.a11yBtnIcon}>◑</Text>
              <Text style={styles.a11yBtnLabel}>Alto Contraste</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.a11yBtn}>
              <Text style={styles.a11yBtnIcon}>A+</Text>
              <Text style={styles.a11yBtnLabel}>Aumentar Fonte</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.a11yBtn}>
              <Text style={styles.a11yBtnIcon}>🔊</Text>
              <Text style={styles.a11yBtnLabel}>Leitor de Voz</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const PRIMARY = "#2e9cdc";
const SURFACE_VARIANT = "#f1f5f9";
const ON_SURFACE = "#0f172a";
const ON_SURFACE_VARIANT = "#475569";
const OUTLINE_VARIANT = "#e2e8f0";
const PRIMARY_CONTAINER = "#d0eaff";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 48,
    gap: 32,
  },

  /* ── Header ── */
  header: {
    alignItems: "center",
    gap: 8,
  },
  logoContainer: {
    width: 96,
    height: 96,
    backgroundColor: PRIMARY_CONTAINER,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
      },
      android: { elevation: 6 },
    }),
  },
  logoIcon: {
    fontSize: 48,
  },
  appName: {
    fontSize: 48,
    fontWeight: "900",
    color: PRIMARY,
    letterSpacing: -1,
    lineHeight: 52,
  },
  tagline: {
    fontSize: 16,
    color: ON_SURFACE_VARIANT,
    fontWeight: "500",
  },

  /* ── Seção ── */
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: ON_SURFACE,
    paddingHorizontal: 4,
  },

  /* ── Card de acesso rápido ── */
  quickAccessCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: { elevation: 5 },
    }),
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: OUTLINE_VARIANT,
  },
  quickAccessText: {
    flex: 1,
    gap: 2,
  },
  quickAccessSub: {
    fontSize: 15,
    color: ON_SURFACE_VARIANT,
  },
  quickAccessName: {
    fontSize: 20,
    fontWeight: "800",
    color: ON_SURFACE,
  },
  chevron: {
    fontSize: 32,
    color: PRIMARY,
    fontWeight: "300",
    lineHeight: 36,
  },

  /* ── Divisor ── */
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: OUTLINE_VARIANT,
  },
  dividerText: {
    fontSize: 15,
    color: ON_SURFACE_VARIANT,
    fontWeight: "500",
  },

  /* ── Formulário ── */
  form: {
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  label: {
    fontSize: 17,
    fontWeight: "700",
    color: ON_SURFACE,
    paddingHorizontal: 4,
  },
  forgotPassword: {
    fontSize: 15,
    fontWeight: "700",
    color: PRIMARY,
  },
  input: {
    height: 64,
    backgroundColor: SURFACE_VARIANT,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 17,
    color: ON_SURFACE,
  },
  btnPrimary: {
    backgroundColor: PRIMARY,
    borderRadius: 24,
    paddingVertical: 22,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: PRIMARY,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
  btnPrimaryText: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 0.3,
  },

  /* ── Social ── */
  socialRow: {
    gap: 12,
  },
  btnSocial: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    height: 64,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: OUTLINE_VARIANT,
    borderRadius: 16,
  },
  socialIcon: {
    width: 28,
    height: 28,
  },
  btnSocialText: {
    fontSize: 16,
    fontWeight: "700",
    color: ON_SURFACE,
  },
  btnApple: {
    backgroundColor: ON_SURFACE,
    borderWidth: 0,
  },
  appleIcon: {
    fontSize: 22,
    color: "#ffffff",
  },
  btnAppleText: {
    color: "#ffffff",
  },

  /* ── Criar conta ── */
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  registerText: {
    fontSize: 17,
    color: ON_SURFACE_VARIANT,
  },
  registerLink: {
    fontSize: 17,
    fontWeight: "800",
    color: PRIMARY,
    textDecorationLine: "underline",
  },

  /* ── Acessibilidade ── */
  a11ySection: {
    borderTopWidth: 1,
    borderTopColor: OUTLINE_VARIANT,
    paddingTop: 24,
    alignItems: "center",
    gap: 16,
  },
  a11yTitle: {
    fontSize: 12,
    fontWeight: "500",
    color: ON_SURFACE_VARIANT,
    letterSpacing: 2,
  },
  a11yRow: {
    flexDirection: "row",
    gap: 24,
  },
  a11yBtn: {
    alignItems: "center",
    gap: 6,
  },
  a11yBtnIcon: {
    width: 56,
    height: 56,
    backgroundColor: "#ebeef4",
    borderRadius: 16,
    textAlign: "center",
    textAlignVertical: "center",
    lineHeight: 56,
    fontSize: 22,
    overflow: "hidden",
  },
  a11yBtnLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: ON_SURFACE_VARIANT,
    textAlign: "center",
  },
});