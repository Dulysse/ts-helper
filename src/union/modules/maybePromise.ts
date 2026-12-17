/**
 * - Represents a value that can either be of type `T` or a `Promise` that resolves to type `T`.
 *
 * @template T The type of the value or the resolved value of the promise.
 * @example
 * ```tsx
 * import type { MaybePromise } from "@dulysse1/ts-helper/union";
 * const value: MaybePromise<string> = "Hello"; // Can be a string or a Promise<string>
 * const promiseValue: MaybePromise<number> = Promise.resolve(42); // Can be a number or a Promise<number>
 * ```
 * ---------------------------
 * Do you have any questions about `MaybePromise` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export type MaybePromise<T = unknown> = T | Promise<T>;
