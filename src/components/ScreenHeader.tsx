import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../constants/Colors";
import { resetTo } from "../navigation/navigationActions";

type Props = {
  title: string;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
  showBack?: boolean;
};

export function ScreenHeader({
  title,
  rightIcon,
  onRightPress,
  showBack = true,
}: Props) {
  const navigation = useNavigation();

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    resetTo(navigation, "Home");
  };

  return (
    <View style={styles.header}>
      <View style={styles.sideBox}>
        {showBack ? (
          <Pressable style={styles.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={30} color={Colors.text} />
          </Pressable>
        ) : null}
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rightBox}>
        {rightIcon ? (
          <Pressable style={styles.rightButton} onPress={onRightPress}>
            <Ionicons name={rightIcon} size={24} color={Colors.text} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sideBox: {
    width: 48,
    alignItems: "center",
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
  rightBox: {
    width: 48,
    alignItems: "center",
  },
  rightButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
