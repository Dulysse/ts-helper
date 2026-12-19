/**
 * - `Nullish` is a type that represents a value that can be of type `T`, `undefined`, or `null`.
 *
 * @template T The type of the value.
 * @example
 * ```tsx
 * import type { Nullish } from "@dulysse1/ts-helper/union";
 * const value: Nullish<string> = "Hello"; // Can be a string or undefined or null
 * ```
 * ---------------------------
 * Do you have any questions about `Nullish` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export type Nullish<T> = T | undefined | null;
