import { useEffect } from "react";
import { Redirect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

export default function Index() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("token").then((t) => {
      setToken(t);
      setReady(true);
    });
  }, []);

  if (!ready) return null;

  if (!token) return <Redirect href="/auth" />;

  return <Redirect href="/(tabs)/index" />;
}
