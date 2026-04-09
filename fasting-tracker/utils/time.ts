/** Format elapsed seconds as HH:MM:SS */
export function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

/** Return elapsed seconds between a start ISO string and now */
export function elapsedSeconds(startIso: string): number {
  return Math.floor((Date.now() - new Date(startIso).getTime()) / 1000);
}

/** Return remaining seconds given a start ISO string and target hours */
export function remainingSeconds(startIso: string, targetHours: number): number {
  const targetSeconds = targetHours * 3600;
  return Math.max(0, targetSeconds - elapsedSeconds(startIso));
}

/** Format a duration in hours as "Xh Ym" */
export function formatHoursMinutes(totalHours: number): string {
  const h = Math.floor(totalHours);
  const m = Math.round((totalHours - h) * 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

/** Return a human-readable date string from an ISO string */
export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}
