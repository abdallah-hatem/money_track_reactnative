import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { parseTransaction } from "../api/transactions";
import { MessageSquareText, Save } from "lucide-react-native";

const DEMO_EMAIL = "demo@example.com";

export default function AddTransaction({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleParse = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      await parseTransaction({ text, email: DEMO_EMAIL });
      setText("");
      Alert.alert("Success", "Transaction added!");
      onComplete();
    } catch (error) {
      Alert.alert("Error", "Could not parse text");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="bg-white p-6 rounded-t-[40px] shadow-2xl">
      <View className="flex-row items-center mb-4">
        <MessageSquareText size={24} color="#4f46e5" />
        <Text className="text-xl font-bold text-gray-900 ml-2">
          Quick Add (Bilingual)
        </Text>
      </View>

      <Text className="text-gray-500 mb-4">
        Paste your bank SMS or type text (Arabic/English)
      </Text>

      <TextInput
        className="bg-gray-50 p-4 rounded-2xl h-32 text-gray-900 text-lg"
        placeholder="e.g. Spent 50 for lunch or تم سحب 200 جنيه"
        placeholderTextColor="#9ca3af"
        multiline
        value={text}
        onChangeText={setText}
        textAlignVertical="top"
      />

      <TouchableOpacity
        className={`mt-6 p-4 rounded-2xl flex-row items-center justify-center ${loading ? "bg-indigo-300" : "bg-indigo-600"}`}
        onPress={handleParse}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <>
            <Save size={20} color="white" />
            <Text className="text-white font-bold text-lg ml-2">
              Analyze & Save
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}
