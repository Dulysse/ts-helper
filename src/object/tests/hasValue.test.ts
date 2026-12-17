import { describe, expect, it } from "vitest";
import { hasValue } from "@/object";

describe("obj.hasValue", () => {
	it("recognizes values in an object", () => {
		expect(hasValue({ name: "Ada", age: 37 }, 37)).toBe(true);
	});

	it("rejects values that are not present", () => {
		expect(hasValue({ name: "Ada", age: 37 }, "Grace")).toBe(false);
		expect(hasValue({}, undefined)).toBe(false);
	});
});
