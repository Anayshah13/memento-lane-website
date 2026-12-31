import { LandingPage, landingMetadata } from "../../components/site/LandingPage";

export const metadata = landingMetadata("cake-toppers");

export default function Page() {
  return <LandingPage slug="cake-toppers" />;
}
