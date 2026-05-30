import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/Colors";

type Props = {
  visible: boolean;
  message?: string;
};

export function BlockingLoader({ visible, message = "Please wait..." }: Props) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.overlay} pointerEvents="auto">
      <View style={styles.box}>
        <ActivityIndicator color={Colors.cyan} />
        <Text style={styles.text}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    elevation: 999,
    backgroundColor: "rgba(31, 29, 43, 0.62)",
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    minWidth: 170,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 20,
  },
  text: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "700",
    marginTop: 12,
  },
});
