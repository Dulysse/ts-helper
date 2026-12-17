import type { Readable } from "../modules/readable";
import { Test } from "@/test";
import { it } from "vitest";

it("type tests pass for this module", () => {
	Test.Describe(
		"Make object properties writable",
		Test.It<
			Readable<Readonly<{ name: "Ada"; nested: { age: 37 } }>>,
			{ name: "Ada"; nested: { age: 37 } }
		>(),
		Test.It<
			Readable<{ readonly name: string; readonly age?: number }>,
			{ name: string; age?: number }
		>(),
	);
});
