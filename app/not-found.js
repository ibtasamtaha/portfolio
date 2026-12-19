import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
        The route you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get
        you back to the portfolio.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
      >
        <HiArrowLeft size={16} />
        Back Home
      </Link>
    </main>
  );
}
