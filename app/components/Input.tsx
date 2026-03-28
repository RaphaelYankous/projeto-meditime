import { StyleSheet, TextInput, TextInputProps } from "react-native";

interface Inputprops extends TextInputProps {
    placeholder: string;
}

export default function Input({ placeholder, ...rest }: Inputprops) {
  return (
      <TextInput
         style={styles.input}
         placeholder={placeholder}
         {...rest}
         />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
}});
