import type { Prettify, Partial } from "@/object";

/**
 * - Make only the keys of `TKey` from `TObject` object type partial
 * @template TObject The object type to omit keys from
 * @template TKey The keys of `TObject` to make partial
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.PartialOnly<
 *  { a: string; b: number; },
 * 	"b"
 * >; // { a: string; b?: number;  }
 * ```
 * ---------------------------
 * Do you have any questions about `PartialOnly` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type PartialOnly<
	TObject extends object,
	TKey extends keyof TObject = keyof TObject,
> = Prettify<Partial<Pick<TObject, TKey>> & Omit<TObject, TKey>>;
