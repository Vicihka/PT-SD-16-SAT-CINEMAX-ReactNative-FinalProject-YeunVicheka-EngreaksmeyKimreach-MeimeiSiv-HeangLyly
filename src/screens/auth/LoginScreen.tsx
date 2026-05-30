import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AppInput } from "../../components/AppInput";
import { BlockingLoader } from "../../components/BlockingLoader";
import { PrimaryButton } from "../../components/PrimaryButton";
import { ScreenHeader } from "../../components/ScreenHeader";
import { Colors } from "../../constants/Colors";
import { resetTo } from "../../navigation/navigationActions";
import { login, sendRegistrationCode } from "../../network/services/AuthService";
import { saveToken } from "../../network/services/TokenService";
import { EMAIL_ERROR_MESSAGE, isValidEmail, normalizeEmail } from "../../utils/validation";

export function LoginScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async () => {
    if (isLoading) {
      return;
    }

    const cleanEmail = normalizeEmail(email);

    if (!isValidEmail(cleanEmail)) {
      setErrorMessage(EMAIL_ERROR_MESSAGE);
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await login({ email: cleanEmail, password });
      const token = data.token ?? data.Token ?? data.access_token;

      if (token) {
        await saveToken(token);

        if (data.is_verify === false) {
          await sendRegistrationCode(token);
          navigation.navigate("Verification", {
            email: cleanEmail,
            token,
            nextScreen: "Home",
          });
        } else {
          resetTo(navigation, "Home");
        }
      } else {
        setErrorMessage(data.message ?? "Login failed");
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.safeArea}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <ScreenHeader title="Login" />
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>Hi, Welcome</Text>
            <Text style={styles.heroText}>Welcome back! Please enter your details.</Text>
          </View>
          <AppInput
            label="Email Address"
            placeholder="Email Address"
            value={email}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            onChangeText={setEmail}
          />
          <AppInput
            label="Password"
            placeholder="Password"
            secureTextEntry={!isShowPassword}
            value={password}
            onChangeText={setPassword}
            rightIcon={
              <Pressable
                disabled={isLoading}
                onPress={() => setIsShowPassword(!isShowPassword)}
              >
                <Ionicons
                  name={isShowPassword ? "eye" : "eye-off"}
                  size={26}
                  color={Colors.muted}
                />
              </Pressable>
            }
          />
          <Pressable
            style={styles.forgot}
            disabled={isLoading}
            onPress={() => navigation.navigate("ResetPassword")}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>
          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
          <PrimaryButton title="Login" onPress={handleLogin} disabled={isLoading} />
          <Pressable
            style={styles.register}
            disabled={isLoading}
            onPress={() => navigation.navigate("Register")}
          >
            <Text style={styles.registerText}>Create new account</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
      <BlockingLoader visible={isLoading} message="Signing in..." />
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
    paddingBottom: 28,
  },
  hero: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 54,
  },
  heroTitle: {
    color: Colors.text,
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
  },
  heroText: {
    color: Colors.text,
    fontSize: 18,
    textAlign: "center",
    lineHeight: 26,
  },
  forgot: {
    alignSelf: "flex-end",
    marginTop: -8,
    marginBottom: 36,
  },
  forgotText: {
    color: Colors.cyan,
    fontSize: 18,
  },
  register: {
    marginTop: 22,
    alignItems: "center",
  },
  registerText: {
    color: Colors.muted,
    fontSize: 16,
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 16,
  },
});
