import { useNavigation } from "expo-router";
import { DrawerActions } from "expo-router/build/react-navigation/index.js";

const navigation = useNavigation();

export const openDrawer = () => {
  navigation.getParent()?.dispatch(DrawerActions.openDrawer());
};
