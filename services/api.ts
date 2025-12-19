import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export const API_BASE_URL =
  "https://indefatigable-tannaitic-melody.ngrok-free.dev";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000, // ⬅ tăng timeout
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * REQUEST: attach token
 */
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/**
 * RESPONSE: handle 401
 */
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.multiRemove([
        "token",
        "socket_user_id",
        "socket_sv",
      ]);

      // ⬅ quay về auth
      router.replace("/auth");
    }

    return Promise.reject(error);
  }
);

export default api;
