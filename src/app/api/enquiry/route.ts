import { handleVerified } from "@/lib/verify";

export async function POST(request: Request) {
  return handleVerified(request, ["registration", "enquiry", "demo", "mentorship"]);
}
