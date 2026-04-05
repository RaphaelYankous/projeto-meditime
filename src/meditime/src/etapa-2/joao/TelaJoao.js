import React from "react";
import { Text, View, TouchableOpacity, StyleSheet } from "react-native";

export default function Hello() {
  return (
    <View style={styles.container}>
      <Text>Hello Universo!</Text>
      <TouchableOpacity style={styles.botaoAzul} activeOpacity={0.7}>
        <Text style={styles.textoBotao}>Clique Aqui</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20, 
  },
  botaoAzul: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});