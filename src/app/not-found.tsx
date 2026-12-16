import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-6 py-24 text-center">
      <p className="t-display text-8xl text-accent">404</p>
      <h1 className="t-display mt-4 text-2xl">This story doesn&apos;t exist (yet)</h1>
      <Link href="/" className="btn btn-primary mt-8">
        Back to home
      </Link>
    </main>
  );
}
