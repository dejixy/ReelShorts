import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-6 py-24 text-center">
      <p className="text-6xl font-black text-accent">404</p>
      <h1 className="mt-4 text-xl font-bold">This story doesn&apos;t exist (yet)</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-bold text-black">
        Back to home
      </Link>
    </main>
  );
}
