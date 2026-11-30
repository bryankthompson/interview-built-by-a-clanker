// Known low-impact issues (parked lows). Each asserts the CORRECT behavior and is
// marked it.fails while the bug stands; remove the marker once it is fixed.
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { StarRating } from "../src/components/StarRating";

describe("known issues (parked lows)", () => {
  it.fails("F20: partial-star gradient ids are unique across ratings on one page", () => {
    const { container } = render(
      <div>
        <StarRating rating={4.5} />
        <StarRating rating={3.5} />
      </div>,
    );
    const ids = Array.from(container.querySelectorAll("linearGradient")).map((g) => g.id);
    expect(ids.length).toBeGreaterThan(1);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
