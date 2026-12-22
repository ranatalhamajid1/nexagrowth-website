import LegalPage from "../../components/LegalPage";
import { DISCLAIMER } from "../../data/legal";

export default function DisclaimerPage() {
  return <LegalPage crumb="Disclaimer" title="Disclaimer" intro="What this website can and cannot promise." updated={{ iso: "2026-04-10", label: "10 April 2026" }} sections={DISCLAIMER} />;
}
