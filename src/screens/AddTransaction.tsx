import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import Constants from "expo-constants";
import { parseTransaction } from "../api/transactions";
import { MessageSquareText, Save, Clipboard, Image } from "lucide-react-native";
import { useClipboardMonitor } from "../hooks/useClipboard";

const DEMO_EMAIL = "demo@example.com";

export default function AddTransaction({
  onComplete,
  initialText,
  onTextUsed,
}: {
  onComplete: () => void;
  initialText?: string | null;
  onTextUsed?: () => void;
}) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [showClipboardHint, setShowClipboardHint] = useState(false);

  // Handle deep link text
  useEffect(() => {
    if (initialText) {
      setText(initialText);
      onTextUsed?.();
    }
  }, [initialText]);

  const { clipboardText, pasteFromClipboard, clearClipboard } = useClipboardMonitor(
    (clipText) => {
      // Auto-suggest when clipboard contains transaction-like text
      if (clipText && /\d+/.test(clipText)) {
        setShowClipboardHint(true);
      }
    }
  );

  const handlePaste = async () => {
    const clipText = await pasteFromClipboard();
    setText(clipText);
    setShowClipboardHint(false);
  };

  const handlePickImage = async () => {
    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Please allow access to your photos to use this feature"
      );
      return;
    }

    // Pick image
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      const image = result.assets[0];
      setLoading(true);

      try {
        // Create FormData for upload
        const formData = new FormData();
        formData.append("image", {
          uri: image.uri,
          type: "image/jpeg",
          name: "screenshot.jpg",
        } as any);
        formData.append("email", DEMO_EMAIL);

        // Get the correct host (same as API client)
        const host = Constants.expoConfig?.hostUri?.split(":")[0] || "localhost";
        const apiUrl = `http://${host}:3000/transactions/ocr`;

        // Upload image to backend for OCR
        const response = await fetch(apiUrl, {
          method: "POST",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        const data = await response.json();

        if (data.text) {
          setText(data.text);
          Alert.alert("Success", "Text extracted from screenshot!");
        } else {
          Alert.alert("Error", "Could not extract text from image");
        }
      } catch (error) {
        console.error(error);
        Alert.alert("Error", "Failed to process screenshot");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleParse = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      // Split by newlines to handle multiple transactions
      const lines = text.split('\n').filter(line => line.trim());

      if (lines.length === 0) {
        Alert.alert("Error", "No transactions found");
        return;
      }

      // Process each line as a separate transaction
      let successCount = 0;
      let failCount = 0;

      for (const line of lines) {
        try {
          await parseTransaction({ text: line.trim(), email: DEMO_EMAIL });
          successCount++;
        } catch (error) {
          console.error(`Failed to parse line: ${line}`, error);
          failCount++;
        }
      }

      setText("");
      clearClipboard();
      setShowClipboardHint(false);

      if (successCount > 0) {
        const message = lines.length === 1
          ? "Transaction added!"
          : `${successCount} transaction${successCount > 1 ? 's' : ''} added!${failCount > 0 ? ` (${failCount} failed)` : ''}`;
        Alert.alert("Success", message);
        onComplete();
      } else {
        Alert.alert("Error", "Could not parse any transactions");
      }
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

      <View className="mb-4">
        <Text className="text-gray-500 mb-3">
          Paste SMS, screenshot, or type text (Arabic/English)
        </Text>
        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={handlePaste}
            className="flex-1 bg-gray-100 px-4 py-3 rounded-xl flex-row items-center justify-center"
          >
            <Clipboard size={16} color="#6b7280" />
            <Text className="text-gray-600 font-medium ml-2">Paste</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handlePickImage}
            className="flex-1 bg-indigo-50 px-4 py-3 rounded-xl flex-row items-center justify-center"
          >
            <Image size={16} color="#4f46e5" />
            <Text className="text-indigo-600 font-medium ml-2">Screenshot</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showClipboardHint && (
        <TouchableOpacity
          onPress={handlePaste}
          className="bg-blue-50 p-3 rounded-2xl mb-3 flex-row items-center"
        >
          <Clipboard size={18} color="#3b82f6" />
          <Text className="text-blue-600 font-medium ml-2 flex-1">
            Detected transaction in clipboard - Tap to paste
          </Text>
        </TouchableOpacity>
      )}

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
