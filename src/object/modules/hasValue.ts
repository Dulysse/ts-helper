/**
 * - Check if an object has a property with the specified value and type the value.
 *
 * @param object The object to check.
 * @param value The value to check for in the object.
 *
 * @example
 * ```tsx
 * import { hasValue } from "@dulysse1/ts-helper/object";
 *
 * const value: string = "ahaha";
 * if (hasValue({ a: "ahaha", b: 111, c: true, d: "no" }, value)) {
 *   // value is now typed as "ahaha" | 111 | true | "no"
 * }
 * ```
 * ---------------------------
 * Do you have any questions about `hasValue` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export function hasValue<TObject extends object>(
	object: TObject,
	value: unknown,
): value is TObject[keyof TObject] {
	return Object.values(object).includes(value);
}
