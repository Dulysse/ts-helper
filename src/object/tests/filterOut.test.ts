import type { FilterOut } from "../modules/filterOut";
import { Test } from "@/test";
import { it } from "vitest";

it("type tests pass for this module", () => {
	Test.Describe(
		"Filter out properties that satisfy a condition",
		Test.It<
			FilterOut<{ a: string; b: number; c: boolean }, string>,
			{ b: number; c: boolean },
			typeof Test.Out.PASS
		>(),
		Test.It<
			FilterOut<{ a: string; b: number; c: boolean }, string | number>,
			{ c: boolean },
			typeof Test.Out.PASS
		>(),
		Test.It<
			FilterOut<
				{ a: { x: string }; b: { y: number }; c: boolean },
				string,
				"deep"
			>,
			{ b: { y: number }; c: boolean },
			typeof Test.Out.PASS
		>(),
		Test.It<
			FilterOut<{ a: { x: string } }, string, "deep">,
			{},
			typeof Test.Out.PASS
		>(),
		Test.It<
			FilterOut<{ a: { x: string }; b: { y: number } }, { x: string }, "deep">,
			{ b: { y: number } },
			typeof Test.Out.PASS
		>(),
	);
});
