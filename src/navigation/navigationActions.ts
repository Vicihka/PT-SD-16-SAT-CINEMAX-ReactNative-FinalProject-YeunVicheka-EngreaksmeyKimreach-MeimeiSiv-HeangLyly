import { CommonActions, StackActions } from "@react-navigation/native";

type RouteName = keyof ReactNavigation.RootParamList;
type ResetNavigation = {
  dispatch: (action: ReturnType<typeof CommonActions.reset>) => void;
};
type ReplaceNavigation = {
  dispatch: (action: ReturnType<typeof StackActions.replace>) => void;
};

export const resetTo = (
  navigation: ResetNavigation,
  name: RouteName,
) => {
  navigation.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name }],
    }),
  );
};

export const replaceWith = (
  navigation: ReplaceNavigation,
  name: RouteName,
) => {
  navigation.dispatch(StackActions.replace(name));
};
