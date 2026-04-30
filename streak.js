export function advanceDay(state) {
  const nextDay = state.currentDay >= 21 ? 1 : state.currentDay + 1;
  const reset = state.currentDay >= 21;
  return {
    ...state,
    currentDay: nextDay,
    longest: Math.max(state.longest, state.currentDay),
    completed: false,
    shield: reset ? true : state.shield,
    completedDays: reset ? [] : state.completedDays,
  };
}
export function failDay(state) {
  if (state.shield) return { ...state, shield: false };
  return { ...state, currentDay: 1, completed: false, completedDays: [] };
}
