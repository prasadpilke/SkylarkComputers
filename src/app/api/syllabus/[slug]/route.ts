import { readFile } from "node:fs/promises";
import path from "node:path";
import { getCourse } from "@/data/courses";
import { getEnv } from "@/lib/env";
import { fail, unavailable } from "@/lib/http";
import { checkDownloadToken } from "@/lib/token";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const course = getCourse((await params).slug); // whitelist before touching the file system
  if (!course) return fail("Not found", 404);
  const token = new URL(request.url).searchParams.get("token");
  if (!token) return fail("Fill in the syllabus form to download", 401);
  const env = getEnv();
  if (!env) return unavailable();
  if (!checkDownloadToken(env.secret, token, course.slug)) return fail("This download link has expired or is not valid", 401);
  try {
    const file = await readFile(path.join(/* turbopackIgnore: true */ process.cwd(), "content", "syllabi", `${course.slug}.pdf`));
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="skylark-${course.slug}-syllabus.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return fail("Syllabus file is missing. Please call us.", 404);
  }
}
