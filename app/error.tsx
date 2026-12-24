"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-corporate">Error</p>
        <h1 className="mt-4 text-4xl font-semibold">Something went wrong</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          The page could not be displayed. You can try again or return to the homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-corporate px-6 text-sm font-semibold text-white hover:bg-electric hover:text-navy"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-corporate px-6 text-sm font-semibold text-corporate hover:bg-corporate hover:text-white"
          >
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
