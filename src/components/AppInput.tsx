import { ReactNode } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { Colors } from "../constants/Colors";

type Props = TextInputProps & {
  label: string;
  rightIcon?: ReactNode;
  error?: string;
};

export function AppInput({ label, rightIcon, error, style, ...props }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.inputBox, error && styles.errorBox]}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          placeholderTextColor={Colors.muted}
          blurOnSubmit
          style={[styles.input, style]}
          {...props}
        />
        {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 20,
  },
  inputBox: {
    height: 60,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  errorBox: {
    borderColor: Colors.red,
  },
  label: {
    position: "absolute",
    top: -12,
    left: 24,
    backgroundColor: Colors.background,
    color: Colors.text,
    fontSize: 15,
    fontWeight: "600",
    paddingHorizontal: 8,
  },
  input: {
    color: Colors.text,
    fontSize: 17,
    paddingRight: 42,
  },
  icon: {
    position: "absolute",
    right: 24,
  },
  error: {
    color: Colors.red,
    fontSize: 16,
    marginLeft: 24,
    marginTop: 10,
  },
});
