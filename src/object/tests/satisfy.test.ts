import { describe, expect, it } from "vitest";
import { satisfy } from "@/object";

describe("obj.satisfy", () => {
	it("checks primitive properties and ignores unrelated object properties", () => {
		expect(satisfy({ name: "Ada", extra: true }, { name: "Ada" })).toBe(true);
		expect(satisfy({ name: "Ada" }, { name: "Grace" })).toBe(false);
		expect(satisfy({}, { name: "Ada" })).toBe(false);
	});

	it("checks nested objects and rejects non-object or null values", () => {
		expect(
			satisfy({ user: { name: "Ada", age: 37 } }, { user: { name: "Ada" } }),
		).toBe(true);
		expect(satisfy({ user: 1 }, { user: { name: "Ada" } })).toBe(false);
		expect(satisfy({ user: null }, { user: null })).toBe(true);
		expect(satisfy({ user: { name: "Ada" } }, { user: null })).toBe(false);
		expect(satisfy({ user: null }, { user: { name: "Ada" } })).toBe(false);
	});

	it("checks arrays by length and recursively checks their elements", () => {
		expect(
			satisfy({ values: [1, { id: 2 }] }, { values: [1, { id: 2 }] }),
		).toBe(true);
		expect(satisfy({ values: [1] }, { values: [1, 2] })).toBe(false);
		expect(satisfy({ values: [1, 3] }, { values: [1, 2] })).toBe(false);
		expect(satisfy({ values: { 0: 1 } }, { values: [1] })).toBe(true);
	});
});
