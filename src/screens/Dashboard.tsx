import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  getBalance,
  Balance,
  setBalance as apiSetBalance,
} from "../api/balance";
import { getDailySummary } from "../api/transactions";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Clock,
  Pencil,
} from "lucide-react-native";

const DEMO_EMAIL = "demo@example.com";

export default function Dashboard() {
  const [balance, setBalance] = useState<Balance | null>(null);
  const [summary, setSummary] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [newBalance, setNewBalance] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const fetchData = async () => {
    try {
      const b = await getBalance(DEMO_EMAIL);
      const s = await getDailySummary(DEMO_EMAIL);
      setBalance(b);
      setSummary(s);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const handleUpdateBalance = async () => {
    if (!newBalance || isNaN(parseFloat(newBalance))) {
      Alert.alert("Error", "Please enter a valid number");
      return;
    }

    setIsSaving(true);
    try {
      // Use the actual userId from balance or a fallback if it's the first time
      const userId = balance?.userId || "5373f272-8054-4272-ada0-ae1da2333e69";
      await apiSetBalance(userId, parseFloat(newBalance));
      await fetchData();
      setIsEditModalVisible(false);
      setNewBalance("");
      Alert.alert("Success", "Balance updated successfully!");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to update balance");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-50 p-6"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View className="mt-10 mb-8">
        <View className="flex-row items-center justify-between">
          <Text className="text-gray-500 text-lg">Current Balance</Text>
          <TouchableOpacity
            onPress={() => {
              setNewBalance(balance?.total?.toString() || "");
              setIsEditModalVisible(true);
            }}
            className="p-2"
          >
            <Pencil size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>
        <Text className="text-5xl font-bold text-gray-900 mt-1">
          {balance?.total?.toFixed(2) ?? "0.00"} EGP
        </Text>
      </View>

      <View className="flex-row justify-between mb-8">
        <View className="bg-green-100 p-4 rounded-3xl flex-1 mr-2 flex-row items-center">
          <TrendingUp size={24} color="#16a34a" />
          <View className="ml-3">
            <Text className="text-green-800 text-xs font-medium">Income</Text>
            <Text className="text-green-900 text-lg font-bold">
              +{summary?.totalIncome ?? 0}
            </Text>
          </View>
        </View>
        <View className="bg-red-100 p-4 rounded-3xl flex-1 ml-2 flex-row items-center">
          <TrendingDown size={24} color="#dc2626" />
          <View className="ml-3">
            <Text className="text-red-800 text-xs font-medium">Expense</Text>
            <Text className="text-red-900 text-lg font-bold">
              -{summary?.totalExpense ?? 0}
            </Text>
          </View>
        </View>
      </View>

      <View>
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-900">
            Today's Activity
          </Text>
          <Clock size={20} color="#6b7280" />
        </View>

        {summary?.transactions.length === 0 ? (
          <View className="bg-white p-8 rounded-3xl items-center">
            <Text className="text-gray-400">No transactions today</Text>
          </View>
        ) : (
          summary?.transactions.map((t: any) => (
            <View
              key={t.id}
              className="bg-white p-4 rounded-3xl mb-3 flex-row justify-between items-center shadow-sm"
            >
              <View className="flex-row items-center flex-1">
                <View
                  className={`w-10 h-10 rounded-2xl items-center justify-center ${t.type === "income" ? "bg-green-50" : "bg-red-50"}`}
                >
                  <Text className="text-lg">
                    {t.category === "Food"
                      ? "🍔"
                      : t.category === "Transport"
                        ? "🚗"
                        : "📦"}
                  </Text>
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-gray-900 font-bold" numberOfLines={1} ellipsizeMode="tail">
                    {t.description}
                  </Text>
                  <Text className="text-gray-500 text-xs">{t.category}</Text>
                </View>
              </View>
              <Text
                className={`font-bold ${t.type === "income" ? "text-green-600" : "text-red-600"}`}
              >
                {t.type === "income" ? "+" : "-"}
                {t.amount}
              </Text>
            </View>
          ))
        )}
      </View>

      <Modal
        visible={isEditModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 justify-end bg-black/50"
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setIsEditModalVisible(false)}
            className="flex-1"
          />
          <View className="bg-white p-6 rounded-t-[40px] shadow-2xl">
            <Text className="text-2xl font-bold text-gray-900 mb-6">
              Update Balance
            </Text>

            <TextInput
              className="bg-gray-50 p-4 rounded-2xl text-gray-900 text-xl font-bold mb-6"
              placeholder="0.00"
              keyboardType="numeric"
              value={newBalance}
              onChangeText={setNewBalance}
              autoFocus
            />

            <View className="flex-row space-x-4">
              <TouchableOpacity
                className="flex-1 p-4 rounded-2xl bg-gray-100"
                onPress={() => setIsEditModalVisible(false)}
              >
                <Text className="text-gray-600 font-bold text-center text-lg">
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-1 p-4 rounded-2xl bg-indigo-600 ${isSaving ? "opacity-50" : ""}`}
                onPress={handleUpdateBalance}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white font-bold text-center text-lg">
                    Save
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
}
