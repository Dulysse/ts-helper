import { describe, expect, it } from "vitest";
import { size, type Obj } from "@/object";
import { Test } from "@/test";

it("type tests pass for this module", () => {
	Test.Describe(
		"Get the size of an object type",
		Test.It<
			Obj.Size<{ a: string; b: number; c: boolean; d: string }>,
			4,
			typeof Test.Out.PASS
		>(),
		Test.It<Obj.Size<{}>, 0, typeof Test.Out.PASS>(),
		Test.It<Obj.Size<object>, number, typeof Test.Out.PASS>(),
		Test.It<Obj.Size<{ a?: string }>, number, typeof Test.Out.PASS>(),
	);
});

describe("obj.size", () => {
	it("counts own enumerable keys by default", () => {
		const object = Object.assign(Object.create({ inherited: true }), {
			name: "Ada",
			age: 37,
		});

		expect(size(object)).toBe(2);
		expect(size({})).toBe(0);
	});

	it("counts values accepted by an optional filter", () => {
		expect(
			size(
				{ name: "Ada", city: "London", age: 37 },
				value => typeof value === "string",
			),
		).toBe(2);
		expect(size({ name: "Ada", age: 37 }, () => false)).toBe(0);
	});
});
