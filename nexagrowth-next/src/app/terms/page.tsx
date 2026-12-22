import LegalPage from "../../components/LegalPage";
import { TERMS } from "../../data/legal";

export default function TermsOfServicePage() {
  return <LegalPage crumb="Terms" title="Terms of service" intro="The rules for using this website and our services." updated={{ iso: "2026-04-06", label: "6 April 2026" }} sections={TERMS} />;
}
