import Link from "next/link";

export default function ErrorPage() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center gap-4 bg-ink/5">
      <h1 className="text-4xl font-bold text-ink">Something went wrong</h1>
      <p className="text-ink/70">
        An unexpected error has occurred. Please try again later.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
      >
        Go back to Home
      </Link>
    </div>
  );
}
