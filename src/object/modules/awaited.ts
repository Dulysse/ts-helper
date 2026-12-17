import { entries, type Prettify } from "@/object";
import type { MaybePromise } from "@/union";

/**
 * - Await all properties of an object that may be promises, returning a new object type with the resolved values.
 *
 * @template TObject The object type to await.
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.AwaitedObject<
 *  { a: Promise<'x'>; b: Promise<'y'>; c: Promise<'z'>; }
 * >; // { a: 'x'; b: 'y'; c: 'z'; }
 * ```
 * ---------------------------
 * Do you have any questions about `AwaitedObject` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type AwaitedObject<
	TObject extends Record<PropertyKey, MaybePromise>,
> = Prettify<{
	[key in keyof TObject]: TObject[key] extends Promise<infer U>
		? Awaited<U>
		: TObject[key];
}>;

/**
 * - Await all properties of an object that may be promises, returning a new object with the resolved values.
 *
 * @param object The object to await.
 *
 * @example
 * ```tsx
 * import { awaited } from "@dulysse1/ts-helper/object";
 *
 * const obj = {
 *   a: Promise.resolve("ahaha"),
 *   b: Promise.resolve(111),
 *   c: Promise.resolve(true),
 *   d: Promise.resolve("no"),
 * };
 *
 * const awaitedObj = await awaited(obj);
 * // awaitedObj is now typed as { a: string; b: number; c: boolean; d: string; }
 * ```
 * ---------------------------
 * Do you have any questions about `awaited` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export async function awaited<
	TObject extends Record<PropertyKey, MaybePromise>,
>(object: TObject): Promise<AwaitedObject<TObject>> {
	const typedEntries = entries(object);
	const values = await Promise.all(
		typedEntries.map(([_, maybePromiseFn]) => maybePromiseFn),
	);
	const result = {} as AwaitedObject<TObject>;
	typedEntries.forEach(([key], index) => {
		result[key] = values[index] as AwaitedObject<TObject>[typeof key];
	});
	return result;
}
