
// src/app/privacy/page.tsx

import LegalPage from "@/components/legal/Legal";
import { legalPages } from "@/data/legal/legal";

export const metadata = {
  title: "Privacy Policy | Mentroid",
  description:
    "Learn how Mentroid collects, uses and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      page={legalPages.privacy}
      activePage="privacy"
    />
  );
}
