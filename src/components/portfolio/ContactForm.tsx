import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { buildMailtoLink } from "@/lib/mailto";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const link = buildMailtoLink(profile.email, {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    window.location.href = link;
    setOpened(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" name="name" autoComplete="name" required maxLength={100} className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={255}
            className="h-11"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea id="contact-message" name="message" required maxLength={2000} rows={6} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          This opens your email app with the message ready to send — nothing is sent from this page.
        </p>
        <Button type="submit" variant="hero" size="xl" className="shrink-0">
          <Send />
          Open in email app
        </Button>
      </div>

      <p role="status" className="mt-4 text-sm text-primary-glow empty:hidden">
        {opened
          ? `Your email app should now be open. If it didn't open, write to ${profile.email} directly.`
          : ""}
      </p>
    </form>
  );
}
