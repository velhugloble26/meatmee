import { describe, expect, it } from "vitest";

import { KEYWORDS } from "@/data/keywords";

describe("SEO keywords", () => {
  it("provides 2000 unique keywords", () => {
    expect(KEYWORDS).toHaveLength(2000);
    expect(new Set(KEYWORDS).size).toBe(2000);
  });
});
