export type ContactMessage = { name: string; email: string; message: string };

/** Builds the link that opens the visitor's email app with their message filled in. */
export function buildMailtoLink(to: string, { name, email, message }: ContactMessage): string {
  const subject = `Portfolio enquiry from ${name.trim()}`;
  const body = `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
