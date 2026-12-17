import type { MaybePromise } from "../modules/maybePromise";
import { Test } from "@/test";
import { it } from "vitest";

it("type tests pass for this module", () => {
	Test.Describe(
		"Represent direct values and promises",
		Test.It<MaybePromise<string>, string | Promise<string>>(),
		Test.It<MaybePromise, unknown | Promise<unknown>>(),
	);
});
