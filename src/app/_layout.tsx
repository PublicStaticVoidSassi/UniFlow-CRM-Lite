import { Ionicons } from "@expo/vector-icons";
import * as NavigationBar from "expo-navigation-bar";
import {
  DarkTheme,
  DefaultTheme,
  router,
  ThemeProvider,
  usePathname,
} from "expo-router";
import { Drawer } from "expo-router/drawer";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { PaperProvider } from "react-native-paper";
import "../global.css";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { useEffect } from "react";
import { AuthGate } from "@/auth/auth-gate";
import { GlobalExceptionHandler } from "@/helpers/GlobalExceptionHandler";
import { GlobalModalsProvider } from "@/helpers/GlobalModal";

type MenuItem = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

const MENU_SECTIONS: MenuSection[] = [
  {
    title: "WORKSPACE",
    items: [
      {
        title: "Accueil",
        description: "Overview and statistics",
        icon: "grid-outline",
        route: "/(tabs)",
      },
      {
        title: "Analytics",
        description: "Detailed statistics",
        icon: "analytics-outline",
        route: "/(tabs)/accounts/analytics",
      },
    ],
  },
  {
    title: "RELATIONSHIP MANAGEMENT",
    items: [
      {
        title: "Prospects",
        description: "Manage potential clients",
        icon: "people-outline",
        route: "/(tabs)/prospects",
      },
      {
        title: "Contacts",
        description: "Manage clients",
        icon: "person-outline",
        route: "/(tabs)/accounts/contacts",
      },
      {
        title: "Accounts",
        description: "Manage companies",
        icon: "business-outline",
        route: "/(tabs)/accounts",
      },
      {
        title: "Opportunities",
        description: "Track your deals pipeline",
        icon: "trending-up-outline",
        route: "/(tabs)/deals",
      },
      {
        title: "Campaigns",
        description: "Marketing campaigns",
        icon: "megaphone-outline",
        route: "/(tabs)/deals/campaigns",
      },
    ],
  },
  {
    title: "PRODUCTIVITY",
    items: [
      {
        title: "Tasks",
        description: "Your pending activities",
        icon: "checkbox-outline",
        route: "/(tabs)/tasks",
      },
      {
        title: "Calls",
        description: "Your pending calls",
        icon: "call-outline",
        route: "/(tabs)/tasks/calls",
      },
      {
        title: "Meetings",
        description: "Your pending meetings",
        icon: "calendar-outline",
        route: "/(tabs)/tasks/meetings",
      },
      {
        title: "Emails",
        description: "Electronic mail",
        icon: "mail-outline",
        route: "/(tabs)/tasks/emails",
      },
    ],
  },
];

function DrawerHeader() {
  return (
    <View className="px-5 pt-14 pb-6 border-b border-gray-100">
      <View className="flex-row items-center gap-3">
        <Image
          source={require("@/assets/images/splash-icon.png")}
          className="w-11 h-11"
          resizeMode="contain"
        />

        <Text className="text-3xl font-extrabold text-[#1E293B]">
          U-CRM Lite
        </Text>
      </View>

      <View className="mt-6 flex-row items-center gap-3 bg-gray-50 p-3 rounded-xl">
        <View className="w-10 h-10 rounded-full bg-red-100 items-center justify-center">
          <Ionicons name="person" size={20} color="#DC2626" />
        </View>

        <View className="flex-1">
          <Text className="font-bold text-[#1E293B]">Welcome back!</Text>
          <Text className="text-xs text-gray-500">Manage your workspace</Text>
        </View>
      </View>
    </View>
  );
}

function DrawerSection({
  section,
  pathname,
}: {
  section: MenuSection;
  pathname: string;
}) {
  return (
    <View className="mb-5">
      <View className="flex-row items-center gap-3 px-5 mb-3">
        <Text className="text-[10px] font-extrabold tracking-widest text-gray-400">
          {section.title}
        </Text>

        <View className="flex-1 h-px bg-gray-100" />
      </View>

      {section.items.map((item) => {
        const normalizedRoute = item.route.replace("/(tabs)", "");
        const focused =
          normalizedRoute === ""
            ? pathname === "/" || pathname === "/(tabs)"
            : pathname.endsWith(normalizedRoute);

        return (
          <Pressable
            key={item.title}
            onPress={() => router.navigate(item.route as never)}
            className={`mx-3 mb-1 px-3 py-3 rounded-xl ${
              focused ? "bg-red-50" : "active:bg-gray-50"
            }`}
          >
            <View className="flex-row items-center gap-3">
              <View
                className={`w-10 h-10 rounded-xl items-center justify-center ${
                  focused ? "bg-red-100" : "bg-gray-50"
                }`}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={focused ? "#DC2626" : "#64748B"}
                />
              </View>

              <View className="flex-1">
                <Text
                  className={`text-sm font-bold ${
                    focused ? "text-red-600" : "text-slate-700"
                  }`}
                >
                  {item.title}
                </Text>

                <Text className="text-[11px] text-gray-400 mt-0.5">
                  {item.description}
                </Text>
              </View>

              {focused && (
                <View className="w-1.5 h-1.5 rounded-full bg-red-600" />
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function DrawerFooter() {
  return (
    <View className="px-5 pb-8 pt-4 border-t border-gray-100">
      <Pressable className="flex-row items-center gap-3 py-3">
        <Ionicons name="help-circle-outline" size={20} color="#64748B" />

        <Text className="text-sm font-medium text-gray-600">
          Help & Support
        </Text>
      </Pressable>

      <View className="mt-3">
        <Text className="text-xs text-gray-400 text-center">
          UniFlow CRM Lite
        </Text>

        <Text className="text-[10px] text-gray-300 text-center mt-1">
          Aimen Sassi
        </Text>
      </View>
    </View>
  );
}

export default function RootLayout() {
  const pathname = usePathname();
  const colorScheme = useColorScheme();

  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setVisibilityAsync("hidden");
    }
  }, []);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <PaperProvider>
        <GlobalModalsProvider>
          <AnimatedSplashOverlay />
          <AuthGate>
            <GlobalExceptionHandler>
              <Drawer
                screenOptions={{
                  headerShown: false,
                  drawerType: "front",
                  drawerStyle: {
                    width: 300,
                    backgroundColor: "#FFFFFF",
                  },
                  overlayColor: "rgba(15, 23, 42, 0.35)",
                  swipeEdgeWidth: 50,
                  swipeMinDistance: 10,
                }}
                drawerContent={() => (
                  <View className="flex-1 bg-white">
                    <DrawerHeader />

                    <ScrollView
                      className="flex-1"
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingTop: 20,
                        paddingBottom: 20,
                      }}
                    >
                      {MENU_SECTIONS.map((section) => (
                        <DrawerSection
                          key={section.title}
                          section={section}
                          pathname={pathname}
                        />
                      ))}
                    </ScrollView>

                    <DrawerFooter />
                  </View>
                )}
              >
                <Drawer.Screen
                  name="(tabs)"
                  options={{
                    title: "Accueil",
                    drawerLabel: "Accueil",
                  }}
                />
              </Drawer>
            </GlobalExceptionHandler>
          </AuthGate>
        </GlobalModalsProvider>
      </PaperProvider>
    </ThemeProvider>
  );
}
