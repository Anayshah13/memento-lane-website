import { HowItWorks } from "../../components/site/HowItWorks";
import { InfoPage, infoMetadata } from "../../components/site/InfoPage";

export const metadata = infoMetadata("how-it-works");

export default function Page() {
  return (
    <InfoPage slug="how-it-works">
      <HowItWorks />
    </InfoPage>
  );
}
