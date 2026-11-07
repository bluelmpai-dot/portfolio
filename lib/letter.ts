// The contact form: what it says, whether it's ready, and how it reaches me. There's no server
// behind the site, so sending hands the message, written out as a letter, to the visitor's own email app.

export type Letter = { re: string; from: string; via: string; message: string; signature: string };
export type LetterField = "from" | "message" | "signature";

export const LETTER_SUBJECTS = ["New project", "Collaboration", "Just hello"];
export const EMPTY_LETTER: Letter = { re: LETTER_SUBJECTS[0], from: "", via: "", message: "", signature: "" };
/** Some email apps cut off links much longer than this. */
export const MAX_MESSAGE_LENGTH = 1500;

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The first thing still missing, with what to say about it, in the order the form reads. */
export function firstProblem(letter: Letter): { field: LetterField; message: string } | null {
  if (!letter.signature.trim()) return { field: "signature", message: "Add your name, so I know who's writing." };
  if (!EMAIL_SHAPE.test(letter.from.trim())) return { field: "from", message: "I'll need your email address, so I can write back." };
  if (!letter.message.trim()) return { field: "message", message: "Tell me a little about what we're making." };
  return null;
}

/** A link that opens the visitor's email app with the letter written out, addressed to `to`. */
export function letterEmailLink(letter: Letter, to: string, toFirstName: string) {
  const name = letter.signature.trim();
  const lines = [
    `Dear ${toFirstName},`,
    "",
    letter.message.trim(),
    "",
    "Sincerely,",
    name,
    "",
    `Reply to: ${letter.from.trim()}`,
    ...(letter.via.trim() ? [`Found you via: ${letter.via.trim()}`] : []),
  ];
  const subject = `${letter.re} · from ${name}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
