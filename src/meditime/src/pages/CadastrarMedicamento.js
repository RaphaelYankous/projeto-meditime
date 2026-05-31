import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const BASE_URL = "https://meditime-api.onrender.com";

const FREQUENCY_OPTIONS = [
  "De 8 em 8 horas",
  "De 12 em 12 horas",
  "Uma vez ao dia",
  "A cada 6 horas",
  "Personalizado",
];

export default function CadastrarMedicamento() {
  const [imageUri, setImageUri] = useState(null);
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("De 8 em 8 horas");
  const [isCustomFrequency, setIsCustomFrequency] = useState(false);
  const [customFrequencyValue, setCustomFrequencyValue] = useState("");
  const [showFrequencyOptions, setShowFrequencyOptions] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [medicamentos, setMedicamentos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [horarioDose, setHorarioDose] = useState("");
  const insets = useSafeAreaInsets();
  const bottomSpace = Math.max(insets.bottom, 16);
  const formatarHorario = (texto) => {
    let apenasNumeros = texto.replace(/\D/g, '');

    if (apenasNumeros.length > 4) {
      apenasNumeros = apenasNumeros.slice(0, 4);
    }

    if (apenasNumeros.length > 2) {
      apenasNumeros = apenasNumeros.replace(/(\d{2})(\d)/, '$1:$2');
    }

    setHorarioDose(apenasNumeros);
  };


  useEffect(() => {
    carregarMedicamentos();
  }, []);

  async function carregarMedicamentos() {
    try {
      const response = await fetch(`${BASE_URL}/medicamentos`);
      const data = await response.json();

      setMedicamentos(data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os medicamentos.");
    }
  }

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
    setShowFrequencyOptions(!showFrequencyOptions);
  }

  function handleSelectFrequency(option) {
    if (option === "Personalizado") {
      setIsCustomFrequency(true);
      setFrequency("Personalizado");
      setCustomFrequencyValue("");
    } else {
      setIsCustomFrequency(false);
      setFrequency(option);
      setCustomFrequencyValue("");
    }

    setShowFrequencyOptions(false);
  }

  function handleChangeCustomFrequency(text) {
    const onlyNumbers = text.replace(/\D/g, "").slice(0, 2);

    if (!onlyNumbers) {
      setCustomFrequencyValue("");
      return;
    }

    const numberValue = Number(onlyNumbers);

    if (numberValue > 24) {
      setCustomFrequencyValue("24");
      return;
    }

    setCustomFrequencyValue(onlyNumbers);
  }

  function handleChangeStartDate(text) {
    const onlyNumbers = text.replace(/\D/g, "").slice(0, 8);

    let formattedDate = onlyNumbers;

    if (onlyNumbers.length > 4) {
      formattedDate = `${onlyNumbers.slice(0, 2)}/${onlyNumbers.slice(
        2,
        4
      )}/${onlyNumbers.slice(4)}`;
    } else if (onlyNumbers.length > 2) {
      formattedDate = `${onlyNumbers.slice(0, 2)}/${onlyNumbers.slice(2)}`;
    }

    setStartDate(formattedDate);
  }

  function limparFormulario() {
    setImageUri(null);
    setMedicineName("");
    setDosage("");
    setFrequency("De 8 em 8 horas");
    setIsCustomFrequency(false);
    setCustomFrequencyValue("");
    setShowFrequencyOptions(false);
    setStartDate("");
    setEditingId(null);
  }

  async function handleSave() {
    if (!medicineName || !dosage || !startDate) {
      Alert.alert("Atenção", "Preencha todos os campos obrigatórios.");
      return;
    }

    const customFrequencyNumber = Number(customFrequencyValue);

    if (isCustomFrequency && !customFrequencyValue) {
      Alert.alert("Atenção", "Informe o intervalo personalizado.");
      return;
    }

    if (
      isCustomFrequency &&
      (customFrequencyNumber <= 0 || customFrequencyNumber > 24)
    ) {
      Alert.alert("Atenção", "O intervalo deve ser entre 1 e 24 horas.");
      return;
    }

    const finalFrequency = isCustomFrequency
      ? `A cada ${customFrequencyValue} horas`
      : frequency;

    const medicamento = {
      nome: medicineName,
      dosagem: dosage,
      frequencia: finalFrequency,
      inicioTratamento: startDate,
      horario: horarioDose,
      fotoUri: imageUri,
      emTratamento: true,
    };

    try {
      if (editingId) {
        await fetch(`${BASE_URL}/medicamentos/${editingId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(medicamento),
        });

        Alert.alert("Sucesso", "Medicamento atualizado com sucesso!");
      } else {
        await fetch(`${BASE_URL}/medicamentos`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(medicamento),
        });

        Alert.alert("Sucesso", "Medicamento salvo com sucesso!");
      }

      limparFormulario();
      carregarMedicamentos();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o medicamento.");
    }
  }

  function handleEdit(medicamento) {
    const presetOptions = FREQUENCY_OPTIONS.filter(
      (option) => option !== "Personalizado"
    );

    const isPresetFrequency = presetOptions.includes(medicamento.frequencia);

    setEditingId(medicamento.id);
    setMedicineName(medicamento.nome);
    setDosage(medicamento.dosagem);
    setStartDate(medicamento.inicioTratamento);
    setImageUri(medicamento.fotoUri || null);

    if (isPresetFrequency) {
      setFrequency(medicamento.frequencia);
      setIsCustomFrequency(false);
      setCustomFrequencyValue("");
    } else {
      const customValue = String(medicamento.frequencia || "").replace(
        /\D/g,
        ""
      );

      setFrequency("Personalizado");
      setIsCustomFrequency(true);
      setCustomFrequencyValue(customValue);
    }
  }

  function handleDelete(id) {
    Alert.alert(
      "Excluir medicamento",
      "Tem certeza que deseja excluir este medicamento?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await fetch(`${BASE_URL}/medicamentos/${id}`, {
                method: "DELETE",
              });

              carregarMedicamentos();
              Alert.alert("Sucesso", "Medicamento excluído com sucesso!");
            } catch (error) {
              Alert.alert("Erro", "Não foi possível excluir o medicamento.");
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 40 + bottomSpace },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {editingId ? "Editar Medicamento" : "Novo Medicamento"}
          </Text>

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

              <Ionicons
                name={showFrequencyOptions ? "chevron-up" : "chevron-down"}
                size={26}
                color="#475569"
              />
            </Pressable>

            {showFrequencyOptions && (
              <View style={styles.frequencyOptions}>
                {FREQUENCY_OPTIONS.map((option) => (
                  <Pressable
                    key={option}
                    style={[
                      styles.frequencyOption,
                      frequency === option && styles.frequencyOptionSelected,
                    ]}
                    onPress={() => handleSelectFrequency(option)}
                  >
                    <Text
                      style={[
                        styles.frequencyOptionText,
                        frequency === option &&
                        styles.frequencyOptionTextSelected,
                      ]}
                    >
                      {option}
                    </Text>

                    {frequency === option && (
                      <Ionicons name="checkmark" size={22} color="#2e9cdc" />
                    )}
                  </Pressable>
                ))}
              </View>
            )}

            {isCustomFrequency && (
              <View style={styles.customFrequencyBox}>
                <Text style={styles.customFrequencyLabel}>
                  Informe o intervalo em horas
                </Text>

                <View style={styles.inputWithSuffix}>
                  <TextInput
                    value={customFrequencyValue}
                    onChangeText={handleChangeCustomFrequency}
                    placeholder="Ex: 5"
                    placeholderTextColor="#94a3b8"
                    keyboardType="numeric"
                    style={styles.inputFlex}
                  />

                  <Text style={styles.suffix}>horas</Text>
                </View>
              </View>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Início do Tratamento</Text>

            <View style={styles.inputWithSuffix}>
              <TextInput
                value={startDate}
                onChangeText={handleChangeStartDate}
                placeholder="dd/mm/aaaa"
                placeholderTextColor="#94a3b8"
                keyboardType="numeric"
                maxLength={10}
                style={styles.inputFlex}
              />

              <MaterialIcons name="calendar-today" size={24} color="#475569" />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Ex: 08:00"
                value={horarioDose}
                onChangeText={formatarHorario}
                keyboardType="numeric"
                maxLength={5}
              />
            </View>

          </View>
        </View>

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Ionicons name="checkmark-circle" size={34} color="#ffffff" />

          <Text style={styles.saveButtonText}>
            {editingId ? "ATUALIZAR" : "SALVAR"}
          </Text>
        </Pressable>

        {editingId && (
          <Pressable style={styles.cancelButton} onPress={limparFormulario}>
            <Text style={styles.cancelButtonText}>Cancelar edição</Text>
          </Pressable>
        )}

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Medicamentos cadastrados</Text>
        </View>

        {medicamentos.length === 0 ? (
          <Text style={styles.emptyText}>Nenhum medicamento cadastrado.</Text>
        ) : (
          medicamentos.map((medicamento) => (
            <View key={medicamento.id} style={styles.medicineItem}>
              {medicamento.fotoUri ? (
                <Image
                  source={{ uri: medicamento.fotoUri }}
                  style={styles.medicineImage}
                />
              ) : (
                <View style={styles.medicineImagePlaceholder}>
                  <Ionicons name="medkit" size={28} color="#2e9cdc" />
                </View>
              )}

              <View style={styles.medicineInfo}>
                <Text style={styles.medicineName}>{medicamento.nome}</Text>

                <Text style={styles.medicineText}>
                  Dosagem: {medicamento.dosagem} mg
                </Text>

                <Text style={styles.medicineText}>
                  Frequência: {medicamento.frequencia}
                </Text>

                <Text style={styles.medicineText}>
                  Início: {medicamento.inicioTratamento}
                </Text>
              </View>

              <View style={styles.actions}>
                <Pressable onPress={() => handleEdit(medicamento)}>
                  <Ionicons name="create-outline" size={28} color="#2563eb" />
                </Pressable>

                <Pressable onPress={() => handleDelete(medicamento.id)}>
                  <Ionicons name="trash-outline" size={28} color="#dc2626" />
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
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

  frequencyOptions: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    overflow: "hidden",
  },

  frequencyOption: {
    minHeight: 58,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },

  frequencyOptionSelected: {
    backgroundColor: "rgba(46, 156, 220, 0.12)",
  },

  frequencyOptionText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#334155",
  },

  frequencyOptionTextSelected: {
    color: "#2e9cdc",
    fontWeight: "900",
  },

  customFrequencyBox: {
    marginTop: 18,
  },

  customFrequencyLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: "#334155",
    marginBottom: 12,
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

  cancelButton: {
    height: 58,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#94a3b8",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    marginBottom: 24,
  },

  cancelButtonText: {
    fontSize: 17,
    fontWeight: "900",
    color: "#475569",
  },

  listHeader: {
    marginTop: 34,
    marginBottom: 18,
  },

  listTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#020617",
  },

  emptyText: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 30,
  },

  medicineItem: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  medicineImage: {
    width: 62,
    height: 62,
    borderRadius: 16,
    marginRight: 14,
  },

  medicineImagePlaceholder: {
    width: 62,
    height: 62,
    borderRadius: 16,
    marginRight: 14,
    backgroundColor: "rgba(46, 156, 220, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  medicineInfo: {
    flex: 1,
  },

  medicineName: {
    fontSize: 17,
    fontWeight: "900",
    color: "#020617",
    marginBottom: 4,
  },

  medicineText: {
    fontSize: 13,
    color: "#475569",
    marginBottom: 2,
  },

  actions: {
    gap: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});