import { it, expect } from "vitest";
import * as domain from "./domain";
it("starts at zero", () => expect(domain.activeRevenue([])).toBe(0));
