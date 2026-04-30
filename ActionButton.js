import React, { useRef } from "react";
import { TouchableOpacity, Text, Animated } from "react-native";
export default function ActionButton({ title, color, onPress, onLongPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const press = (v) => Animated.spring(scale, { toValue: v, useNativeDriver: true }).start();
  return (
    <Animated.View style={{ transform: [{ scale }], width: "100%" }}>
      <TouchableOpacity
        onPress={onPress}
        onLongPress={onLongPress}
        delayLongPress={1500}
        onPressIn={() => press(0.94)}
        onPressOut={() => press(1)}
        style={{ padding: 18, backgroundColor: color, borderRadius: 14, alignItems: "center", marginTop: 12 }}>
        <Text style={{ color: "#fff", fontWeight: "600", fontSize: 16 }}>{title}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
