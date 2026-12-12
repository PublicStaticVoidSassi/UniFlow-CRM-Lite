import { LoginScreen } from "@/components/login-screen";
import { ReactNode, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { loadSession, setUnauthorizedHandler } from "./session";

export function AuthGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    loadSession()
      .then((token) => {
        if (active) setAuthenticated(Boolean(token));
      })
      .finally(() => {
        if (active) setReady(true);
      });

    setUnauthorizedHandler(() => setAuthenticated(false));

    return () => {
      active = false;
      setUnauthorizedHandler(null);
    };
  }, []);

  if (!ready) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#DC2626" />
      </View>
    );
  }

  if (!authenticated) {
    return <LoginScreen onLoggedIn={() => setAuthenticated(true)} />;
  }

  return <>{children}</>;
}
