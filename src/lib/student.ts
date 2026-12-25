// What this browser remembers about a verified student. It only fills in forms and skips steps:
// the server decides by its own signed cookie, which this code cannot read.
const KEY = "skylark:student";
const DAYS_30 = 30 * 24 * 60 * 60 * 1000; // as long as the cookie, see server/token.ts

export type Student = { name: string; mobile: string; email: string };

export function savedStudent(): Student | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return saved?.until > Date.now() ? saved : null;
  } catch {
    return null;
  }
}

export function saveStudent({ name, mobile, email }: Student) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ name, mobile, email, until: Date.now() + DAYS_30 }));
  } catch {}
}

export function forgetStudent() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}

export function startDownload(slug: string) {
  const a = document.createElement("a");
  a.href = `/api/syllabus/${slug}`;
  a.download = `skylark-${slug}-syllabus.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** Downloads at once for a student who verified earlier. False means the form is needed. */
export async function downloadIfVerified(slug: string): Promise<boolean> {
  if (!slug || !savedStudent()) return false;
  try {
    const res = await fetch(`/api/syllabus/${slug}`, { method: "HEAD" });
    if (res.status === 401) forgetStudent();
    if (!res.ok) return false;
  } catch {
    return false;
  }
  startDownload(slug);
  return true;
}
