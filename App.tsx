import "./global.css";
import React, { useState, useEffect } from "react";
import { View, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as Linking from "expo-linking";
import Dashboard from "./src/screens/Dashboard";
import AddTransaction from "./src/screens/AddTransaction";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [deepLinkText, setDeepLinkText] = useState<string | null>(null);

  useEffect(() => {
    // Handle deep links when app opens
    const handleDeepLink = (event: Linking.EventType) => {
      const url = event.url;
      const { queryParams } = Linking.parse(url);

      if (queryParams?.text) {
        setDeepLinkText(decodeURIComponent(queryParams.text as string));
      }
    };

    // Listen for deep links
    const subscription = Linking.addEventListener("url", handleDeepLink);

    // Check if app was opened with a deep link
    Linking.getInitialURL().then((url) => {
      if (url) {
        const { queryParams } = Linking.parse(url);
        if (queryParams?.text) {
          setDeepLinkText(decodeURIComponent(queryParams.text as string));
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-gray-50">
        <StatusBar style="dark" />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
          keyboardVerticalOffset={0}
        >
          <Dashboard key={refreshKey} />
          <AddTransaction
            onComplete={() => setRefreshKey((prev) => prev + 1)}
            initialText={deepLinkText}
            onTextUsed={() => setDeepLinkText(null)}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
