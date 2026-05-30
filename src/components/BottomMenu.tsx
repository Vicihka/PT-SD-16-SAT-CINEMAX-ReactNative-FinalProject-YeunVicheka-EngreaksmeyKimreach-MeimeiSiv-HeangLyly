import { Keyboard, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../constants/Colors";
import { replaceWith } from "../navigation/navigationActions";

type MenuName = "Home" | "Search" | "WatchList" | "Profile";

type Props = {
  active: MenuName;
};

export function BottomMenu({ active }: Props) {
  const navigation = useNavigation();

  const switchTab = (name: MenuName) => {
    if (name === active) {
      return;
    }

    Keyboard.dismiss();
    replaceWith(navigation, name);
  };

  const items: {
    name: MenuName;
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
  }[] = [
    { name: "Home", title: "Home", icon: "home" },
    { name: "Search", title: "Search", icon: "search" },
    { name: "WatchList", title: "Watch list", icon: "bookmark-outline" },
    { name: "Profile", title: "Profile", icon: "person" },
  ];

  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = active === item.name;

        return (
          <Pressable
            key={item.name}
            style={[styles.item, isActive && styles.activeItem]}
            onPress={() => switchTab(item.name)}
          >
            <Ionicons
              name={item.icon}
              size={24}
              color={isActive ? Colors.cyan : Colors.muted}
            />
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {item.title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 76,
    borderTopWidth: 1,
    borderTopColor: Colors.cyan,
    backgroundColor: Colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  item: {
    flex: 1,
    maxWidth: 118,
    minWidth: 0,
    height: 50,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  activeItem: {
    backgroundColor: Colors.border,
    flexDirection: "row",
    gap: 7,
  },
  label: {
    color: Colors.muted,
    fontSize: 12,
    marginTop: 3,
  },
  activeLabel: {
    color: Colors.cyan,
    fontSize: 14,
    marginTop: 0,
  },
});
