import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import * as NavigationBar from "expo-navigation-bar";
import {
  DarkTheme,
  DefaultTheme,
  SplashScreen,
  ThemeProvider,
} from "expo-router";
import { useEffect } from "react";
import { Platform, Pressable, Text, useColorScheme, View } from "react-native";
import { PaperProvider } from "react-native-paper";

import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setVisibilityAsync("hidden");
      // NavigationBar.  setBehaviorAsync("overlay-swipe");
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
  function ProfilePicture() {
    return (
      <Pressable className="relative w-12 h-12 rounded-full bg-red-100 items-center justify-center">
        <Text className="font-bold text-red-700">AS</Text>
        <View className="absolute right-0 top-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
      </Pressable>
    );
  }
  return (
    <>
      <View className="flex-row items-center justify-between mt-4 mb-8">
        <View>
          {/* <Text className="text-xs font-semibold tracking-widest text-slate-400">
            ESPACE COMMERCIAL
          </Text> */}

          <Text className="text-3xl font-bold text-[#1E293B] mt-2">
            Bonjour 👋
          </Text>
          {/* 
          <Text className="text-sm text-slate-500 mt-1">
            Voici votre activité commerciale.
          </Text> */}
        </View>

        <ProfilePicture />
      </View>
    </>
  );
}
