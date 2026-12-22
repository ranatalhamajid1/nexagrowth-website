import LegalPage from "../../components/LegalPage";
import { PRIVACY } from "../../data/legal";

export default function PrivacyPolicyPage() {
  return <LegalPage crumb="Privacy" title="Privacy policy" intro="What we collect, why we need it and how you can ask us to delete it." updated={{ iso: "2026-12-23", label: "23 December 2026" }} sections={PRIVACY} />;
}
