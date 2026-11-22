import { globalStyles } from "@/constants/theme";
import { ScrollView } from "react-native";
import { ThemedView } from "./themed-view";

export function ThemedPage({ children }) {
  return (
    <>
      <ThemedView style={globalStyles.container}>
        <ThemedView style={{ flex: 1, width: "100%" }}>
          <ScrollView
            style={{
              flex: 1,
              width: "100%",
              padding: 10,
              paddingTop: 100,
            }}
            contentContainerStyle={{ flexGrow: 1 }}
          >
            {children}
          </ScrollView>
        </ThemedView>
      </ThemedView>
    </>
  );
}
