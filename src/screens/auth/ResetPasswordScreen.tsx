import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AppInput } from "../../components/AppInput";
import { BlockingLoader } from "../../components/BlockingLoader";
import { PrimaryButton } from "../../components/PrimaryButton";
import { ScreenHeader } from "../../components/ScreenHeader";
import { Colors } from "../../constants/Colors";
import { sendResetPasswordCode } from "../../network/services/AuthService";
import { EMAIL_ERROR_MESSAGE, isValidEmail, normalizeEmail } from "../../utils/validation";

export function ResetPasswordScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSendCode = async () => {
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
      await sendResetPasswordCode({ email: cleanEmail });
      navigation.navigate("Verification", {
        email: cleanEmail,
        type: "reset",
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Cannot send reset code",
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
          <ScreenHeader title="" />
          <View style={styles.hero}>
            <Text style={styles.title}>Reset Password</Text>
            <Text style={styles.subtitle}>Recover your account password</Text>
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
          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
          <PrimaryButton title="Next" onPress={handleSendCode} disabled={isLoading} />
        </ScrollView>
      </KeyboardAvoidingView>
      <BlockingLoader visible={isLoading} message="Sending code..." />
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
    marginTop: 56,
    marginBottom: 54,
  },
  title: {
    color: Colors.text,
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: Colors.muted,
    fontSize: 18,
    lineHeight: 26,
    textAlign: "center",
    marginTop: 14,
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 16,
  },
});
