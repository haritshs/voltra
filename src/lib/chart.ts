export function smoothPath(points: { x: number; y: number }[]) {
  return points.reduce((d, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    const prev = points[i - 1];
    const midX = (prev.x + point.x) / 2;
    return `${d} C ${midX} ${prev.y} ${midX} ${point.y} ${point.x} ${point.y}`;
  }, "");
}