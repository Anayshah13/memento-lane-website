import { LandingPage, landingMetadata } from "../../components/site/LandingPage";

export const metadata = landingMetadata("keychains");

export default function Page() {
  return <LandingPage slug="keychains" />;
}
