/**
 * Contact form submission service.
 *
 * Submissions are posted to a configurable backend endpoint. No endpoint is
 * configured by default. When VITE_CONTACT_FORM_ENDPOINT is not set, the
 * service throws a clear configuration error rather than pretending the
 * submission succeeded.
 *
 * A honeypot field is included for basic anti-spam protection. Backend
 * implementations should reject submissions where the honeypot field is
 * populated.
 */

import { CONTACT_FORM_ENDPOINT } from "@/config/site";

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  country: string;
  serviceRequired: string;
  projectDescription: string;
  budgetRange: string;
  preferredContact: string;
  privacyConsent: boolean;
  // Honeypot — must be empty. Populated by bots, ignored by humans.
  _confirm?: string;
}

export interface SubmissionResult {
  success: boolean;
  message: string;
}

export class ContactServiceError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ContactServiceError";
    this.status = status;
  }
}

export const submitContactForm = async (
  data: ContactFormData
): Promise<SubmissionResult> => {
  if (!CONTACT_FORM_ENDPOINT) {
    throw new ContactServiceError(
      "Contact form backend is not configured. Set VITE_CONTACT_FORM_ENDPOINT before deploying.",
      503
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(CONTACT_FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ContactServiceError(
        `Server responded with status ${response.status}`,
        response.status
      );
    }

    const result = (await response.json()) as {
      success?: boolean;
      message?: string;
    };

    return {
      success: result.success === true,
      message: result.message || "Your enquiry has been received.",
    };
  } catch (error) {
    if (error instanceof ContactServiceError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ContactServiceError(
        "The request timed out. Please try again or contact us directly.",
        408
      );
    }
    throw new ContactServiceError(
      "Unable to send your message. Please try again or contact us directly.",
      0
    );
  } finally {
    clearTimeout(timeoutId);
  }
};
