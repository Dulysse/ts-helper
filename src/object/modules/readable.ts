import type { Prettify } from "@/object";

/**
 * - Make all properties of an object type `TObject` writable (removes `readonly` modifier).
 *
 * @template TObject The object type to make writable.
 * @example
 * ```tsx
 * import type { Obj } from "@dulysse1/ts-helper";
 *
 * type A = Obj.Readable<
 *  readonly { a: 'x'; b: 'y'; c: 'z'; }
 * >; // { a: 'x'; b: 'y'; c: 'z'; }
 * ```
 * ---------------------------
 * Do you have any questions about `Readable` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulysse.dupont@example.com)
 * | [my github](https://github.com/ulysse-dupont)
 * | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export declare type Readable<TObject extends object> = Prettify<{
	-readonly [key in keyof TObject]: TObject[key];
}>;
