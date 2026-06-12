import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const medicamentos = [
  { id: "1", medicamento: "Dipirona", dose: "1 grama", horario: "08:00" },
  { id: "2", medicamento: "Paracetamol", dose: "400mg", horario: "10:00" },
  { id: "3", medicamento: "Ibuprofeno", dose: "500mg", horario: "11:00" },
  { id: "4", medicamento: "Amoxicilina", dose: "875mg", horario: "12:00" },
];

export default function Relatorio() {
  return (
    <SafeAreaView style={style.container}>
      <StatusBar barStyle="dark-content" />
      
      <Text style={style.titulo}>Relatório de Medicamentos Cadastrados</Text>
      
      <FlatList
        data={medicamentos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={style.card}>
            <Text style={style.nomeRemedio}>{item.medicamento}</Text>
            <Text style={style.info}>Dose: {item.dose}</Text>
            <Text style={style.info}>Horário: {item.horario}</Text>
          </View>
        )}
        contentContainerStyle={style.listContent}
      />
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#0047AB",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    // Sombra para Android e iOS
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  nomeRemedio: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 4,
  },
  info: {
    fontSize: 14,
    color: "#E0E0E0",
  },
});
