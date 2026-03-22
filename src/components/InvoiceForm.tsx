import { InvoiceFormData } from "@/types/invoice";
import { getInclusiveDayCount } from "@/lib/invoiceCalculations";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Form-only styling: high-contrast labels & inputs (invoice preview unchanged) */
const fieldLabelClass =
  "text-sm font-semibold text-slate-800 dark:text-slate-100 tracking-tight";
const fieldInputClass =
  "h-8 text-sm font-medium text-slate-900 dark:text-slate-50 bg-white dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-600 shadow-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-slate-400/40 dark:focus-visible:ring-slate-500/40 focus-visible:border-slate-500 dark:focus-visible:border-slate-500";
/** Hide Chrome/Safari/Edge spinners + Firefox number arrows */
const numberInputNoSpinner =
  "[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";
const selectClass = cn(fieldInputClass, "w-full cursor-pointer px-3 py-1");

interface InvoiceFormProps {
  data: InvoiceFormData;
  onChange: (data: InvoiceFormData) => void;
}

const InvoiceForm = ({ data, onChange }: InvoiceFormProps) => {
  const noOfDaysDisplay = (() => {
    const n = getInclusiveDayCount(data.dateOfUse, data.toDate);
    return n === null ? "" : String(n);
  })();

  const update = (field: keyof InvoiceFormData, value: string | number) => {
    const updated = { ...data, [field]: value };

    // Auto-calculations
    if (field === "startingKm" || field === "endingKm") {
      const start = field === "startingKm" ? Number(value) : data.startingKm;
      const end = field === "endingKm" ? Number(value) : data.endingKm;
      updated.totalRunningKms = Math.max(0, end - start);
    }

    // Auto-calculate total from all line items
    const calc = (f: keyof InvoiceFormData) => field === f ? Number(value) : Number(data[f]) || 0;
    const carHire = calc("carHireDays") * calc("ratePerDay");
    const airport = calc("airportAmount");
    const hills = calc("hillsAmount");
    const runningKms = (field === "startingKm" || field === "endingKm" 
      ? updated.totalRunningKms 
      : calc("totalRunningKms")) * calc("ratePerKm");
    const extraKms = calc("extraRunningKms") * calc("extraRunningKmsRate");
    const extraHrs = calc("extraRunningHrs") * calc("extraRunningHrsRate");
    const driverBatta = calc("driverBattaDays") * calc("driverBattaRate");
    const nightHalt = calc("nightHaltCharges") * calc("nightHaltDays");
    const fuel = calc("fuelLitres") * calc("fuelRate");
    const oil = calc("oilLitres") * calc("oilRate");
    const toll = calc("tollGates");
    const permit = calc("otherStatePermit");
    const subtotal =
      carHire +
      airport +
      hills +
      runningKms +
      extraKms +
      extraHrs +
      driverBatta +
      nightHalt +
      fuel +
      oil +
      toll +
      permit;
    const cgstPct = calc("cgstPercent");
    const sgstPct = calc("sgstPercent");
    const gstAmount =
      (cgstPct > 0 ? Math.round((subtotal * cgstPct) / 100) : 0) +
      (sgstPct > 0 ? Math.round((subtotal * sgstPct) / 100) : 0);

    updated.totalAmount = subtotal + gstAmount;
    updated.balance = Math.max(0, updated.totalAmount - (field === "advance" ? Number(value) : Number(data.advance) || 0));

    onChange(updated);
  };

  const numField = (label: string, field: keyof InvoiceFormData) => (
    <div className="space-y-1.5">
      <Label className={fieldLabelClass}>{label}</Label>
      <Input
        type="number"
        value={data[field] as number || ""}
        onChange={(e) => update(field, parseFloat(e.target.value) || 0)}
        className={cn(fieldInputClass, numberInputNoSpinner)}
      />
    </div>
  );

  const textField = (label: string, field: keyof InvoiceFormData) => (
    <div className="space-y-1.5">
      <Label className={fieldLabelClass}>{label}</Label>
      <Input
        type={field === "date" || field === "dateOfUse" || field === "toDate" ? "date" : "text"}
        value={data[field] as string}
        onChange={(e) => update(field, e.target.value)}
        className={fieldInputClass}
      />
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Header Details */}
      <fieldset className="space-y-3 p-4 rounded-lg bg-card border border-border">
        <legend className="text-sm font-semibold text-slate-800 dark:text-slate-100 px-2">Invoice Details</legend>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {textField("Invoice No", "invoiceNo")}
          {textField("Date", "date")}
          <div className="space-y-1.5">
            <Label className={fieldLabelClass}>Payment Type</Label>
            <select
              value={data.paymentType}
              onChange={(e) => update("paymentType", e.target.value)}
              className={selectClass}
            >
              <option value="Cash">Cash</option>
              <option value="Credit">Credit</option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* Customer Details */}
      <fieldset className="space-y-3 p-4 rounded-lg bg-card border border-border">
        <legend className="text-sm font-semibold text-slate-800 dark:text-slate-100 px-2">Customer Details</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {textField("Company Name", "customerCompany")}
          {textField("Party Name", "partyName")}
          {textField("Address", "address")}
          {textField("GSTIN", "gstin")}
          {textField("Vehicle Number", "vehicleNumber")}
          <div className="grid grid-cols-3 gap-2 md:col-span-2 min-w-0">
            {textField("Date of Use", "dateOfUse")}
            {textField("To Date", "toDate")}
            <div className="space-y-1.5 min-w-0">
              <Label className={cn(fieldLabelClass, "whitespace-nowrap")}>
                No.of.days
              </Label>
              <Input
                readOnly
                tabIndex={-1}
                value={noOfDaysDisplay}
                className={cn(fieldInputClass, "bg-slate-100 dark:bg-slate-900 cursor-default")}
              />
            </div>
          </div>
          {textField("Tour", "tour")}
        </div>
      </fieldset>

      {/* Charges */}
      <fieldset className="space-y-3 p-4 rounded-lg bg-card border border-border">
        <legend className="text-sm font-semibold text-slate-800 dark:text-slate-100 px-2">Charges & Particulars</legend>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {numField("Car Hire Days", "carHireDays")}
          {numField("Rate / Day", "ratePerDay")}
          {numField("Airport & Back Amt", "airportAmount")}
          {numField("Hills & Back Amt", "hillsAmount")}
          {numField("Starting Km", "startingKm")}
          {numField("Ending Km", "endingKm")}
          {numField("Total Running Kms", "totalRunningKms")}
          {numField("Rate / Km", "ratePerKm")}
          {numField("Extra Running Kms", "extraRunningKms")}
          {numField("Extra Kms Rate", "extraRunningKmsRate")}
          {numField("Extra Running Hrs", "extraRunningHrs")}
          {numField("Extra Hrs Rate", "extraRunningHrsRate")}
          {numField("Driver Batta Days", "driverBattaDays")}
          {numField("Driver Batta Rate", "driverBattaRate")}
          {numField("Night Halt Days", "nightHaltDays")}
          {numField("Night Halt Rate", "nightHaltCharges")}
          {numField("Fuel Litres", "fuelLitres")}
          {numField("Fuel Rate", "fuelRate")}
          {numField("Oil Litres", "oilLitres")}
          {numField("Oil Rate", "oilRate")}
          {numField("Toll Gates", "tollGates")}
          {numField("Other State Permit", "otherStatePermit")}
          {numField("CGST (%)", "cgstPercent")}
          {numField("SGST (%)", "sgstPercent")}
        </div>
      </fieldset>

      {/* Totals */}
      <fieldset className="space-y-3 p-4 rounded-lg bg-card border border-border">
        <legend className="text-sm font-semibold text-slate-800 dark:text-slate-100 px-2">Totals</legend>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {numField("Total Amount", "totalAmount")}
          {numField("Advance", "advance")}
          {numField("Balance", "balance")}
        </div>
        {textField("Amount in Words", "amountInWords")}
      </fieldset>
    </div>
  );
};

export default InvoiceForm;
