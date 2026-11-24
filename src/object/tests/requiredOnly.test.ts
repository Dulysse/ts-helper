import type { RequiredOnly } from "../modules/requiredOnly";
import { Test } from "@/test";
import { it } from "vitest";

it("type tests pass for this module", () => {
	Test.Describe(
		"Make only the keys of object type required",
		Test.It<
			RequiredOnly<Partial<{ a: string; b: number }>, "b">,
			{ a?: string; b: number },
			typeof Test.Out.PASS
		>(),
		Test.It<
			RequiredOnly<Partial<{ a: string; b: { c: number } }>, "b">,
			{ a?: string; b: { c: number } },
			typeof Test.Out.PASS
		>(),
		Test.It<
			RequiredOnly<Partial<{ a: string; b?: number }>, "b" | "a">,
			{ a: string; b: number },
			typeof Test.Out.PASS
		>(),
		Test.It<
			RequiredOnly<Partial<{ a: string; b?: number }>, "a">,
			{ a: string; b?: number },
			typeof Test.Out.PASS
		>(),
		Test.It<
			RequiredOnly<
				Partial<{ a: string; b?: number }>,
				keyof Partial<{ a: string; b?: number }>
			>,
			{ a: string; b: number },
			typeof Test.Out.PASS
		>(),
	);
});
