import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1 className="h-hero ">This page has flown off</h1>
      <p className="mt-4">The address may be old or mistyped.</p>
      <Link href="/courses" className="btn btn-primary mt-8">See the courses</Link>
    </div>
  );
}
