import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Pressable,
  Alert,
} from "react-native";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import GoogleButton from "@/components/ui/GoogleButton";

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginForm = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ email và mật khẩu");
      return;
    }

    setLoading(true);

    // TODO: replace with real API call
    setTimeout(() => {
      Alert.alert("Thành công", `Đăng nhập với email: ${formData.email}`);
      setLoading(false);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Input
        label="Email"
        value={formData.email}
        onChangeText={(text) =>
          setFormData((prev) => ({ ...prev, email: text }))
        }
        placeholder="Nhập email của bạn"
        keyboardType="email-address"
      />

      <Input
        label="Mật khẩu"
        value={formData.password}
        onChangeText={(text) =>
          setFormData((prev) => ({ ...prev, password: text }))
        }
        placeholder="Nhập mật khẩu"
        secureTextEntry
      />

      {/* Options */}
      <View style={styles.options}>
        <View style={styles.rememberMe}>
          <Switch
            value={formData.rememberMe}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, rememberMe: value }))
            }
          />
          <Text style={styles.rememberText}>Ghi nhớ đăng nhập</Text>
        </View>

        <Pressable onPress={() => Alert.alert("Thông báo", "Chưa hỗ trợ")}>
          <Text style={styles.forgotPassword}>Quên mật khẩu?</Text>
        </Pressable>
      </View>

      <Button loading={loading} onPress={handleSubmit}>
        Đăng nhập
      </Button>

      <GoogleButton />
    </View>
  );
};

export default LoginForm;
const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  options: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  rememberMe: {
    flexDirection: "row",
    alignItems: "center",
  },
  rememberText: {
    marginLeft: 8,
    fontSize: 14,
  },
  forgotPassword: {
    fontSize: 14,
    color: "#2563eb",
  },
});
