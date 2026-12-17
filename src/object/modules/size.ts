import { IsPrimitive } from "@/any";
import type { IsEqual, Not, OrAll, Satisfy } from "@/operator";
import { Count } from "@/union";

/**
 * - Get the size of an object type, optionally filtered by a condition.
 * @template TObject The object type to check.
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.Size<{ a: string; b: number; c: boolean; d: string; }>; // 4
 * type B = Obj.Size<{}>; // 0
 * type C = Obj.Size<object>; // number
 * ```
 * ---------------------------
 * Do you have any questions about `Size` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type Size<TObject extends object> = Satisfy<
	IsEqual<TObject, {}> extends true
		? 0
		: OrAll<
					[
						IsEqual<TObject, object>,
						Not<IsEqual<Required<TObject>, TObject>>,
						IsPrimitive<keyof TObject>,
					]
			  > extends true
			? number
			: Count<keyof TObject>,
	number
>;

/**
 * - Get the size of an object, optionally filtered by a condition.
 *
 * @param object The object to check.
 * @param filterFn The function to filter values.
 *
 * @example
 * ```tsx
 * import { size } from "@dulysse1/ts-helper/object";
 *
 * const obj = { a: "ahaha", b: 111, c: true, d: "no" };
 * const count = size(obj, (value) => typeof value === "string");
 * ```
 * ---------------------------
 * Do you have any questions about `size` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export function size<TObject extends object>(
	object: TObject,
	filterFn?: undefined,
): Size<TObject>;
export function size<TObject extends object>(
	object: TObject,
	filterFn: (value: TObject[keyof TObject]) => boolean,
): number;
export function size<TObject extends object>(
	object: TObject,
	filterFn?: (value: TObject[keyof TObject]) => boolean,
): number {
	return filterFn
		? Object.values(object).filter(filterFn).length
		: Object.keys(object).length;
}
