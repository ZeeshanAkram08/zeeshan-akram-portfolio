import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm text-secondary">404 · route not found</p>
      <h1 className="text-4xl font-semibold tracking-tight">This endpoint doesn&apos;t exist.</h1>
      <Link href="/" className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg">
        Back to home
      </Link>
    </main>
  );
}
