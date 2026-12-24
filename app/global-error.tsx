"use client";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif", background: "#F3F6FA", color: "#202B38" }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "96px 20px", textAlign: "center" }}>
          <h1>Something went wrong</h1>
          <p>The AIM Solution website could not be displayed. Please try again.</p>
          <button type="button" onClick={() => retry()} style={{ marginTop: 24, padding: "12px 20px" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
