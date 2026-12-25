export function formatName(name: string | null | undefined) {
  if (!name) return "";
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function formatFullName(name: string | null | undefined) {
  if (!name) return "";
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatTime(time: string | number | null | undefined) {
  if (time === null || time === undefined || time === "") return "";
  const hour = Number(time);
  if (Number.isNaN(hour)) return String(time);
  if (hour === 0) return "12 am";
  if (hour === 12) return "12 pm";
  if (hour > 12) return `${hour - 12} pm`;
  return `${hour} am`;
}

export function formatTimeNum(time: number) {
  if (time === 0) return 12;
  if (time > 12) return time - 12;
  return time;
}
