import AppTabs from "@/components/app-tabs";
import { Pfp } from "@/components/pfp";
import { DrawerActions } from "@react-navigation/native";
import { SplashScreen, useRootNavigation } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <>
      <HeaderWidget />
      <AppTabs />
    </>
  );
}

function HeaderWidget() {
  const rootNavigation = useRootNavigation();

  const openDrawer = () => {
    rootNavigation?.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View className="flex-row bg-white items-center justify-between px-4 py-1 shadow-lg">
      <Pressable onPress={openDrawer}>
        <Image
          source={require("@/assets/images/splash-icon.png")}
          className="w-10 h-10"
          resizeMode="contain"
        />
      </Pressable>

      <Text className="font-bold text-3xl">U-CRM Lite</Text>
      <Pfp name="admin" />
    </View>
  );
}
