import type { Nullish } from "../modules/nullish";
import { Test } from "@/test";
import { it } from "vitest";

it("type tests pass for this module", () => {
	Test.Describe(
		"Add null and undefined to a type",
		Test.It<Nullish<string>, string | null | undefined, typeof Test.Out.PASS>(),
		Test.It<Nullish<1 | 2>, 1 | 2 | null | undefined, typeof Test.Out.PASS>(),
		Test.It<
			Nullish<null | undefined>,
			null | undefined,
			typeof Test.Out.PASS
		>(),
		Test.It<Nullish<never>, null | undefined, typeof Test.Out.PASS>(),
		Test.It<Nullish<unknown>, unknown, typeof Test.Out.PASS>(),
	);
});
