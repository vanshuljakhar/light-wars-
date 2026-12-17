// Preserve a small amount of frame overshoot without replaying a backlog of shots.
export function nextShot(now, deadline, interval, held) {
  if (now < deadline) return null;
  const credit = held ? Math.min(now - deadline, interval / 2, 32) : 0;
  return now + interval - credit;
}

export function selectOpponent(players, selfId, mode, visionId, heading, now, tolerance) {
  const team = players.find(p => p.id === selfId)?.team;
  const rivals = players.filter(p => p.id !== selfId && !p.isBot && !p.reconnecting && p.alive &&
    (mode === 'ffa' || p.team !== team));
  if (visionId && visionId !== 'detected_person') return rivals.find(p => p.id === visionId);
  if (!Number.isFinite(heading)) return;
  let best;
  for (const rival of rivals) {
    if (!Number.isFinite(rival.seenAt) || now - rival.seenAt > 1600) continue;
    const offset = Math.abs(((heading - rival.compass + 360) % 360) - 180);
    if (offset <= tolerance) {
      best = rival;
      tolerance = offset;
    }
  }
  return best;
}

export function disposeTree(root) {
  root.removeFromParent();
  const resources = new Set();
  root.traverse(obj => {
    if (obj.geometry) resources.add(obj.geometry);
    if (Array.isArray(obj.material)) obj.material.forEach(m => resources.add(m));
    else if (obj.material) resources.add(obj.material);
  });
  resources.forEach(r => r.dispose());
}
