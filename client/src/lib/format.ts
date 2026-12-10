export const formatIDR = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

export const DAY_LABELS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export type DayInfo = {
  iso: string;
  label: string;
  day: number;
  month: string;
  full: string;
};

export function dayInfo(d: Date): DayInfo {
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const label = DAY_LABELS[d.getDay()];
  const month = MONTHS[d.getMonth()];
  return {
    iso,
    label,
    day: d.getDate(),
    month,
    full: `${label}, ${d.getDate()} ${month} ${d.getFullYear()}`,
  };
}

export function todayISO() {
  return dayInfo(new Date()).iso;
}
