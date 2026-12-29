
// src/app/terms/page.tsx

import LegalPage from "@/components/legal/Legal";
import { legalPages } from "@/data/legal/legal";

export const metadata = {
  title: "Terms & Conditions | Mentroid",
  description:
    "Read the terms and conditions governing the use of Mentroid's website and services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      page={legalPages.terms}
      activePage="terms"
    />
  );
}
