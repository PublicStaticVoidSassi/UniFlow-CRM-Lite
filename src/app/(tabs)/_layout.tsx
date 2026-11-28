import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { Pfp } from '@/components/pfp';
import AppTabs from "@/components/app-tabs";
import { DrawerActions } from "@react-navigation/native";
import * as NavigationBar from "expo-navigation-bar";
import {
  DarkTheme,
  DefaultTheme,
  SplashScreen,
  ThemeProvider,
  useRootNavigation,
} from "expo-router";
import { useEffect } from "react";
import {
  Image,
  Platform,
  Pressable,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { PaperProvider } from "react-native-paper";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setVisibilityAsync("hidden");
    }
  }, []);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <PaperProvider>
        <AnimatedSplashOverlay />
        <HeaderWidget />
        <AppTabs />
      </PaperProvider>
    </ThemeProvider>
  );
}

function HeaderWidget() {
  const rootNavigation = useRootNavigation();

  const openDrawer = () => {
    rootNavigation?.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View className="flex-row items-center justify-between mt-4 px-4 py-1 shadow-lg">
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
