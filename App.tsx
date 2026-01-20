import "./global.css";
import React, { useState } from "react";
import { View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Dashboard from "./src/screens/Dashboard";
import AddTransaction from "./src/screens/AddTransaction";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-gray-50">
        <StatusBar style="dark" />
        <View className="flex-1">
          <Dashboard key={refreshKey} />
          <AddTransaction
            onComplete={() => setRefreshKey((prev) => prev + 1)}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
