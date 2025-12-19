import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Client, IMessage } from "@stomp/stompjs";
import SockJS from "sockjs-client";

/* ======================
   Types
====================== */
type WebSocketContextType = {
  isConnected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  logout: () => Promise<void>;
  stompClient: Client | null;
};

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error("useWebSocket must be used within WebSocketProvider");
  }
  return context;
};

type Props = {
  children: ReactNode;
};

/* ======================
   Provider
====================== */
export const WebSocketProvider = ({ children }: Props) => {
  const router = useRouter();

  const [isConnected, setIsConnected] = useState(false);
  const stompClientRef = useRef<Client | null>(null);

  /* ======================
     Get auth info
  ====================== */
  const getAuthInfo = useCallback(async () => {
    const token = await AsyncStorage.getItem("token");
    const socketUserId = await AsyncStorage.getItem("socket_user_id");
    const socketSv =
      (await AsyncStorage.getItem("socket_sv")) ??
      "http://localhost:8001/ws-connect";

    return { token, socketUserId, socketSv };
  }, []);

  /* ======================
     Force logout handler
  ====================== */
  const handleForceLogout = useCallback(
    async (payload: IMessage) => {
      const message = payload.body;
      console.warn("[WebSocket] Force logout:", message);

      if (message === "LOGOUT_FORCE_NEW_LOGIN") {
        Alert.alert(
          "Đăng xuất",
          "Tài khoản của bạn đã được đăng nhập trên thiết bị khác.",
          [{ text: "OK" }]
        );

        stompClientRef.current?.deactivate();
        stompClientRef.current = null;

        await AsyncStorage.multiRemove([
          "token",
          "socket_user_id",
          "socket_sv",
        ]);

        setIsConnected(false);
        router.replace("/auth");
      }
    },
    [router]
  );

  /* ======================
     Connect socket
  ====================== */
  const connect = useCallback(async () => {
    const { token, socketUserId, socketSv } = await getAuthInfo();

    if (!token || !socketUserId) {
      console.log("[WebSocket] Missing token or socketUserId");
      return;
    }

    if (stompClientRef.current?.active) {
      console.log("[WebSocket] Already connected");
      return;
    }

    const socketUrl = socketSv
      .replace("ws://", "http://")
      .replace("wss://", "https://");

    console.log("[WebSocket] Connecting:", socketUrl);

    const client = new Client({
      webSocketFactory: () => new SockJS(socketUrl),
      connectHeaders: { token },
      debug: () => {},
      reconnectDelay: 5000,

      onConnect: () => {
        console.log("[WebSocket] Connected");
        setIsConnected(true);

        client.subscribe(
          `/user/${socketUserId}/forceLogout`,
          handleForceLogout
        );
      },

      onStompError: (frame) => {
        console.error("[WebSocket] STOMP error:", frame.body);
      },

      onWebSocketClose: () => {
        console.warn("[WebSocket] Socket closed");
        setIsConnected(false);
      },
    });

    stompClientRef.current = client;
    client.activate();
  }, [getAuthInfo, handleForceLogout]);

  /* ======================
     Disconnect socket
  ====================== */
  const disconnect = useCallback(() => {
    stompClientRef.current?.deactivate();
    stompClientRef.current = null;
    setIsConnected(false);
  }, []);

  /* ======================
     Logout
  ====================== */
  const logout = useCallback(async () => {
    disconnect();
    await AsyncStorage.multiRemove([
      "token",
      "socket_user_id",
      "socket_sv",
    ]);
    router.replace("/auth");
  }, [disconnect, router]);

  /* ======================
     Auto connect on mount
  ====================== */
  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        connect();
      }
    })();

    return () => {
      disconnect();
    };
  }, []);

  const value: WebSocketContextType = {
    isConnected,
    connect,
    disconnect,
    logout,
    stompClient: stompClientRef.current,
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
};

export default WebSocketContext;
