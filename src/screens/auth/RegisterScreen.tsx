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
import { register } from "../../network/services/AuthService";
import { saveToken } from "../../network/services/TokenService";
import { EMAIL_ERROR_MESSAGE, isValidEmail, normalizeEmail } from "../../utils/validation";

export function RegisterScreen() {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isAgree, setIsAgree] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = async () => {
    if (isLoading) {
      return;
    }

    const cleanEmail = normalizeEmail(email);
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();

    if (!cleanFirstName || !cleanLastName) {
      setErrorMessage("Please enter first name and last name");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setErrorMessage(EMAIL_ERROR_MESSAGE);
      return;
    }

    if (!isAgree) {
      setErrorMessage("Please agree to Terms and Privacy Policy");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await register({
        first_name: cleanFirstName,
        last_name: cleanLastName,
        email: cleanEmail,
        password,
        password_confirmation: password,
        remember: false,
      });
      const token = data.token ?? data.Token ?? data.access_token;

      if (token) {
        await saveToken(token);
        navigation.navigate("Verification", {
          email: cleanEmail,
          token,
          nextScreen: "Root",
        });
      } else {
        setErrorMessage(data.message ?? "Register failed");
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Register failed",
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
          <ScreenHeader title="Sign Up" />
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>Let's get started</Text>
            <Text style={styles.heroText}>The latest movies and series are here</Text>
          </View>
          <AppInput
            label="First Name"
            placeholder="First Name"
            value={firstName}
            onChangeText={setFirstName}
          />
          <AppInput
            label="Last Name"
            placeholder="Last Name"
            value={lastName}
            onChangeText={setLastName}
          />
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
            style={styles.termsRow}
            disabled={isLoading}
            onPress={() => setIsAgree(!isAgree)}
          >
            <View style={[styles.checkbox, isAgree && styles.checked]}>
              {isAgree ? <Ionicons name="checkmark" size={20} color={Colors.text} /> : null}
            </View>
            <Text style={styles.terms}>
              I agree to the <Text style={styles.link}>Terms and Services</Text>
              {"\n"}and <Text style={styles.link}>Privacy Policy</Text>
            </Text>
          </Pressable>
          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
          <PrimaryButton title="Sign Up" onPress={handleRegister} disabled={isLoading} />
        </ScrollView>
      </KeyboardAvoidingView>
      <BlockingLoader visible={isLoading} message="Creating account..." />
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
    marginTop: 24,
    marginBottom: 44,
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
    lineHeight: 26,
    textAlign: "center",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    marginBottom: 34,
  },
  checkbox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.muted,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  checked: {
    backgroundColor: Colors.cyan,
    borderColor: Colors.cyan,
  },
  terms: {
    color: Colors.muted,
    flex: 1,
    fontSize: 16,
    lineHeight: 25,
  },
  link: {
    color: Colors.cyan,
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 16,
  },
});
