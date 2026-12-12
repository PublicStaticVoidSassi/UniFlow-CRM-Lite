import AppTabs from "@/components/app-tabs";
import { AppHeader } from "@/helpers/AppHeader";
import { SplashScreen } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <>
      <AppHeader />
      <AppTabs />
    </>
  );
}
