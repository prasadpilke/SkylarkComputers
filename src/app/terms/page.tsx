import { PolicyPage } from "@/components/sections/PolicyPage";
import { meta } from "@/lib/meta";

export const metadata = meta("/terms", "Terms of Use", "Terms of Use for the Skylark Computer website.");

export default function Page() {
  return <PolicyPage id="terms" />;
}
