import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useRouter } from "expo-router";
import { loadUsers } from "./storage";
import { User } from "./types";

 function LoginScreen() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  useEffect(() => {
    const init = async () => {
      const existing = await loadUsers();
      setUsers(existing);
    };
    init();
  }, []);

  const handleLogin = () => {
    // ✅ Hardcoded admin account
    if (username === "admin" && password === "admin123") {
      router.push("/admin");
      return;
    }

    // ✅ Student accounts from storage
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
      Alert.alert("Error", "Invalid credentials.");
      return;
    }

    if (user.role === "student") {
      if (!rollNumber) {
        Alert.alert("Error", "Enter your roll number.");
        return;
      }
      router.push({ pathname: "/student", params: { rollNumber } });
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>
      <TextInput placeholder="Email / Username" value={username} onChangeText={setUsername} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TextInput placeholder="Roll Number (students only)" value={rollNumber} onChangeText={setRollNumber} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <Button title="Login" onPress={handleLogin} />
      <Button title="Register" onPress={() => router.push("/register")} />
    </View>
  );
}
export default LoginScreen;