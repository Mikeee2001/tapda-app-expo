import React from "react";
import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Student Result System</Text>
      <Button title="Login" onPress={() => router.push("/login")} />
      <Button title="Register" onPress={() => router.push("/register")} />
    </View>
  );
}
