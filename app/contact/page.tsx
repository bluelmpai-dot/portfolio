import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  description: "Get in touch with Lwin Min Paing about a logo, a brand or a screen.",
};

export default function ContactPage() {
  return <Contact />;
}
