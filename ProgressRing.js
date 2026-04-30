import React from "react";
import { View, Text } from "react-native";
export default function ProgressRing({ day, color }) {
  return (
    <View style={{ width: 160, height: 160, borderRadius: 80, borderWidth: 12, borderColor: color, justifyContent: "center", alignItems: "center", marginVertical: 20 }}>
      <Text style={{ color: "#fff", fontSize: 32, fontWeight: "600" }}>{day}</Text>
      <Text style={{ color: "#aaa", fontSize: 14 }}>of 21</Text>
    </View>
  );
}
