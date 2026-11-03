import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container section" style={{ paddingTop: "10rem", minHeight: "70svh" }}>
      <p className="eyebrow">404</p>
      <h1 className="h2" style={{ marginTop: "0.75rem" }}>
        This page wandered <span className="serif">off.</span>
      </h1>
      <p className="muted" style={{ marginTop: "1rem" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>
          Head back home →
        </Link>
      </p>
    </section>
  );
}
