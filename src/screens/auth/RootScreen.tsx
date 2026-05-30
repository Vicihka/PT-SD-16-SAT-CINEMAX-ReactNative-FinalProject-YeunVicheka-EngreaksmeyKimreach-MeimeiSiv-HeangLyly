import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Colors } from "../../constants/Colors";

export function RootScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.logoBox}>
          <View style={styles.tv}>
            <View style={styles.antennaLeft} />
            <View style={styles.antennaRight} />
            <Text style={styles.cn}>CN</Text>
          </View>
          <Text style={styles.logo}>CINEMAX</Text>
          <Text style={styles.subtitle}>
            Enter your registered{"\n"}Phone Number to Sign Up
          </Text>
        </View>

        <PrimaryButton title="Sign Up" onPress={() => navigation.navigate("Register")} />
        <Pressable style={styles.loginRow} onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginText}>
            I already have an account? <Text style={styles.link}>Login</Text>
          </Text>
        </Pressable>

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>Or Sign up with</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.socialRow}>
          <Pressable style={[styles.social, styles.google]}>
            <Ionicons name="logo-google" size={36} color="#4285f4" />
          </Pressable>
          <Pressable style={styles.social}>
            <Ionicons name="logo-apple" size={36} color={Colors.text} />
          </Pressable>
          <Pressable style={[styles.social, styles.facebook]}>
            <Ionicons name="logo-facebook" size={40} color={Colors.text} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingHorizontal: 28,
    justifyContent: "center",
    paddingVertical: 28,
  },
  logoBox: {
    alignItems: "center",
    marginBottom: 58,
  },
  tv: {
    width: 112,
    height: 78,
    borderWidth: 10,
    borderColor: Colors.cyan,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 44,
  },
  antennaLeft: {
    position: "absolute",
    top: -38,
    left: 36,
    width: 7,
    height: 46,
    backgroundColor: Colors.cyan,
    transform: [{ rotate: "-42deg" }],
  },
  antennaRight: {
    position: "absolute",
    top: -38,
    right: 36,
    width: 7,
    height: 46,
    backgroundColor: Colors.cyan,
    transform: [{ rotate: "42deg" }],
  },
  cn: {
    color: Colors.background,
    backgroundColor: Colors.cyan,
    padding: 10,
    borderRadius: 8,
    fontSize: 22,
    fontWeight: "800",
  },
  logo: {
    color: Colors.text,
    fontSize: 34,
    letterSpacing: 2,
    fontWeight: "800",
    marginBottom: 18,
  },
  subtitle: {
    color: Colors.muted,
    fontSize: 19,
    lineHeight: 28,
    textAlign: "center",
    fontWeight: "700",
  },
  loginRow: {
    alignItems: "center",
    marginTop: 36,
    marginBottom: 54,
  },
  loginText: {
    color: Colors.muted,
    fontSize: 18,
    textAlign: "center",
  },
  link: {
    color: Colors.cyan,
    fontWeight: "700",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 36,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    color: Colors.muted,
    fontSize: 17,
    marginHorizontal: 18,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  social: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  google: {
    backgroundColor: "#f1f5f8",
  },
  facebook: {
    backgroundColor: "#4267b2",
  },
});
