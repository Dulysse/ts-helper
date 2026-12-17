import { describe, expect, it } from "vitest";
import { awaited, type AwaitedObject } from "@/object";
import { Test } from "@/test";

it("type tests pass for this module", () => {
	Test.Describe(
		"Await promise-valued object properties",
		Test.It<
			AwaitedObject<{
				name: Promise<"Ada">;
				age: 37;
				nested: Promise<{ active: true }>;
			}>,
			{ name: "Ada"; age: 37; nested: { active: true } }
		>(),
	);
});

describe("obj.awaited", () => {
	it("resolves promises while preserving direct values and keys", async () => {
		await expect(
			awaited({
				text: Promise.resolve("hello"),
				count: 3,
				flag: Promise.resolve(true),
			}),
		).resolves.toEqual({ text: "hello", count: 3, flag: true });
	});

	it("returns an empty object for an object without entries", async () => {
		await expect(awaited({})).resolves.toEqual({});
	});
});
