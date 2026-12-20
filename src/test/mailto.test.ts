import { describe, expect, it } from "vitest";
import { buildMailtoLink } from "@/lib/mailto";

describe("buildMailtoLink", () => {
  it("addresses the owner and carries the visitor's name, email and message", () => {
    const link = buildMailtoLink("owner@example.com", {
      name: "Asha Rao",
      email: "asha@company.com",
      message: "We have an internship opening & would like to talk.",
    });
    expect(link.startsWith("mailto:owner@example.com?subject=")).toBe(true);
    const query = new URLSearchParams(link.split("?")[1] ?? "");
    expect(query.get("subject")).toBe("Portfolio enquiry from Asha Rao");
    expect(query.get("body")).toBe(
      "We have an internship opening & would like to talk.\n\n— Asha Rao\nasha@company.com",
    );
  });
});
