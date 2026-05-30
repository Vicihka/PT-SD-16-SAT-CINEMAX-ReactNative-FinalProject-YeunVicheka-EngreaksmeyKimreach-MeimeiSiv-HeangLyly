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
import { updatePassword } from "../../network/services/AuthService";
import { getToken } from "../../network/services/TokenService";

export function ChangePasswordScreen() {
  const navigation = useNavigation();
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isShowCurrent, setIsShowCurrent] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfirm, setIsShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChangePassword = async () => {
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

      const token = await getToken();

      if (!token) {
        setErrorMessage("Please login first");
        resetTo(navigation, "Root");
        return;
      }

      await updatePassword(token, {
        current_password: currentPassword,
        password,
        password_confirmation: confirmPassword,
      });
      navigation.navigate("Profile");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Change password failed",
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
            <Text style={styles.title}>Change Password</Text>
            <Text style={styles.subtitle}>Enter your current password</Text>
          </View>
          <AppInput
            label="Current Password"
            placeholder="Current Password"
            secureTextEntry={!isShowCurrent}
            value={currentPassword}
            onChangeText={setCurrentPassword}
            rightIcon={
              <Pressable disabled={isLoading} onPress={() => setIsShowCurrent(!isShowCurrent)}>
                <Ionicons
                  name={isShowCurrent ? "eye" : "eye-off"}
                  size={26}
                  color={Colors.muted}
                />
              </Pressable>
            }
          />
          <AppInput
            label="New Password"
            placeholder="New Password"
            secureTextEntry={!isShowPassword}
            value={password}
            onChangeText={setPassword}
            rightIcon={
              <Pressable disabled={isLoading} onPress={() => setIsShowPassword(!isShowPassword)}>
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
            secureTextEntry={!isShowConfirm}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            rightIcon={
              <Pressable disabled={isLoading} onPress={() => setIsShowConfirm(!isShowConfirm)}>
                <Ionicons
                  name={isShowConfirm ? "eye" : "eye-off"}
                  size={26}
                  color={Colors.muted}
                />
              </Pressable>
            }
          />
          <View style={styles.button}>
            {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
            <PrimaryButton title="Save" onPress={handleChangePassword} disabled={isLoading} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <BlockingLoader visible={isLoading} message="Saving password..." />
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
    marginTop: 40,
    marginBottom: 44,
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
