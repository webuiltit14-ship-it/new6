import { useState, useEffect } from "react";
import { companies, CompanyData } from "@/data/companyData";
import { InvoiceFormData, defaultInvoiceData } from "@/types/invoice";
import { numberToWords } from "@/lib/numberToWords";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RotateCcw, Printer, Download, FileText } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const WatermarkFreeIndex = () => {
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0].id);
  const [formData, setFormData] = useState<InvoiceFormData>(defaultInvoiceData);

  const selectedCompany = companies.find((c) => c.id === selectedCompanyId) as CompanyData;

  // Auto-generate amount in words when total changes
  useEffect(() => {
    if (formData.totalAmount > 0) {
      setFormData((prev) => ({
        ...prev,
        amountInWords: numberToWords(prev.totalAmount),
      }));
    }
  }, [formData.totalAmount]);

  const handleReset = () => {
    setFormData({
      ...defaultInvoiceData,
      invoiceNo: "",
      date: "",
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
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    const element = document.querySelector('.invoice-preview') as HTMLElement;
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`invoice-${formData.invoiceNo || 'draft'}.pdf`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 print:hidden">
        <div className="max-w-[1800px] mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-foreground" />
            <h1 className="text-base font-semibold text-foreground tracking-tight">Invoice Generator</h1>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <Label className="text-xs font-medium text-muted-foreground whitespace-nowrap">Company:</Label>
              <select
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="h-8 rounded-md border border-input bg-background px-3 text-sm font-medium min-w-[180px]"
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={handleReset} className="h-8 text-xs gap-1.5">
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </Button>
              <Button size="sm" variant="outline" onClick={handlePrint} className="h-8 text-xs gap-1.5">
                <Printer className="w-3.5 h-3.5" /> Print
              </Button>
              <Button size="sm" onClick={handleDownloadPDF} className="h-8 text-xs gap-1.5">
                <Download className="w-3.5 h-3.5" /> Download PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-[1800px] mx-auto p-4 print:p-0">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Form */}
          <div className="w-full lg:w-[40%] shrink-0 print:hidden">
            <InvoiceForm data={formData} onChange={setFormData} />
          </div>

          {/* Preview */}
          <div className="w-full lg:w-[60%] overflow-x-auto">
            <div className="inline-block">
              <InvoicePreview company={selectedCompany} data={formData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatermarkFreeIndex;
