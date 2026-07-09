import Link from "next/link";

export default function CTASection() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Your next 30 days of LinkedIn content, handled.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Draft in your voice, hook your audience, and stay consistent — without
          the blank-page dread.
        </p>
        <Link
          href="/login"
          className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-medium text-white hover:bg-accent-hover"
        >
          Launch agent
        </Link>
      </div>
    </section>
  );
}
