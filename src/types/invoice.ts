export interface InvoiceFormData {
  invoiceNo: string;
  date: string;
  paymentType: "Cash" | "Credit";
  customerCompany: string;
  partyName: string;
  address: string;
  gstin: string;
  vehicleNumber: string;
  dateOfUse: string;
  toDate: string;
  tour: string;
  carHireDays: number;
  ratePerDay: number;
  airportAmount: number;
  hillsAmount: number;
  startingKm: number;
  endingKm: number;
  totalRunningKms: number;
  ratePerKm: number;
  extraRunningKms: number;
  extraRunningKmsRate: number;
  extraRunningHrs: number;
  extraRunningHrsRate: number;
  driverBattaDays: number;
  driverBattaRate: number;
  nightHaltCharges: number;
  nightHaltDays: number;
  fuelLitres: number;
  fuelRate: number;
  oilLitres: number;
  oilRate: number;
  tollGates: number;
  otherStatePermit: number;
  /** CGST % on subtotal (e.g. 9). Amount is computed on subtotal before tax */
  cgstPercent: number;
  /** SGST % on subtotal (e.g. 9). Amount is computed on subtotal before tax */
  sgstPercent: number;
  totalAmount: number;
  advance: number;
  balance: number;
  amountInWords: string;
}

export const defaultInvoiceData: InvoiceFormData = {
  invoiceNo: "",
  date: "",
  paymentType: "Cash",
  customerCompany: "",
  partyName: "",
  address: "",
  gstin: "",
  vehicleNumber: "",
  dateOfUse: "",
  toDate: "",
  tour: "",
  carHireDays: 0,
  ratePerDay: 0,
  airportAmount: 0,
  hillsAmount: 0,
  startingKm: 0,
  endingKm: 0,
  totalRunningKms: 0,
  ratePerKm: 0,
  extraRunningKms: 0,
  extraRunningKmsRate: 0,
  extraRunningHrs: 0,
  extraRunningHrsRate: 0,
  driverBattaDays: 0,
  driverBattaRate: 0,
  nightHaltCharges: 0,
  nightHaltDays: 0,
  fuelLitres: 0,
  fuelRate: 0,
  oilLitres: 0,
  oilRate: 0,
  tollGates: 0,
  otherStatePermit: 0,
  cgstPercent: 0,
  sgstPercent: 0,
  totalAmount: 0,
  advance: 0,
  balance: 0,
  amountInWords: "",
};
