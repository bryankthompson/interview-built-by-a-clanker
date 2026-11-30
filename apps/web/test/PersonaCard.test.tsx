import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import type { Persona } from "@acme/shared";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <a className={className}>{children}</a>
  ),
}));

import { PersonaCard } from "../src/components/PersonaCard";

describe("PersonaCard (F13)", () => {
  it("shows the price in dollars as stored", () => {
    const persona = {
      id: "p-001", name: "Test Persona", price: 49.99, tier: "Pro",
      rating: 4.5, reviewCount: 10, description: "d", avatarUrl: "", tagline: "t", capabilities: ["a", "b"], specialty: "Engineering",
    } as unknown as Persona;
    const { container } = render(<PersonaCard persona={persona} />);
    expect(container.textContent).toContain("$49.99");
  });
});
