import { PolicyPage } from "@/components/sections/PolicyPage";
import { meta } from "@/lib/meta";

export const metadata = meta("/privacy", "Privacy Policy", "Privacy Policy for the Skylark Computer website.");

export default function Page() {
  return <PolicyPage id="privacy" />;
}
