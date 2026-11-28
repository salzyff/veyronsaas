import { describe, it, expect, vi, beforeEach } from "vitest";

const mockFetch = vi.hoisted(() => vi.fn());

vi.stubGlobal("fetch", mockFetch);

vi.mock("@/config/site", () => ({
  CONTACT_FORM_ENDPOINT: "https://api.example.com/contact",
}));

import { submitContactForm } from "./contactService";

beforeEach(() => {
  mockFetch.mockReset();
});

describe("submitContactForm", () => {
  it("posts form data to the configured endpoint", async () => {
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const result = await submitContactForm({
      name: "Test User",
      email: "test@example.com",
      company: "Test Co",
      country: "NG",
      serviceRequired: "digital-experiences",
      projectDescription: "I need a website for my business.",
      budgetRange: "ngn-300k-600k",
      preferredContact: "email",
      privacyConsent: true,
    } as never);

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const callArgs = mockFetch.mock.calls[0];
    expect(callArgs[0]).toBe("https://api.example.com/contact");
    expect(callArgs[1]?.method).toBe("POST");
    expect(result.success).toBe(true);
  });

  it("returns error when server responds with non-ok status", async () => {
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "bad" }), { status: 500 })
    );

    await expect(
      submitContactForm({
        name: "Test User",
        email: "test@example.com",
        company: "",
        country: "NG",
        serviceRequired: "digital-experiences",
        projectDescription: "Test project.",
        budgetRange: "usd-unsure",
        preferredContact: "email",
        privacyConsent: true,
      } as never)
    ).rejects.toBeInstanceOf(Error);
  });
});
