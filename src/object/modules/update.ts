import type { Prettify } from "@/object";
import type { ObjectMode } from "@/object/utils";
import type { And, IsEqual, Satisfy } from "@/operator";

declare type UpdateObjectOptions = {
	/**
	 * The object operator mode
	 * - `flat`: do not apply changes for sub-objects
	 * - `deep`: apply changes recursively inside the object
	 * @default 'flat'
	 */
	mode: ObjectMode;
	/**
	 * Wheter the default value should be kept
	 * @default false
	 */
	keepDefaultValue: boolean;
};

/**
 * - Update a property in an object type `TObject` from `TKey` to `TNewValue`
 * @template TObject - The object type to update a property in.
 * @template TKey - The property key to update.
 * @template TNewValue - The new property type to use.
 * @template TMode - The object operator mode
 * - `flat`: do not apply changes for sub-objects
 * - `deep`: apply changes recursively inside the object
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.Update<
 *  { a: string; b: number; },
 *  "a",
 * 	boolean
 * >; // { a: boolean; b: number; }
 *
 * type B = Obj.Update<
 * { user: { name: string; age: number; }; active: boolean; },
 *  "age",
 * string,
 * "deep"
 * >; // { user: { name: string; age: string; }; active: boolean; }
 * ```
 * ---------------------------
 * Do you have any questions about `Update` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type Update<
	TObject extends object,
	TKey extends PropertyKey,
	TNewValue,
	TOption extends UpdateObjectOptions = {
		mode: "flat";
		keepDefaultValue: false;
	},
> = Prettify<{
	[key in keyof TObject]: key extends TKey
		? {
				true: TNewValue | TObject[key];
				false: TNewValue;
			}[`${TOption["keepDefaultValue"]}`]
		: And<
					TObject[key] extends object ? true : false,
					IsEqual<TOption["mode"], "deep">
			  > extends true
			? Update<Satisfy<TObject[key], object>, TKey, TNewValue, TOption>
			: TObject[key];
}>;
