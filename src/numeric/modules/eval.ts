import type {
	Add,
	Multiply,
	Divide,
	Subtract,
	Factorial,
	Power,
} from "@/numeric";
import type { Satisfy } from "@/operator";
import type { ReplaceAll, Reversed } from "@/string";
import type { ToArray } from "@/union";
import type { Digit } from "@/string/utils";

declare type PowerOperator = "**";
declare type MultiplyOperator = "*";
declare type DivideOperator = "/";
declare type AddOperator = "+";
declare type SubtractOperator = "-";
declare type FactorialOperator = "!";

declare type PriorityOperator =
	| PowerOperator
	| MultiplyOperator
	| DivideOperator;
declare type AdditiveOperator = AddOperator | SubtractOperator;

declare type Operator = PriorityOperator | AdditiveOperator;
declare type Calculation = `${number}${Operator}${number}`;
declare type EvaluationFailed = unknown;
declare type AllowedEvaluateChar =
	| Digit
	| Operator
	| FactorialOperator
	| "("
	| ")"
	| " "
	| ".";

declare type IsAllowedCharacter<C extends string> =
	C extends AllowedEvaluateChar ? true : false;

declare type CheckCharacters<T extends string> =
	T extends `${infer Head}${infer Tail}`
		? IsAllowedCharacter<Head> extends true
			? CheckCharacters<Tail>
			: false
		: true;

declare type NormalizeUnaryPlus<
	T extends string,
	Previous extends string = "",
> = T extends `${infer First}${infer Rest}`
	? First extends AddOperator
		? Previous extends PriorityOperator
			? Rest extends `${infer Next}${infer _Tail}`
				? Next extends Operator
					? `${First}${NormalizeUnaryPlus<Rest, First>}`
					: NormalizeUnaryPlus<Rest, Previous>
				: `${First}${NormalizeUnaryPlus<Rest, First>}`
			: `${First}${NormalizeUnaryPlus<Rest, First>}`
		: `${First}${NormalizeUnaryPlus<Rest, First>}`
	: "";

declare type HasBalancedParentheses<
	T extends string,
	Depth extends unknown[] = [],
> = T extends `${infer First}${infer Rest}`
	? First extends "("
		? HasBalancedParentheses<Rest, [unknown, ...Depth]>
		: First extends ")"
			? Depth extends [unknown, ...infer Remaining]
				? HasBalancedParentheses<Rest, Remaining>
				: false
			: HasBalancedParentheses<Rest, Depth>
	: Depth extends []
		? true
		: false;

declare type HasEmptyParentheses<T extends string> =
	T extends `${string}()${string}` ? true : false;

declare type HasInvalidOperatorPair<T extends string> =
	T extends `${infer First}${infer Rest}`
		? First extends Operator
			? Rest extends `${infer Next}${infer Tail}`
				? Next extends Operator
					? First extends MultiplyOperator
						? Next extends MultiplyOperator
							? Tail extends `${infer Following}${infer _After}`
								? Following extends PriorityOperator
									? true
									: HasInvalidOperatorPair<Tail>
								: HasInvalidOperatorPair<Tail>
							: Next extends AdditiveOperator
								? Tail extends `${infer Following}${infer _After}`
									? Following extends Operator
										? true
										: HasInvalidOperatorPair<Rest>
									: HasInvalidOperatorPair<Rest>
								: true
						: First extends PriorityOperator
							? Next extends AdditiveOperator
								? Tail extends `${infer Following}${infer _After}`
									? Following extends Operator
										? true
										: HasInvalidOperatorPair<Rest>
									: HasInvalidOperatorPair<Rest>
								: true
							: true
					: HasInvalidOperatorPair<Rest>
				: false
			: HasInvalidOperatorPair<Rest>
		: false;

declare type Normalize<T extends string> = NormalizeUnaryPlus<
	ReplaceAll<T, " ", "">
>;

declare type PickFirstNumber<T extends string> =
	T extends `${infer Char}${infer Tail}`
		? Char extends SubtractOperator
			? `-${ExtractNumber<Tail>}`
			: Char extends Operator
				? PickFirstNumber<Tail>
				: `${Char}${ExtractNumber<Tail>}`
		: never;

declare type ExtractNumber<T extends string> =
	T extends `${infer Char}${infer Tail}`
		? Char extends Operator
			? ""
			: `${Char}${ExtractNumber<Tail>}`
		: "";

declare type PickLastNumber<T extends string> =
	PickFirstNumber<Reversed<T>> extends `${infer RevNumber}`
		? Reversed<RevNumber>
		: never;

declare type IsSubstring<
	A extends string,
	B extends string,
> = A extends `${infer _}${B}${infer _}` ? true : false;

declare type IsSubstringOfAny<
	T extends string,
	U extends string[],
> = U extends [infer Head extends string, ...infer Tail extends string[]]
	? IsSubstring<Head, T> extends true
		? true
		: IsSubstringOfAny<T, Tail>
	: false;

declare type SuperElement<
	T extends string[],
	U extends string[] = T,
> = T extends [infer Head extends string, ...infer Tail extends string[]]
	? IsSubstringOfAny<Head, Tail> extends true
		? SuperElement<Tail, U>
		: Head
	: never;

declare type Super<T> = SuperElement<Satisfy<ToArray<T>, string[]>>;

declare type SplitLastPower<
	T extends string,
	Prefix extends string = "",
> = T extends `${infer Head}${PowerOperator}${infer Tail}`
	? Tail extends `${string}${PowerOperator}${string}`
		? SplitLastPower<Tail, `${Prefix}${Head}${PowerOperator}`>
		: [`${Prefix}${Head}`, Tail]
	: never;

declare type RemoveFirstNumber<T extends string> =
	T extends `${infer Char}${infer Tail}`
		? Char extends Operator
			? T
			: RemoveFirstNumber<Tail>
		: "";

declare type RemoveLastNumber<T extends string> = Reversed<
	RemoveFirstNumber<Reversed<T>>
>;

declare type Calculate<T extends string> =
	T extends `${infer Head extends number}${PowerOperator}${infer Tail extends number}`
		? Power<Head, Tail>
		: T extends `${infer Head extends number}${MultiplyOperator}${infer Tail extends number}`
			? Multiply<Head, Tail>
			: T extends `${infer Head extends number}${DivideOperator}${infer Tail extends number}`
				? Divide<Head, Tail>
				: T extends `${infer Head extends number}${AddOperator}${infer Tail extends number}`
					? Add<Head, Tail>
					: T extends `${infer Head extends number}${SubtractOperator}${infer Tail extends number}`
						? Subtract<Head, Tail>
						: number;

declare type Evaluate<T extends string> =
	T extends `${infer Head}(${infer Priority})${infer Tail}` // Check priority calculation
		? Evaluate<`${Head extends `${string}${Operator}` | "" ? Head : `${Head}${MultiplyOperator}`}${Satisfy<Evaluate<Priority>, number>}${Tail extends `${Operator}${string}` | "" ? Tail : `${MultiplyOperator}${Tail}`}`>
		: T extends `${infer Head}${FactorialOperator}${infer Tail}` // Check factiorial calculation
			? Head extends `${infer _Head}${PickLastNumber<Head>}`
				? PickLastNumber<Head> extends `${infer N extends number}`
					? Evaluate<`${_Head}${Factorial<N>}${Tail}`>
					: EvaluationFailed
				: EvaluationFailed
			: T extends `${string}${PowerOperator}${string}`
				? SplitLastPower<T> extends [
						infer Head extends string,
						infer Tail extends string,
					]
					? PickLastNumber<Head> extends `${infer Base extends number}`
						? [PickFirstNumber<Tail>] extends [never]
							? EvaluationFailed
							: PickFirstNumber<Tail> extends `${infer Exponent extends number}`
								? Tail extends `${PickFirstNumber<Tail>}${infer Rest}`
									? Evaluate<`${RemoveLastNumber<Head>}${Power<Base, Exponent>}${Rest}`>
									: EvaluationFailed
								: EvaluationFailed
						: EvaluationFailed
					: EvaluationFailed
				: T extends `-${Calculation}` // Check negative simple calculation
					? Calculate<T>
					: T extends `-${infer _Number extends number}`
						? T extends `${infer TResult extends number}`
							? TResult
							: EvaluationFailed
						: T extends `${Calculation}` // Check positive simple calculation
							? Calculate<T>
							: T extends `${infer Head}${PriorityOperator}${infer Tail}` // then, Check multiple calculation with priority operator "*" and "/"
								? T extends `${Head}${infer Op}${Super<Tail>}`
									? T extends `${infer _Head}${Op}${PickFirstNumber<Super<Tail>>}${infer _Rest}`
										? T extends `${infer __Head}${PickLastNumber<_Head>}${Op}${PickFirstNumber<Super<Tail>>}${_Rest}`
											? Evaluate<`${__Head}${Calculate<`${PickLastNumber<_Head>}${Op}${PickFirstNumber<Super<Tail>>}`>}${_Rest}`>
											: EvaluationFailed
										: EvaluationFailed
									: EvaluationFailed
								: T extends `-${infer Head}${AdditiveOperator}${infer Tail}` // finally resolve negative additional operators
									? T extends `-${Head}${infer Op}${Super<Tail>}`
										? T extends `-${infer _Head}${Op}${Super<Tail>}`
											? T extends `-${_Head}${Op}${infer _Rest}`
												? T extends `-${_Head}${Op}${PickFirstNumber<_Rest>}${infer __Rest}`
													? Evaluate<`${Calculate<`-${_Head}${Op}${PickFirstNumber<_Rest>}`>}${__Rest}`>
													: EvaluationFailed
												: EvaluationFailed
											: EvaluationFailed
										: EvaluationFailed
									: T extends `${infer Head}${AdditiveOperator}${infer Tail}` // finally resolve positive additional operators
										? T extends `${Head}${infer Op}${Super<Tail>}`
											? T extends `${infer _Head}${Op}${Super<Tail>}`
												? T extends `${_Head}${Op}${infer _Rest}`
													? T extends `${_Head}${Op}${PickFirstNumber<_Rest>}${infer __Rest}`
														? Evaluate<`${Calculate<`${_Head}${Op}${PickFirstNumber<_Rest>}`>}${__Rest}`>
														: EvaluationFailed
													: EvaluationFailed
												: EvaluationFailed
											: EvaluationFailed
										: T extends `${infer TResult extends number}`
											? TResult
											: EvaluationFailed;

/**
 * Type-safe evaluation of mathematical expressions represented as string literals.
 * This type allows you to calculate the result of the expression at compile time.
 * - ⚠️ Returns an absolute result with a precision of two decimals for numbers that don't reach compiler limits, otherwise it returns an `explicit result`. ⚠️
 *
 * @template T - The mathematical expression to evaluate, represented as a string literal.
 * @example
 * ```tsx
 * import type { Num } from "@dulysse1/ts-helper";
 * // good syntaxe
 * type A = Num.Eval<"3*(4+1) - 1">; // 14
 * type P = Num.Eval<"2**3">; // 8
 * // bad syntaxe
 * type B = Num.Eval<"2dzjedkz">; // unknown
 * // value too big
 * type C = Num.Eval<"476+382838">; // number
 * ```
 * ---------------------------
 * Do you have any questions about `Eval` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type Eval<T extends string> =
	CheckCharacters<T> extends true
		? HasBalancedParentheses<Normalize<T>> extends true
			? HasEmptyParentheses<Normalize<T>> extends true
				? EvaluationFailed
				: HasInvalidOperatorPair<Normalize<T>> extends true
					? EvaluationFailed
					: Evaluate<Normalize<T>>
			: EvaluationFailed
		: EvaluationFailed;
