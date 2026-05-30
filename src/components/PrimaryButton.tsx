import { Keyboard, Pressable, StyleSheet, Text } from "react-native";
import { Colors } from "../constants/Colors";

type Props = {
  title: string;
  onPress: () => void;
  outline?: boolean;
  disabled?: boolean;
};

export function PrimaryButton({ title, onPress, outline = false, disabled = false }: Props) {
  const handlePress = () => {
    Keyboard.dismiss();
    onPress();
  };

  return (
    <Pressable
      style={[
        styles.button,
        outline ? styles.outline : styles.filled,
        disabled && styles.disabled,
      ]}
      onPress={handlePress}
      disabled={disabled}
    >
      <Text style={[styles.text, outline && styles.outlineText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  filled: {
    backgroundColor: Colors.cyan,
  },
  outline: {
    borderWidth: 1,
    borderColor: Colors.cyan,
  },
  text: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "600",
  },
  outlineText: {
    color: Colors.cyan,
  },
  disabled: {
    opacity: 0.6,
  },
});
