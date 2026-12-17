import { describe, expect, it } from "vitest";
import { hasProperty } from "@/object";

describe("obj.hasProperty", () => {
	it("recognizes own properties", () => {
		const object = { name: "Ada" };

		expect(hasProperty(object, "name")).toBe(true);
	});

	it("rejects missing and inherited properties", () => {
		const object = Object.create({ inherited: true }) as { own?: string };
		object.own = "value";

		expect(hasProperty(object, "missing")).toBe(false);
		expect(hasProperty(object, "inherited")).toBe(false);
	});
});
