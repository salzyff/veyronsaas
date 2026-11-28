import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mockSubmit = vi.hoisted(() => vi.fn());

vi.mock("@/lib/contactService", () => ({
  submitContactForm: mockSubmit,
  ContactServiceError: class ContactServiceError extends Error {
    status?: number;
    constructor(msg: string, status?: number) {
      super(msg);
      this.name = "ContactServiceError";
      this.status = status;
    }
  },
}));

vi.stubEnv("VITE_CONTACT_FORM_ENDPOINT", "https://api.example.com/contact");

vi.mock("@/config/site", async (importOriginal) => {
  const actual: Record<string, unknown> = await importOriginal();
  return {
    ...actual,
    CONTACT_FORM_ENDPOINT: "https://api.example.com/contact",
  };
});

beforeEach(() => {
  vi.restoreAllMocks();
  mockSubmit.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

import { Contact } from "./Contact";

const renderContact = () => {
  return render(
    <MemoryRouter initialEntries={["/contact"]}>
      <Contact />
    </MemoryRouter>
  );
};

const fillValidForm = () => {
  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: "Test User" },
  });
  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/country/i), {
    target: { value: "NG" },
  });
  fireEvent.change(screen.getByLabelText(/service required/i), {
    target: { value: "digital-experiences" },
  });
  fireEvent.change(screen.getByLabelText(/budget range/i), {
    target: { value: "ngn-unsure" },
  });
  fireEvent.change(screen.getByLabelText(/tell us about your project/i), {
    target: { value: "I need a website for my business with e-commerce." },
  });
  fireEvent.change(screen.getByLabelText(/preferred contact method/i), {
    target: { value: "email" },
  });
  fireEvent.click(screen.getByLabelText(/i consent/i));
};

describe("Contact form validation", () => {
  it("renders the form with all required fields", () => {
    renderContact();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/country/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/service required/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/budget range/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/tell us about your project/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/preferred contact method/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/i consent/i)).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty form", () => {
    renderContact();
    fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a country/i)).toBeInTheDocument();
    // Check that at least one required-field error appears
    const errorElements = screen.getAllByText(/please select/i);
    expect(errorElements.length).toBeGreaterThan(0);
  });

  it("validates email format", () => {
    renderContact();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
  });

  it("requires privacy consent", () => {
    renderContact();
    fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));

    const errors = screen.getAllByText(/privacy policy/i);
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  it("requires minimum message length", () => {
    renderContact();
    const messageInput = screen.getByLabelText(/tell us about your project/i);
    fireEvent.change(messageInput, { target: { value: "short" } });
    fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(screen.getByText(/20 characters/i)).toBeInTheDocument();
  });
});

describe("Contact form submission", () => {
  it("calls submitContactForm with form data on submission", async () => {
    mockSubmit.mockResolvedValueOnce({
      success: true,
      message: "Your enquiry has been received.",
    });

    renderContact();
    fillValidForm();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));
    });

    await vi.waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledTimes(1);
    });

    const callData = mockSubmit.mock.calls[0][0];
    expect(callData.name).toBe("Test User");
    expect(callData.email).toBe("test@example.com");
    expect(callData.country).toBe("NG");
    expect(callData.serviceRequired).toBe("digital-experiences");
    expect(callData.privacyConsent).toBe(true);
  });

  it("handles submission errors gracefully", async () => {
    mockSubmit.mockRejectedValueOnce(
      new (class extends Error {
        status?: number;
        constructor(msg: string, status?: number) {
          super(msg);
          this.name = "ContactServiceError";
          this.status = status;
        }
      })("Server error", 500)
    );

    renderContact();
    fillValidForm();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));
    });

    await vi.waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledTimes(1);
    });

    // Button should return to enabled state after error
    expect(
      screen.getByRole("button", { name: /send enquiry/i })
    ).not.toBeDisabled();
  });

  it("prevents duplicate submissions while processing", async () => {
    let resolvePromise: any = null;
    mockSubmit.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolvePromise = resolve;
        })
    );

    renderContact();
    fillValidForm();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /send enquiry/i }));
    });

    expect(
      screen.getByRole("button", { name: /sending/i })
    ).toBeDisabled();

    resolvePromise?.();
    resolvePromise = null;
  });
});
