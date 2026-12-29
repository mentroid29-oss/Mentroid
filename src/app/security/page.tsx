
// src/app/security/page.tsx

import LegalPage from "@/components/legal/Legal";
import { legalPages } from "@/data/legal/legal";

export const metadata = {
  title: "Security | Mentroid",
  description:
    "Learn about Mentroid's security practices and how to report a vulnerability.",
};

export default function SecurityPage() {
  return (
    <LegalPage
      page={legalPages.security}
      activePage="security"
    />
  );
}
