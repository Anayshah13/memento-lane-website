import { FAQ } from "../../components/site/FAQ";
import { InfoPage, infoMetadata } from "../../components/site/InfoPage";

export const metadata = infoMetadata("faqs");

export default function Page() {
  return (
    <InfoPage slug="faqs">
      <FAQ />
    </InfoPage>
  );
}
