"use client";

import { site } from "@/data/site";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap section">
      <h1 className="h-hero ">Something broke on our side</h1>
      <p className="mt-4">Try again, or call us on <a className="link" href={site.phoneHref}>{site.phone}</a>.</p>
      <button type="button" className="btn btn-primary mt-8" onClick={reset}>Try again</button>
    </div>
  );
}
