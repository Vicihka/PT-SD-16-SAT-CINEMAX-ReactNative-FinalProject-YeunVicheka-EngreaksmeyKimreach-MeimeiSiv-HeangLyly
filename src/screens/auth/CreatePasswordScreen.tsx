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
import type { StaticScreenProps } from "@react-navigation/native";
import { AppInput } from "../../components/AppInput";
import { BlockingLoader } from "../../components/BlockingLoader";
import { PrimaryButton } from "../../components/PrimaryButton";
import { ScreenHeader } from "../../components/ScreenHeader";
import { Colors } from "../../constants/Colors";
import { resetTo } from "../../navigation/navigationActions";
import { resetPassword } from "../../network/services/AuthService";

type Props = StaticScreenProps<{
  email: string;
  code: string;
}>;

export function CreatePasswordScreen({ route }: Props) {
  const navigation = useNavigation();
  const { email, code } = route.params;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleResetPassword = async () => {
    if (isLoading) {
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Password does not match");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");

      await resetPassword({
        email,
        code,
        password,
        password_confirmation: confirmPassword,
      });
      resetTo(navigation, "Login");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Reset password failed",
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
            <Text style={styles.title}>Create New Password</Text>
            <Text style={styles.subtitle}>Enter your new password</Text>
          </View>
          <AppInput
            label="New Password"
            placeholder="New Password"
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
          <AppInput
            label="Confirm Password"
            placeholder="Confirm Password"
            secureTextEntry={!isShowConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            rightIcon={
              <Pressable
                disabled={isLoading}
                onPress={() => setIsShowConfirmPassword(!isShowConfirmPassword)}
              >
                <Ionicons
                  name={isShowConfirmPassword ? "eye" : "eye-off"}
                  size={26}
                  color={Colors.muted}
                />
              </Pressable>
            }
          />
          <View style={styles.button}>
            {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
            <PrimaryButton title="Reset" onPress={handleResetPassword} disabled={isLoading} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <BlockingLoader visible={isLoading} message="Resetting password..." />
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
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: Colors.muted,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 14,
  },
  button: {
    marginTop: 28,
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 16,
  },
});
