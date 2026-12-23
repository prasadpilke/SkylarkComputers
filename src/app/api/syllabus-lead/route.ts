import { createDownloadToken } from "@/lib/token";
import { handleVerified } from "@/lib/verify";

export async function POST(request: Request) {
  return handleVerified(request, ["syllabus"], (d, env) => ({ downloadToken: createDownloadToken(env.secret, d.course) }));
}
