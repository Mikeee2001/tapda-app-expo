import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useRouter } from "expo-router";
import { loadUsers, saveUsers } from "./storage";
import { User } from "./types";

export default function RegisterScreen() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const init = async () => {
      const existing = await loadUsers();
      setUsers(existing);
    };
    init();
  }, []);

  const handleRegister = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter username and password.");
      return;
    }
    if (users.some(u => u.username === username)) {
      Alert.alert("Error", "Username already exists.");
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      password,
      role: "student", // Only students can register
    };

    const updated = [...users, newUser];
    setUsers(updated);
    await saveUsers(updated);
    Alert.alert("Success", "Student account registered!");
    router.push("/login");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Register (Students Only)</Text>
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <Button title="Register" onPress={handleRegister} />
    </View>
  );
}
