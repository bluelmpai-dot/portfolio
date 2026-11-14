import Link from "next/link";
import { PageTransition } from "@/components/shell/PageTransition";
import { Statement } from "@/components/site/Statement";

export default function NotFound() {
  return (
    <PageTransition>
      <Statement lead="404.">
        This page wandered off.{" "}
        <Link href="/" className="quiet">
          Head back home →
        </Link>
      </Statement>
    </PageTransition>
  );
}
