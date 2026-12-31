import { WhoWeAre } from "../../components/site/WhoWeAre";
import { InfoPage, infoMetadata } from "../../components/site/InfoPage";

export const metadata = infoMetadata("who-we-are");

export default function Page() {
  return (
    <InfoPage slug="who-we-are">
      <WhoWeAre />
    </InfoPage>
  );
}
