import type { Prettify, Required } from "@/object";

/**
 * - Make only the keys of `TKey` from `TObject` object type required
 * @template TObject The object type to omit keys from
 * @template TKey The keys of `TObject` to make required
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.RequiredOnly<
 *  { a?: string; b?: number; },
 * 	"b"
 * >; // { a?: string; b: number;  }
 * ```
 * ---------------------------
 * Do you have any questions about `RequiredOnly` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type RequiredOnly<
	TObject extends object,
	TKey extends keyof TObject = keyof TObject,
> = Prettify<Required<Pick<TObject, TKey>> & Omit<TObject, TKey>>;
