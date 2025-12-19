import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  Image,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "@/contexts/ThemeContext";
import { getCurrentUser, updateUser } from "@/services/user.service";

export default function ProfileScreen() {
  const { isDark } = useTheme();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    username: "",
    full_name: "",
    bio: "",
    gender: "",
    avatar_url: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await getCurrentUser();
      if (res.status === 200) {
        setUser(res.data);
        setFormData({
          username: res.data.username ?? "",
          full_name: res.data.full_name ?? "",
          bio: res.data.bio ?? "",
          gender: res.data.gender ?? "",
          avatar_url: res.data.avatar_url ?? "",
        });
      }
    } catch {
      setError("Không thể tải thông tin người dùng");
    } finally {
      setLoading(false);
    }
  };

  const onChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const onSave = async () => {
    try {
      setSaving(true);
      await updateUser(formData);
      setUser((prev: any) => ({ ...prev, ...formData }));
      setIsEditing(false);
      setSuccess("Cập nhật thành công");
      setTimeout(() => setSuccess(null), 2500);
    } catch {
      setError("Không thể cập nhật thông tin");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6fae" />
      </View>
    );
  }

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: isDark ? "#0f0f0f" : "#ffffff" },
      ]}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        {user?.avatar_url ? (
          <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <MaterialIcons name="person" size={64} color="#ff6fae" />
          </View>
        )}
      </View>

      {/* Name */}
      <Text style={[styles.name, { color: isDark ? "#fff" : "#000" }]}>
        {user?.full_name || user?.username}
      </Text>
      <Text style={styles.username}>@{user?.username}</Text>

      {/* Alerts */}
      {success && <Text style={styles.success}>{success}</Text>}
      {error && <Text style={styles.error}>{error}</Text>}

      {/* Actions */}
      {!isEditing ? (
        <Pressable style={styles.primaryBtn} onPress={() => setIsEditing(true)}>
          <Text style={styles.primaryText}>Chỉnh sửa</Text>
        </Pressable>
      ) : (
        <View style={styles.row}>
          <Pressable style={styles.cancelBtn} onPress={() => setIsEditing(false)}>
            <Text>Hủy</Text>
          </Pressable>
          <Pressable style={styles.primaryBtn} onPress={onSave} disabled={saving}>
            {saving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryText}>Lưu</Text>
            )}
          </Pressable>
        </View>
      )}

      {/* Form */}
      <View style={styles.section}>
        <Field
          label="Tên người dùng"
          value={isEditing ? formData.username : user?.username}
          editable={isEditing}
          onChange={(v) => onChange("username", v)}
        />
        <Field
          label="Họ và tên"
          value={isEditing ? formData.full_name : user?.full_name}
          editable={isEditing}
          onChange={(v) => onChange("full_name", v)}
        />
        <Field
          label="Giới thiệu"
          value={isEditing ? formData.bio : user?.bio}
          editable={isEditing}
          multiline
          onChange={(v) => onChange("bio", v)}
        />
        {isEditing && (
          <Field
            label="Avatar URL"
            value={formData.avatar_url}
            onChange={(v) => onChange("avatar_url", v)}
          />
        )}
      </View>
    </ScrollView>
  );
}

/* ---------- Components ---------- */

function Field({
  label,
  value,
  editable,
  onChange,
  multiline,
}: any) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      {editable ? (
        <TextInput
          value={value}
          onChangeText={onChange}
          multiline={multiline}
          style={[styles.input, multiline && { height: 100 }]}
        />
      ) : (
        <Text style={styles.readonly}>{value || "Chưa cập nhật"}</Text>
      )}
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  avatarWrapper: { alignItems: "center", marginTop: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  avatarPlaceholder: {
    backgroundColor: "#ffe4f0",
    justifyContent: "center",
    alignItems: "center",
  },

  name: { fontSize: 22, fontWeight: "700", textAlign: "center", marginTop: 12 },
  username: { textAlign: "center", color: "#888", marginBottom: 16 },

  success: { color: "#16a34a", textAlign: "center", marginBottom: 8 },
  error: { color: "#dc2626", textAlign: "center", marginBottom: 8 },

  primaryBtn: {
    backgroundColor: "#ff6fae",
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: "center",
    marginVertical: 8,
  },
  primaryText: { color: "#fff", fontWeight: "600" },

  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    backgroundColor: "#e5e7eb",
    marginRight: 12,
  },

  row: { flexDirection: "row", justifyContent: "center" },

  section: { marginTop: 24 },

  label: { fontSize: 13, color: "#666", marginBottom: 6 },
  input: {
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 12,
  },
  readonly: {
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 12,
    color: "#111",
  },
});
