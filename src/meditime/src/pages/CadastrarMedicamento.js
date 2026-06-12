import React, { useState, useEffect } from "react";
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { salvarMedicamento, atualizarMedicamento, getMedicamentos } from '../services/medicamentosService';
import { agendarNotificacaoAlarme } from '../services/notificacoes.service';
import { useUser } from '../contexts/UserContext';

function formatarHorario(texto) {
  const numeros = texto.replace(/\D/g, '').slice(0, 4);
  if (numeros.length <= 2) return numeros;
  return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
}

function validarHorario(horario) {
  if (horario.length !== 5) return { valido: false, erro: 'Horário incompleto.' };
  const [horas, minutos] = horario.split(':').map(Number);
  if (horas > 23) return { valido: false, erro: 'Hora inválida (máximo 23h).' };
  if (minutos > 59) return { valido: false, erro: 'Minutos inválidos (máximo 59).' };
  return { valido: true };
}

function montarDataHoraHoje(horarioTexto) {
  const [horas, minutos] = horarioTexto.split(':').map(Number);
  const agora = new Date();
  const data = new Date(
    agora.getFullYear(),
    agora.getMonth(),
    agora.getDate(),
    horas,
    minutos,
    0,
    0
  );

  if (data.getTime() <= Date.now()) {
    data.setDate(data.getDate() + 1);
  }

  return data;
}

export default function NewMedicationScreen({ navigation, route }) {
  const [imageUri, setImageUri] = useState(null);
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("De 8 em 8 horas");
  const [horario, setHorario] = useState("");
  const { user } = useUser();

  const { medicamentoId } = route?.params || {};

  useEffect(() => {
    if (!medicamentoId) return;
    const userId = user?.id || user?.userId || user?.usuarioId;
    getMedicamentos(userId).then((data) => {
      if (data && !data.erro) {
        const med = data.find((m) => String(m.id) === String(medicamentoId));
        if (med) {
          setImageUri(med.foto || null);
          setMedicineName(med.nome || '');
          setDosage(med.dosagem || '');
          setFrequency(med.frequencia || 'De 8 em 8 horas');
          if (med.inicio_tratamento || med.horario) {
            const d = new Date(med.inicio_tratamento || med.horario);
            if (!Number.isNaN(d.getTime())) {
              setHorario(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`);
            }
          }
        }
      }
    });
  }, [medicamentoId, user]);

  const insets = useSafeAreaInsets();
  const bottomSpace = Math.max(insets.bottom, 16);

  async function handleTakePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permissão necessária",
        "Permita o acesso à câmera para tirar a foto do medicamento."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  function handleChangeFrequency() {
    const options = [
      "De 8 em 8 horas",
      "De 12 em 12 horas",
      "Uma vez ao dia",
      "A cada 6 horas",
    ];

    const currentIndex = options.indexOf(frequency);
    const nextIndex = (currentIndex + 1) % options.length;

    setFrequency(options[nextIndex]);
  }

  function handleChangeHorario(texto) {
    const formatado = formatarHorario(texto);
    setHorario(formatado);
  }

  function handleSave() {
    if (!medicineName || !dosage || !horario) {
      Alert.alert("Atenção", "Preencha todos os campos obrigatórios.");
      return;
    }

    const validacaoHorario = validarHorario(horario);
    if (!validacaoHorario.valido) {
      Alert.alert('Horário inválido', validacaoHorario.erro);
      return;
    }

    const inicio = montarDataHoraHoje(horario);
    const medicamento = {
      userId: user?.id || user?.userId || user?.usuarioId,
      nome: medicineName,
      dosagem: dosage,
      frequencia: frequency,
      inicio_tratamento: inicio,
      horario,
      foto: imageUri,
    };
    const finalize = (medObj) => {
      const medId = medObj && (medObj.id || medObj._id) ? (medObj.id || medObj._id) : medObj;
      // Decidir tipo de repetição com base na frequência
      let intervalHours = null;
      let repetirDiariamente = false;

      if (frequency.includes('8')) intervalHours = 8;
      else if (frequency.includes('12')) intervalHours = 12;
      else if (frequency.includes('6')) intervalHours = 6;
      else if (frequency.toLowerCase().includes('uma vez') || frequency.toLowerCase().includes('uma vez ao dia')) {
        repetirDiariamente = true;
      }

      const parametrosAgendamento = { medicamentoId: medId };
      if (intervalHours) parametrosAgendamento.intervalHours = intervalHours;
      // usar o objeto retornado pelo backend quando disponível
      parametrosAgendamento.medicamento = medObj && typeof medObj === 'object' ? {
        id: medObj.id || medObj._id || medId,
        userId: medObj.userId || medObj.usuarioId || (user?.id || user?.userId || user?.usuarioId),
        nome: medObj.nome || medicineName,
        dosagem: medObj.dosagem || medObj.dose || dosage,
        frequencia: medObj.frequencia || frequency,
        inicio_tratamento: medObj.inicio_tratamento || (inicio && inicio.toISOString()),
        horario: medObj.horario || horario,
        foto: medObj.foto || imageUri,
      } : {
        id: medId,
        userId: user?.id || user?.userId || user?.usuarioId,
        nome: medicineName,
        dosagem: dosage,
        frequencia: frequency,
        inicio_tratamento: inicio.toISOString(),
        horario,
        foto: imageUri,
      };

      agendarNotificacaoAlarme({
        titulo: `Hora do remédio: ${medicineName}`,
        corpo: `${dosage} mg — Toque para confirmar.`,
        dataHora: inicio,
        tipo: 'medicamento',
        tela: 'ConfirmacaoMedicamento',
        parametros: parametrosAgendamento,
        repetirDiariamente,
      }).then((ag) => {
        if (ag && ag.erro) {
          Alert.alert('Aviso', `Medicamento salvo, mas não foi possível agendar a notificação: ${ag.erro}`);
        } else {
          Alert.alert('Sucesso', 'Medicamento salvo e notificação agendada.');
          navigation.goBack();
        }
      }).catch((e) => {
        Alert.alert('Aviso', `Medicamento salvo, mas falha ao agendar notificação: ${e?.message || e}`);
      });
    };

    if (medicamentoId) {
      atualizarMedicamento(medicamentoId, medicamento).then((res) => {
        if (res && res.erro) {
          Alert.alert('Erro', res.erro);
          return;
        }
        // res deve conter o objeto atualizado
        finalize(res || medicamentoId);
      });
    } else {
      salvarMedicamento(medicamento).then((res) => {
        if (res && res.erro) {
          Alert.alert('Erro', res.erro);
          return;
        }
        // usar o objeto retornado pelo backend quando possível
        finalize(res || (res && res.id ? res.id : Date.now()));
      });
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <Pressable
           style={styles.backButton}
           onPress={() => navigation.openDrawer()}
>
  <Ionicons name="menu" size={32} color="#0284c7" />
</Pressable>

          <Text style={styles.logoText}>MediTime</Text>
        </View>

        <Image
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXIaraEQOkeUhLozsr1um8Fa3ksTCTWqj3a9wdQEeWUlBLVwNJ14F7DWzsTJXo44-FHKJXXSq2coy2ffmANpZIiY766uhQ-LnK6QXAqppoF9V9RL-pTW7Ys2p5fsSiV66Y6iBk-1-S-xTOqKitsNSslwm169of-wjrckfMX4k4uNtjJAhkJCiMoLMg51gcuZXoS83-l3P4sUo1NZecB3509W-ikcEViKAwVGYHUy-Keqs6JaL71o7UjgavTrHRDl1IxO1l_gH31nBY",
          }}
          style={styles.profileImage}
        />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 190 + bottomSpace },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Novo Medicamento</Text>
          <Text style={styles.subtitle}>
            Preencha os dados abaixo com atenção para sua segurança.
          </Text>
        </View>

        <View style={[styles.card, styles.photoCard]}>
          <View style={styles.cardTitleRow}>
            <Ionicons name="camera" size={24} color="#2e9cdc" />
            <Text style={styles.cardTitle}>Identificação Visual</Text>
          </View>

          <Pressable style={styles.photoBox} onPress={handleTakePhoto}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.photoPreview} />
            ) : (
              <>
                <View style={styles.cameraCircle}>
                  <Ionicons name="camera" size={42} color="#2e9cdc" />
                  <View style={styles.plusIcon}>
                    <Ionicons name="add" size={18} color="#2e9cdc" />
                  </View>
                </View>

                <Text style={styles.photoTitle}>Tirar foto da caixa</Text>
                <Text style={styles.photoDescription}>
                  Isso ajuda você a não confundir os remédios
                </Text>
              </>
            )}
          </Pressable>
        </View>

        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome do Remédio</Text>
            <TextInput
              value={medicineName}
              onChangeText={setMedicineName}
              placeholder="Ex: Paracetamol"
              placeholderTextColor="#94a3b8"
              style={styles.input}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Dosagem (mg/ml)</Text>

            <View style={styles.inputWithSuffix}>
              <TextInput
                value={dosage}
                onChangeText={setDosage}
                placeholder="Ex: 500"
                placeholderTextColor="#94a3b8"
                keyboardType="numeric"
                style={styles.inputFlex}
              />

              <Text style={styles.suffix}>mg</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Frequência</Text>

            <Pressable style={styles.selectInput} onPress={handleChangeFrequency}>
              <Text style={styles.selectText}>{frequency}</Text>
              <Ionicons name="chevron-down" size={26} color="#475569" />
            </Pressable>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Horário</Text>

            <View style={styles.inputWithSuffix}>
              <TextInput
                value={horario}
                onChangeText={handleChangeHorario}
                placeholder="HH:MM"
                placeholderTextColor="#94a3b8"
                keyboardType="numbers-and-punctuation"
                style={styles.inputFlex}
                maxLength={5}
              />

              <MaterialIcons name="schedule" size={24} color="#475569" />
            </View>
          </View>
        </View>

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Ionicons name="checkmark-circle" size={34} color="#ffffff" />
          <Text style={styles.saveButtonText}>SALVAR</Text>
        </Pressable>
      </ScrollView>

      <View
        style={[
          styles.bottomNav,
          {
            height: 86 + bottomSpace,
            paddingBottom: bottomSpace,
          },
        ]}
      >
        <Pressable style={styles.navItem}>
          <MaterialIcons name="event-note" size={28} color="#475569" />
          <Text style={styles.navText}>Agenda</Text>
        </Pressable>

        <Pressable style={styles.navItemActive}>
          <MaterialIcons name="medical-services" size={28} color="#075985" />
          <Text style={styles.navTextActive}>Medicamentos</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <MaterialIcons name="groups" size={28} color="#475569" />
          <Text style={styles.navText}>Cuidados</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <MaterialIcons name="notifications-active" size={28} color="#475569" />
          <Text style={styles.navText}>Alertas</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },

  topBar: {
    backgroundColor: "#ffffff",
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight || 24) + 10 : 16,
    paddingBottom: 16,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  topBarLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },

  backButton: {
    padding: 4,
  },

  logoText: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "900",
    color: "#0369a1",
    letterSpacing: -1,
  },

  profileImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: "#2e9cdc",
    marginLeft: 12,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 38,
  },

  header: {
    marginBottom: 44,
  },

  title: {
    fontSize: 17,
    fontWeight: "900",
    color: "#020617",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 25,
    color: "#334155",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 30,
    marginBottom: 28,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  photoCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#2e9cdc",
  },

  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#020617",
  },

  photoBox: {
    height: 260,
    borderRadius: 28,
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: "#e2e8f0",
    backgroundColor: "#f6f7f8",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    overflow: "hidden",
  },

  photoPreview: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },

  cameraCircle: {
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: "rgba(46, 156, 220, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    position: "relative",
  },

  plusIcon: {
    position: "absolute",
    top: 24,
    right: 25,
  },

  photoTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0ea5e9",
    marginBottom: 6,
  },

  photoDescription: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 21,
  },

  inputGroup: {
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: "900",
    color: "#020617",
    marginBottom: 18,
  },

  input: {
    width: "100%",
    height: 76,
    borderRadius: 16,
    backgroundColor: "#ebeef4",
    paddingHorizontal: 24,
    fontSize: 23,
    fontWeight: "700",
    color: "#020617",
  },

  inputWithSuffix: {
    width: "100%",
    height: 76,
    borderRadius: 16,
    backgroundColor: "#ebeef4",
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
  },

  inputFlex: {
    flex: 1,
    fontSize: 23,
    fontWeight: "700",
    color: "#020617",
    paddingVertical: 0,
  },

  suffix: {
    fontSize: 16,
    fontWeight: "900",
    color: "#334155",
  },

  selectInput: {
    height: 76,
    borderRadius: 16,
    backgroundColor: "#ebeef4",
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  selectText: {
    fontSize: 22,
    fontWeight: "800",
    color: "#020617",
  },

  saveButton: {
    height: 112,
    borderRadius: 34,
    backgroundColor: "#22c55e",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    marginHorizontal: 6,
    shadowColor: "#22c55e",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  saveButtonText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#ffffff",
  },

  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 10,
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    shadowColor: "#000",
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 12,
  },

  navItem: {
    width: 78,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },

  navItemActive: {
    width: 122,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0f2fe",
    borderRadius: 16,
    paddingVertical: 12,
  },

  navText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#475569",
    marginTop: 4,
    textAlign: "center",
  },

  navTextActive: {
    fontSize: 12,
    fontWeight: "800",
    color: "#075985",
    marginTop: 4,
    textAlign: "center",
  },
});