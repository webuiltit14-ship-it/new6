import type { CompanyData } from "@/data/companyData";
import sealSriNikhilaTravels from "@/assets/stamps/sri-nikhila-travels-seal.png";
import sealPsrTravels from "@/assets/stamps/psr-travels-seal.png";
import sealSaradaCabs from "@/assets/stamps/sarada-cabs-seal.png";
import sealMuniTravels from "@/assets/stamps/muni-travels-seal.png";
import sealAnjanammaTravels from "@/assets/stamps/anjanamma-travels-seal.png";
import sealSreenivasaTravels from "@/assets/stamps/sreenivasa-travels-seal.png";

/** Rubber-stamp image URL (Vite asset) per company, shown above Proprietor on the invoice */
const SEAL_BY_COMPANY_ID: Partial<Record<CompanyData["id"], string>> = {
  "sri-nikhila-travels": sealSriNikhilaTravels,
  "psr-travels": sealPsrTravels,
  "sarada-cabs": sealSaradaCabs,
  "muni-travels": sealMuniTravels,
  "anjanamma-travels": sealAnjanammaTravels,
  "sreenivasa-travels": sealSreenivasaTravels,
};

export function getProprietorSealSrc(companyId: string): string | undefined {
  return SEAL_BY_COMPANY_ID[companyId as CompanyData["id"]];
}
