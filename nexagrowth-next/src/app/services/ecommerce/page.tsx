import ServicePage, { serviceMeta } from "../../../components/services/ServicePage";

export const metadata = serviceMeta("ecommerce");

export default function EcommercePage() {
  return <ServicePage slug="ecommerce" published="2026-12-22" />;
}
