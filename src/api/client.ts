import axios from "axios";
import Constants from "expo-constants";

// For React Native, localhost can be tricky.
// Constants.expoConfig?.hostUri usually points to the dev machine's IP.
const host = Constants.expoConfig?.hostUri?.split(":")[0] || "localhost";
const baseURL = `http://${host}:3000`;

const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
