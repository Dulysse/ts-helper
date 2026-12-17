import type { Prettify } from "./prettify";
import type { ObjectMode } from "@/object/utils";
import type { And, IsEqual, Satisfy } from "@/operator";

/**
 * - Filter out the properties of an object type `TObject` that satisfy the `TSatisfy` condition.
 * @template TObject The object type to filter.
 * @template TSatisfy The condition to satisfy.
 * @template TMode The object operator mode
 * - `flat`: do not apply changes for sub-objects
 * - `deep`: apply changes recursively inside the object
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.FilterOut<
 * 	{ a: string; b: number; c: boolean; },
 * 	string
 * >; // { b: number; c: boolean; }
 * ```
 * ---------------------------
 * Do you have any questions about `FilterOut` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type FilterOut<
	TObject extends object,
	TSatisfy,
	TMode extends ObjectMode = "flat",
> = Prettify<
	{
		[key in keyof TObject as TObject[key] extends TSatisfy ? never : key]: And<
			TObject[key] extends object ? true : false,
			IsEqual<TMode, "deep">
		> extends true
			? FilterOut<Satisfy<TObject[key], object>, TSatisfy, TMode>
			: TObject[key];
	} extends infer TCleanedObject
		? {
				[K in keyof TCleanedObject as And<
					IsEqual<TMode, "deep">,
					IsEqual<TCleanedObject[K], {}>
				> extends true
					? never
					: K]: TCleanedObject[K];
			}
		: never
>;
