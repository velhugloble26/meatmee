import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/components/home";

describe("Home page", () => {
  it("renders the hero heading and menu", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/FRESH CUTS/i);
    expect(screen.getByRole("heading", { name: "Our Menu" })).toBeInTheDocument();
  });
});
