import type { IsEqual } from "@/operator";
import type { Branded } from "@/brand";

export declare const $completeEntries: unique symbol;

type RequiredEntryKeys<T extends object> = string extends keyof T
	? never
	: number extends keyof T
		? never
		: {
				[K in keyof T]-?: {} extends Pick<T, K> ? never : K;
			}[keyof T] &
				(string | number);

type CompleteEntries<TKey extends PropertyKey, TEntry> = Branded<
	readonly TEntry[],
	typeof $completeEntries,
	TKey
>;

type IsFiniteEntryKey<TKey extends PropertyKey> = string extends TKey
	? false
	: number extends TKey
		? false
		: symbol extends TKey
			? false
			: true;

/**
 * - Extract object entries as a union of `[key, value]` tuples
 *
 * @template TObject The object type to get entries from.
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.Entries<
 * 	{ a: string; b: number; c: boolean; d: string; },
 * >; // tuple containing ["a", string], ["b", number], ["c", boolean], and ["d", string]
 * ```
 * ---------------------------
 * Do you have any questions about `Entries` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type Entries<TObject extends object> =
	IsEqual<TObject, {}> extends true
		? []
		: {
				[K in NonNullable<keyof TObject>]: [K, TObject[K]];
			}[keyof TObject][];

type EntriesResult<T extends object> = Branded<
	Omit<Entries<T>, "map"> & {
		map<TEntry extends readonly [PropertyKey, unknown]>(
			callbackfn: (
				entry: Entries<T>[number],
				index: number,
				array: Entries<T>,
			) => TEntry,
		): IsFiniteEntryKey<TEntry[0]> extends true
			? [RequiredEntryKeys<T>] extends [TEntry[0]]
				? CompleteEntries<RequiredEntryKeys<T>, TEntry>
				: TEntry[]
			: TEntry[];
		map<TValue>(
			callbackfn: (
				entry: Entries<T>[number],
				index: number,
				array: Entries<T>,
			) => TValue,
		): TValue[];
	},
	typeof $completeEntries,
	RequiredEntryKeys<T>
>;

/**
 * - Extract object entries as a union of `[key, value]` tuples
 *
 * @param object The object to get entries from.
 * @example
 * ```tsx
 * import { entries } from "@dulysse1/ts-helper/object";
 *
 * const a = entries({ a: "ahaha", b: 111, c: true, d: "no" }); // tuple of entry pairs
 * ```
 * ---------------------------
 * Do you have any questions about `entries` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export function entries<T extends object>(object: T): EntriesResult<T> {
	return Object.entries(object) as EntriesResult<T>;
}
