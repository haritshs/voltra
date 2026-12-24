export function formatSigned(value: number) {
  if (value > 0) return `+${value}`;
  if (value < 0) return `−${Math.abs(value)}`;
  return "0";
}

export function formatJt(value: number) {
  return value.toFixed(1).replace(".", ",");
}