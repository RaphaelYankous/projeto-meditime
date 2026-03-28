import { StyleSheet, TouchableOpacity, Text, TouchableOpacityProps} from "react-native";

interface Buttonprops extends TouchableOpacityProps {
    title: string;
}

export default function Button({ title, ...rest }: Buttonprops) {
  return (
    <TouchableOpacity
        style={styles.button}
        activeOpacity={.7}
        {...rest}
        >


      <Text style={styles.buttonText}>{title}</Text>


    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
