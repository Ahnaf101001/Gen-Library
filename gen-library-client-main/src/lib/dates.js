export const MAX_LOAN_DAYS = 30;

const pad = value => String(value).padStart(2, "0");

// Local calendar date as YYYY-MM-DD, the format date inputs use.
export function dateInDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const parse = value => (/^\d{4}-\d{2}-\d{2}$/.test(value || "") ? new Date(`${value}T00:00:00`) : null);

export function formatDate(value) {
  const date = parse(value);
  return date ? date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
}

export function daysUntil(value) {
  const date = parse(value);
  return date ? Math.round((date - parse(dateInDays(0))) / 864e5) : null;
}

export function dueStatus(value) {
  const days = daysUntil(value);
  if (days === null) return { label: "No return date", tone: "badge-ghost" };
  if (days < 0) return { label: `${-days} ${days === -1 ? "day" : "days"} overdue`, tone: "badge-error" };
  if (days === 0) return { label: "Due today", tone: "badge-warning" };
  if (days === 1) return { label: "Due tomorrow", tone: "badge-warning" };
  return { label: `${days} days left`, tone: days <= 3 ? "badge-warning" : "badge-success" };
}
