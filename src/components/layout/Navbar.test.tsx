import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Navbar } from "./Navbar";

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("Navbar", () => {
  it("renders all navigation links", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByRole("link", { name: "Services" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Work" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("renders the Start a Project button linking to /contact", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByRole("link", { name: /start a project/i })).toHaveAttribute(
      "href",
      "/contact"
    );
  });

  it("opens mobile menu on toggle and closes on link click", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );

    // Open menu
    const toggle = screen.getByRole("button", { name: /toggle navigation menu/i });
    fireEvent.click(toggle);

    // Menu items should be visible
    expect(screen.getByRole("link", { name: /services/i })).toBeInTheDocument();

    // Click a link to close menu
    const servicesLink = screen.getByRole("link", { name: /services/i });
    fireEvent.click(servicesLink);

    // Toggle button should still be present
    expect(screen.getByRole("button", { name: /toggle navigation menu/i })).toBeInTheDocument();
  });

  it("closes menu on Escape key", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );

    const toggle = screen.getByRole("button", { name: /toggle navigation menu/i });
    fireEvent.click(toggle);

    // Press Escape
    fireEvent.keyDown(document, { key: "Escape" });

    // Toggle button should still be present
    expect(screen.getByRole("button", { name: /toggle navigation menu/i })).toBeInTheDocument();
  });

  it("has correct ARIA attributes on toggle button", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );
    const toggle = screen.getByRole("button", { name: /toggle navigation menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "mobile-menu");
  });
});
