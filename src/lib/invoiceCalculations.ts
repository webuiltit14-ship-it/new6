import type { InvoiceFormData } from "@/types/invoice";

/** Parse YYYY-MM-DD from `<input type="date">` (local calendar date, no UTC shift). */
function parseDateYmd(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec((s || "").trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(y, mo, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) {
    return null;
  }
  return dt;
}

/** Display date for invoice (en-IN). */
export function formatInvoiceDate(iso: string): string {
  const dt = parseDateYmd(iso);
  if (!dt) return "";
  return dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/**
 * Inclusive calendar days from Date of use through To Date (same day = 1).
 * Returns null if either date is missing/invalid or To Date is before Date of use.
 */
export function getInclusiveDayCount(from: string, to: string): number | null {
  const a = parseDateYmd(from);
  const b = parseDateYmd(to);
  if (!a || !b) return null;
  const diffDays = Math.round((b.getTime() - a.getTime()) / 86400000);
  if (diffDays < 0) return null;
  return diffDays + 1;
}

/** Sum of all charge line items before GST */
export function getChargesSubtotal(data: InvoiceFormData): number {
  return (
    data.carHireDays * data.ratePerDay +
    data.airportAmount +
    data.hillsAmount +
    data.totalRunningKms * data.ratePerKm +
    data.extraRunningKms * data.extraRunningKmsRate +
    data.extraRunningHrs * data.extraRunningHrsRate +
    data.driverBattaDays * data.driverBattaRate +
    data.nightHaltCharges * data.nightHaltDays +
    data.fuelLitres * data.fuelRate +
    data.oilLitres * data.oilRate +
    data.tollGates +
    data.otherStatePermit
  );
}

/** CGST amount from subtotal × CGST % (rounded to nearest rupee) */
export function getCgstAmount(data: InvoiceFormData): number {
  const sub = getChargesSubtotal(data);
  const pct = Number(data.cgstPercent) || 0;
  if (pct <= 0) return 0;
  return Math.round((sub * pct) / 100);
}

/** SGST amount from subtotal × SGST % (rounded to nearest rupee) */
export function getSgstAmount(data: InvoiceFormData): number {
  const sub = getChargesSubtotal(data);
  const pct = Number(data.sgstPercent) || 0;
  if (pct <= 0) return 0;
  return Math.round((sub * pct) / 100);
}

/** Total GST (CGST + SGST) */
export function getGstAmount(data: InvoiceFormData): number {
  return getCgstAmount(data) + getSgstAmount(data);
}

export function getGrandTotal(data: InvoiceFormData): number {
  return getChargesSubtotal(data) + getGstAmount(data);
}
