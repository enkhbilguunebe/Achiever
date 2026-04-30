export function getGoalieWarning(endOfDay, completed) {
  const now = new Date();
  const end = new Date();
  const [h, m] = endOfDay.split(":");
  end.setHours(parseInt(h), parseInt(m), 0);
  const diffHours = (end - now) / (1000 * 60 * 60);
  if (diffHours <= 3 && diffHours > 0 && !completed) {
    return "⚠️ Last Defense: Your streak is at risk!";
  }
  return null;
}
