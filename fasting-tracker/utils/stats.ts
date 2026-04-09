import { FastingRecord, FastingStats } from '../types/fasting';

export function computeStats(records: FastingRecord[]): FastingStats {
  if (records.length === 0) {
    return { totalFasts: 0, totalHours: 0, currentStreak: 0, bestStreak: 0, avgDuration: 0, successRate: 0 };
  }

  const completed = records.filter((r) => r.completed);
  const totalHours = completed.reduce((sum, r) => {
    if (!r.endTime) return sum;
    return sum + (new Date(r.endTime).getTime() - new Date(r.startTime).getTime()) / 3_600_000;
  }, 0);

  const successRate = Math.round((completed.length / records.length) * 100);
  const avgDuration = completed.length > 0 ? totalHours / completed.length : 0;

  // Streak calculation (consecutive days with a completed fast)
  const completedDays = new Set(
    completed.map((r) => new Date(r.startTime).toISOString().slice(0, 10))
  );
  const sortedDays = [...completedDays].sort().reverse();

  let currentStreak = 0;
  let bestStreak = 0;
  let streak = 0;
  let prev: Date | null = null;

  for (const day of sortedDays) {
    const d = new Date(day);
    if (prev === null) {
      streak = 1;
    } else {
      const diff = (prev.getTime() - d.getTime()) / 86_400_000;
      streak = diff === 1 ? streak + 1 : 1;
    }
    if (streak > bestStreak) bestStreak = streak;
    prev = d;
  }

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  if (completedDays.has(today) || completedDays.has(yesterday)) {
    let cur = 0;
    let d = new Date(completedDays.has(today) ? today : yesterday);
    while (completedDays.has(d.toISOString().slice(0, 10))) {
      cur++;
      d = new Date(d.getTime() - 86_400_000);
    }
    currentStreak = cur;
  }

  return {
    totalFasts: records.length,
    totalHours: Math.round(totalHours * 10) / 10,
    currentStreak,
    bestStreak,
    avgDuration: Math.round(avgDuration * 10) / 10,
    successRate,
  };
}
