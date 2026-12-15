import NichePage, { nicheMetadata } from "../NichePage";
import { PAGES } from "../content";

export const metadata = nicheMetadata(PAGES.tiendas);

export default function Page() {
  return <NichePage c={PAGES.tiendas} />;
}
