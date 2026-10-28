import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NourishBridge Food Redistribution",
  description:
    "Learn how NourishBridge protects your donor, shelter, and volunteer data through relational DBMS integrity, encrypted transactions, and transparent food safety traceability.",
  keywords: [
    "privacy policy",
    "data protection",
    "NourishBridge privacy",
    "food redistribution security",
    "DBMS privacy compliance",
    "GDPR",
  ],
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
