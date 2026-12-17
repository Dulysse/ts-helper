import type { Prettify, Readable } from "@/object";

/**
 * - Reverse the keys and values of an object type `TObject`.
 *
 * @template TObject The object type to reverse keys and values.
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.Reversed<
 *  { a: 'x'; b: 'y'; c: 'z'; }
 * >; // { x: 'a'; y: 'b'; z: 'c'; }
 * ```
 * ---------------------------
 * Do you have any questions about `Reversed` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulysse.dupont@example.com)
 * | [my github](https://github.com/ulysse-dupont)
 * | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type Reversed<TObject extends object> = Prettify<{
	[key in keyof TObject as TObject[key] extends PropertyKey
		? TObject[key]
		: never]: key;
}>;

/**
 * - Extract object entries as a union of `[key, value]` tuples
 *
 * @param object The object to get entries from.
 * @example
 * ```tsx
 * import { reversed } from "@dulysse1/ts-helper/object";
 *
 * const a = reversed({ a: "ahaha", b: 111, c: true, d: "no" }); // { "ahaha": "a", 111: "b", "no": "d" }
 * ```
 * ---------------------------
 * Do you have any questions about `reversed` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export function reversed<const T extends object>(
	object: T,
): Readable<Reversed<T>> {
	return Object.fromEntries(
		Object.entries(object)
			.filter(
				([_, value]) =>
					typeof value === "string" ||
					typeof value === "number" ||
					typeof value === "symbol",
			)
			.map(([key, value]) => [value, key]),
	);
}
