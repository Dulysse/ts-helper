import { describe, expect, it } from "vitest";
import { reversed } from "@/object";

describe("obj.reversed", () => {
	it("swaps string, number, and symbol values with their keys", () => {
		const symbol = Symbol("value");

		expect(
			reversed({
				name: "Ada",
				age: 37,
				symbol,
				enabled: true,
				nested: { value: 1 },
			}),
		).toEqual({ Ada: "name", 37: "age", [symbol]: "symbol" });
	});

	it("returns an empty object when no values can be used as keys", () => {
		expect(reversed({ enabled: false, value: null })).toEqual({});
		expect(reversed({})).toEqual({});
	});
});
