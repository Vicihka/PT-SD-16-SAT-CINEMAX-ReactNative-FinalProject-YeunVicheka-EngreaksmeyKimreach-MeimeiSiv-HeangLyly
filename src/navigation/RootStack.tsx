import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { StaticParamList } from "@react-navigation/native";

import { RootScreen } from "../screens/auth/RootScreen";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { RegisterScreen } from "../screens/auth/RegisterScreen";
import { ResetPasswordScreen } from "../screens/auth/ResetPasswordScreen";
import { CreatePasswordScreen } from "../screens/auth/CreatePasswordScreen";
import { VerificationScreen } from "../screens/auth/VerificationScreen";
import { HomeScreen } from "../screens/home/HomeScreen";
import { MovieDetailScreen } from "../screens/home/MovieDetailScreen";
import { SearchScreen } from "../screens/search/SearchScreen";
import { WatchListScreen } from "../screens/watchlist/WatchListScreen";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { EditProfileScreen } from "../screens/profile/EditProfileScreen";
import { ChangePasswordScreen } from "../screens/profile/ChangePasswordScreen";

export const RootStack = createNativeStackNavigator({
  initialRouteName: "Root",
  screens: {
    Root: {
      screen: RootScreen,
      options: { headerShown: false },
    },
    Login: {
      screen: LoginScreen,
      options: { headerShown: false },
    },
    Register: {
      screen: RegisterScreen,
      options: { headerShown: false },
    },
    ResetPassword: {
      screen: ResetPasswordScreen,
      options: { headerShown: false },
    },
    CreatePassword: {
      screen: CreatePasswordScreen,
      options: { headerShown: false },
    },
    Verification: {
      screen: VerificationScreen,
      options: { headerShown: false },
    },
    Home: {
      screen: HomeScreen,
      options: { headerShown: false, animation: "none" },
    },
    MovieDetail: {
      screen: MovieDetailScreen,
      options: { headerShown: false, animation: "slide_from_right" },
    },
    Search: {
      screen: SearchScreen,
      options: { headerShown: false, animation: "none" },
    },
    WatchList: {
      screen: WatchListScreen,
      options: { headerShown: false, animation: "none" },
    },
    Profile: {
      screen: ProfileScreen,
      options: { headerShown: false, animation: "none" },
    },
    EditProfile: {
      screen: EditProfileScreen,
      options: { headerShown: false, animation: "slide_from_right" },
    },
    ChangePassword: {
      screen: ChangePasswordScreen,
      options: { headerShown: false, animation: "slide_from_right" },
    },
  },
});

export type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
