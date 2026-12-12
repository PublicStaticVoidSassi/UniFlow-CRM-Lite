import { Currency } from "@/proxy/moneys";

export function enumLabel(
  values: { [key: number]: string },
  value?: number | null,
): string {
  if (value === null || value === undefined) return "—";
  if (!Number.isFinite(value)) return "Unknown";
  return values[value] ?? String(value);
}

export function formatDate(value?: string | null): string {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDateTime(value?: string | null): string {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatMoney(
  value?: number | null,
  currency?: number | null,
): string {
  if (value === null || value === undefined) return "—";

  const currencyLabel =
    currency === null || currency === undefined
      ? ""
      : ` ${Currency[currency] ?? ""}`;

  return `${value.toLocaleString()}${currencyLabel}`;
}

export function personName(
  person?: {
    firstName?: string | null;
    middleName?: string | null;
    lastName?: string | null;
  } | null,
  fallback = "Unnamed",
): string {
  if (!person) return fallback;

  return (
    [person.firstName, person.middleName, person.lastName]
      .filter(Boolean)
      .join(" ")
      .trim() || fallback
  );
}
