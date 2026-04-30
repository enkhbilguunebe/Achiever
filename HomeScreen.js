import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ActionButton from "../components/ActionButton";
import ProgressRing from "../components/ProgressRing";
import { advanceDay, failDay } from "../logic/streak";
import { getGoalieWarning } from "../logic/notifications";

const INITIAL = { mode: "goalie", currentDay: 1, longest: 1, shield: true, completed: false, completedDays: [], endOfDay: "22:00" };

export default function HomeScreen() {
  const [state, setState] = useState(INITIAL);
  const [warning, setWarning] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("appState").then(d => { if (d) setState(JSON.parse(d)); });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("appState", JSON.stringify(state));
    if (state.mode === "goalie") setWarning(getGoalieWarning(state.endOfDay, state.completed));
    else setWarning(null);
  }, [state]);

  const update = (fn) => setState(prev => fn(prev));
  const color = state.mode === "goalie" ? "#c97a10" : "#3a7d20";
  const stage = state.currentDay >= 14 ? "Momentum" : state.currentDay >= 7 ? "The Start" : "Initiation";

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0a0a0a" }} contentContainerStyle={{ padding: 24, alignItems: "center" }}>
      <View style={{ flexDirection: "row", backgroundColor: "#1a1a1a", borderRadius: 12, padding: 4, marginBottom: 24, width: "100%" }}>
        {["goalie","achiever"].map(m => (
          <TouchableOpacity key={m} onPress={() => update(s => ({...s, mode: m}))}
            style={{ flex: 1, padding: 10, borderRadius: 10, alignItems: "center", backgroundColor: state.mode === m ? color : "transparent" }}>
            <Text style={{ color: "#fff", fontWeight: "600" }}>{m === "goalie" ? "🛡️ Goalie" : "🚀 Achiever"}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={{ color: color, fontSize: 13, marginBottom: 4 }}>{stage}</Text>
      <ProgressRing day={state.currentDay} color={color} />
      <Text style={{ color: "#666", marginBottom: 20 }}>Longest streak: {state.longest} days</Text>
      {warning && (
        <View style={{ backgroundColor: "#2a1500", padding: 12, borderRadius: 10, width: "100%", marginBottom: 16 }}>
          <Text style={{ color: "#f0a030" }}>{warning}</Text>
        </View>
      )}
      {state.completed && (
        <View style={{ backgroundColor: "#0a2a0a", padding: 12, borderRadius: 10, width: "100%", marginBottom: 16 }}>
          <Text style={{ color: "#5cb85c" }}>✅ Day complete! Come back tomorrow.</Text>
        </View>
      )}
      {!state.completed && state.mode === "goalie" && (
        <>
          <ActionButton title="Survived Today" color={color} onPress={() => update(s => advanceDay({...s, completed: true}))} />
          <ActionButton title="I Slipped" color="#8B0000" onPress={() => update(s => failDay(s))} />
        </>
      )}
      {!state.completed && state.mode === "achiever" && (
        <ActionButton title="Hold to Complete Day" color={color} onLongPress={() => update(s => advanceDay({...s, completed: true}))} />
      )}
      <Text style={{ color: "#888", marginTop: 24, fontSize: 14 }}>🛡️ Shield: {state.shield ? "1 available" : "used"}</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 24, justifyContent: "center" }}>
        {Array.from({length: 21}, (_, i) => i+1).map(d => (
          <View key={d} style={{ width: 36, height: 36, borderRadius: 6, backgroundColor: state.completedDays.includes(d) ? color : d === state.currentDay ? "#333" : "#1a1a1a", borderWidth: d === state.currentDay ? 1.5 : 0, borderColor: color, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ color: "#aaa", fontSize: 11 }}>{d}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
