import { View, Text, StyleSheet } from "react-native";
import Input from "../app/components/Input";
import Button from "../app/components/Button";

export default function Index() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Bem vindo ao MediTime</Text>

      <Input placeholder="Usuario" />
      <Input placeholder="Senha" secureTextEntry />
      <Input placeholder="telefone"/>

    <Button title="Logar" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#c0b1b1",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
  },
});
