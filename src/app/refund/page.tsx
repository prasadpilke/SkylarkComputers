import { PolicyPage } from "@/components/sections/PolicyPage";
import { meta } from "@/lib/meta";

export const metadata = meta("/refund", "Refund Policy", "Refund Policy for the Skylark Computer website.");

export default function Page() {
  return <PolicyPage id="refund" />;
}
