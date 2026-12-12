import { login, loginErrorMessage } from "@/auth/login";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export function LoginScreen({ onLoggedIn }: { onLoggedIn: () => void }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!userName.trim() || !password) {
      setError("Please enter your username and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await login(userName.trim(), password);
      onLoggedIn();
    } catch (e) {
      setError(loginErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center mb-8">
          <View className="w-16 h-16 rounded-2xl bg-red-50 items-center justify-center">
            <Ionicons name="lock-closed-outline" size={30} color="#DC2626" />
          </View>
          <Text className="text-2xl font-bold text-gray-900 mt-4">
            Welcome back
          </Text>
          <Text className="text-sm text-gray-500 mt-1">
            Sign in to U-CRM Lite
          </Text>
        </View>

        <View className="mb-4">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Username or email
          </Text>
          <TextInput
            value={userName}
            onChangeText={setUserName}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            placeholder="you@example.com"
            placeholderTextColor="#9CA3AF"
            editable={!loading}
            className="h-12 rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900"
          />
        </View>

        <View className="mb-2">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Password
          </Text>
          <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-4">
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholder="Your password"
              placeholderTextColor="#9CA3AF"
              editable={!loading}
              onSubmitEditing={submit}
              returnKeyType="go"
              className="h-12 flex-1 text-base text-gray-900"
            />
            <Pressable
              onPress={() => setShowPassword((value) => !value)}
              hitSlop={8}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#9CA3AF"
              />
            </Pressable>
          </View>
        </View>

        {error ? (
          <View className="mt-3 rounded-xl bg-red-50 px-4 py-3">
            <Text className="text-sm text-red-700">{error}</Text>
          </View>
        ) : null}

        <Pressable
          onPress={submit}
          disabled={loading}
          className={`mt-6 h-12 rounded-xl items-center justify-center flex-row gap-2 ${
            loading ? "bg-red-300" : "bg-red-600"
          }`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name="log-in-outline" size={19} color="white" />
              <Text className="text-white font-bold">Sign in</Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
