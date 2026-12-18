import type { Eval } from "../modules/eval";
import { Test } from "@/test";
import { it } from "vitest";

it("type tests pass for this module", () => {
	Test.Describe(
		"Basic numeric expressions",
		Test.It<Eval<"123">, 123, typeof Test.Out.PASS>(),
		Test.It<Eval<" 2 + 3 ">, 5, typeof Test.Out.PASS>(),
		Test.It<Eval<"10-4">, 6, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*4">, 12, typeof Test.Out.PASS>(),
		Test.It<Eval<"20/4">, 5, typeof Test.Out.PASS>(),
		Test.It<Eval<"1.5+2.25">, 3.75, typeof Test.Out.PASS>(),
		Test.It<Eval<"20.2-4/2">, 18.2, typeof Test.Out.PASS>(),
		Test.It<Eval<"23.3/32323">, number, typeof Test.Out.PASS>(),
	);

	Test.Describe(
		"Operator precedence and grouping",
		Test.It<Eval<"2+2*2">, 6, typeof Test.Out.PASS>(),
		Test.It<Eval<"2*3+4">, 10, typeof Test.Out.PASS>(),
		Test.It<Eval<"2+3*4">, 14, typeof Test.Out.PASS>(),
		Test.It<Eval<"2*(3+4)">, 14, typeof Test.Out.PASS>(),
		Test.It<Eval<"(2+3)*4">, 20, typeof Test.Out.PASS>(),
		Test.It<Eval<"3(4+1)">, 15, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*4+5">, 17, typeof Test.Out.PASS>(),
	);

	Test.Describe(
		"Factorial and exponentiation",
		Test.It<Eval<"0!">, 1, typeof Test.Out.PASS>(),
		Test.It<Eval<"2!">, 2, typeof Test.Out.PASS>(),
		Test.It<Eval<"5!">, 120, typeof Test.Out.PASS>(),
		Test.It<Eval<"3!+2">, 8, typeof Test.Out.PASS>(),
		Test.It<Eval<"2**3">, 8, typeof Test.Out.PASS>(),
		Test.It<Eval<"(2+1)**3">, 27, typeof Test.Out.PASS>(),
		Test.It<Eval<"2**(1+2)">, 8, typeof Test.Out.PASS>(),
		Test.It<Eval<"2**3*2">, 16, typeof Test.Out.PASS>(),
		Test.It<Eval<"2+3**2">, 11, typeof Test.Out.PASS>(),
		Test.It<Eval<"2*3**2">, 18, typeof Test.Out.PASS>(),
		Test.It<Eval<"2**3**2">, 512, typeof Test.Out.PASS>(),
		Test.It<Eval<"2***3">, unknown, typeof Test.Out.PASS>(),
	);

	Test.Describe(
		"Unary signs and invalid expressions",
		Test.It<Eval<"3*(4+1) /- 1">, -15, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*(4+1)/(-1)">, -15, typeof Test.Out.PASS>(),
		Test.It<Eval<"15/-1">, -15, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*(4+1) / + 1">, 15, typeof Test.Out.PASS>(),
		Test.It<Eval<"-1">, -1, typeof Test.Out.PASS>(),
		Test.It<Eval<"-3+5">, 2, typeof Test.Out.PASS>(),
		Test.It<Eval<"5-8">, -3, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*-2">, -6, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*+2">, 6, typeof Test.Out.PASS>(),
		Test.It<Eval<"3*(4+1) -- 1">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"1++2">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"1+*2">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"2//3">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"2+">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"2**">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"()">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"(2+3">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"2x+3">, unknown, typeof Test.Out.PASS>(),
		Test.It<Eval<"HELLO">, unknown, typeof Test.Out.PASS>(),
	);
});
