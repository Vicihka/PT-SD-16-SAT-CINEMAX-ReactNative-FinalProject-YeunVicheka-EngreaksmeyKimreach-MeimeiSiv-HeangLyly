import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { BottomMenu } from "../../components/BottomMenu";
import { AppInput } from "../../components/AppInput";
import { BlockingLoader } from "../../components/BlockingLoader";
import { PrimaryButton } from "../../components/PrimaryButton";
import { ScreenHeader } from "../../components/ScreenHeader";
import { Colors } from "../../constants/Colors";
import { resetTo } from "../../navigation/navigationActions";
import { getProfile, updateProfile } from "../../network/services/AuthService";
import { getToken } from "../../network/services/TokenService";
import { logError, logInfo } from "../../utils/logger";
import { EMAIL_ERROR_MESSAGE, isValidEmail, normalizeEmail } from "../../utils/validation";

const PROFILE_CACHE_KEY = "cached_profile";

export function EditProfileScreen() {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadProfile = async () => {
    try {
      const token = await getToken();

      if (!token) {
        resetTo(navigation, "Root");
        return;
      }

      const user = await getProfile(token);
      const name =
        user.name && user.name !== user.email
          ? user.name
          : `${user.first_name} ${user.last_name}`.trim();

      setFullName(name);
      setEmail(user.email);
      await AsyncStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(user));
      logInfo("edit-profile", "Loaded profile for edit", {
        email: user.email,
      });
    } catch (error) {
      logError("edit-profile", "Load profile failed", {
        error: error instanceof Error ? error.message : String(error),
      });
    }
  };

  const handleUpdateProfile = async () => {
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

      const token = await getToken();
      const names = fullName.split(" ");

      if (!token) {
        setErrorMessage("Please login first");
        return;
      }

      const data = await updateProfile(token, {
        first_name: names[0] ?? fullName,
        last_name: names[1] ?? "",
        email: cleanEmail,
      });
      await AsyncStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data.user));
      logInfo("edit-profile", "Updated profile", { email: cleanEmail });
      navigation.navigate("Profile");
    } catch (error) {
      logError("edit-profile", "Update profile failed", {
        error: error instanceof Error ? error.message : String(error),
      });
      setErrorMessage("Update profile failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader title="Edit Profile" />
        <View style={styles.profileHead}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={62} color={Colors.cyan} />
          </View>
          <Text style={styles.name}>{fullName || "Your Name"}</Text>
          <Text style={styles.email}>{email || "Email"}</Text>
        </View>

        <AppInput
          label="Full Name"
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
        />
        <AppInput
          label="Email"
          placeholder="Email"
          value={email}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={setEmail}
        />
        <AppInput
          label="Password"
          placeholder="Password"
          value={password}
          secureTextEntry
          onChangeText={setPassword}
        />
        <AppInput
          label="Phone Number"
          placeholder="Phone Number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />

        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <PrimaryButton title="Save Changes" onPress={handleUpdateProfile} disabled={isLoading} />
        <View style={styles.bottomSpace} />
      </ScrollView>
      <BottomMenu active="Profile" />
      <BlockingLoader visible={isLoading} message="Please wait..." />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 28,
  },
  scrollContent: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingBottom: 24,
  },
  profileHead: {
    alignItems: "center",
    marginTop: 12,
    marginBottom: 46,
  },
  avatarPlaceholder: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: "800",
    marginTop: 24,
    marginBottom: 10,
    textAlign: "center",
  },
  email: {
    color: Colors.muted,
    fontSize: 16,
    textAlign: "center",
  },
  bottomSpace: {
    height: 40,
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 16,
  },
});
