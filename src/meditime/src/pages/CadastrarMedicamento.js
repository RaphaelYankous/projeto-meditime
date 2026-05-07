import React, { useState } from "react";
import {
  Alert,
  Image,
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

export default function NewMedicationScreen() {
  const [imageUri, setImageUri] = useState(null);
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("De 8 em 8 horas");
  const [startDate, setStartDate] = useState("");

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

  function handleSave() {
    if (!medicineName || !dosage || !startDate) {
      Alert.alert("Atenção", "Preencha todos os campos obrigatórios.");
      return;
    }

    Alert.alert("Sucesso", "Medicamento salvo com sucesso!");
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 140 + bottomSpace },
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
            <Text style={styles.label}>Início do Tratamento</Text>

            <View style={styles.inputWithSuffix}>
              <TextInput
                value={startDate}
                onChangeText={setStartDate}
                placeholder="mm/dd/yyyy"
                placeholderTextColor="#020617"
                keyboardType="numbers-and-punctuation"
                style={styles.inputFlex}
              />

              <MaterialIcons name="calendar-today" size={24} color="#475569" />
            </View>
          </View>
        </View>

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Ionicons name="checkmark-circle" size={34} color="#ffffff" />
          <Text style={styles.saveButtonText}>SALVAR</Text>
        </Pressable>
      </ScrollView>

      <Pressable style={[styles.sosButton, { bottom: 24 + bottomSpace }]}>
        <MaterialIcons name="emergency" size={34} color="#ffffff" />
        <Text style={styles.sosText}>SOS</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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

  sosButton: {
    position: "absolute",
    right: 30,
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#ef4444",
    borderWidth: 4,
    borderColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
    zIndex: 10,
  },

  sosText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 1.5,
    marginTop: 2,
  },
});