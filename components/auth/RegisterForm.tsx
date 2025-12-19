import { useState } from "react";
import { View, Alert } from "react-native";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import GoogleButton from "@/components/ui/GoogleButton";

interface Props {
  onSwitchToLogin: () => void;
}

const RegisterForm: React.FC<Props> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Lỗi", "Mật khẩu phải có ít nhất 8 ký tự");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Lỗi", "Mật khẩu xác nhận không khớp");
      return;
    }

    setLoading(true);

    // Giả lập API call
    setTimeout(() => {
      Alert.alert("Thành công", `Đăng ký thành công! Chào mừng ${name}`);
      setLoading(false);
      onSwitchToLogin();
    }, 1500);
  };

  return (
    <View>
      <Input
        label="Họ và tên"
        value={formData.name}
        onChangeText={(text) =>
          setFormData((prev) => ({ ...prev, name: text }))
        }
        placeholder="Nhập họ và tên"
      />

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
        placeholder="Tạo mật khẩu (tối thiểu 8 ký tự)"
        secureTextEntry
      />

      <Input
        label="Xác nhận mật khẩu"
        value={formData.confirmPassword}
        onChangeText={(text) =>
          setFormData((prev) => ({ ...prev, confirmPassword: text }))
        }
        placeholder="Nhập lại mật khẩu"
        secureTextEntry
      />

      <Button loading={loading} onPress={handleSubmit}>
        Đăng ký
      </Button>

      <GoogleButton />
    </View>
  );
};

export default RegisterForm;
