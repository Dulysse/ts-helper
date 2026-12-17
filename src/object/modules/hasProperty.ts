/**
 * - Check if an object has a property with the specified key and type the key.
 *
 * @param object The object to check.
 * @param key The key to check for in the object.
 *
 * @example
 * ```tsx
 * import { hasProperty } from "@dulysse1/ts-helper/object";
 *
 * const key: string = "a";
 * if (hasProperty({ a: "ahaha", b: 111, c: true, d: "no" }, key)) {
 *   // key is now typed as "a" | "b" | "c" | "d"
 * }
 * ```
 * ---------------------------
 * Do you have any questions about `hasProperty` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export function hasProperty<TObject extends object>(
	object: TObject,
	key: PropertyKey,
): key is keyof TObject {
	return Object.hasOwn(object, key);
}
