import { keys } from "./modules/keyOf";
import { fromEntries } from "./modules/fromEntries";
import { entries } from "./modules/entries";
import { reversed } from "./modules/reversed";
import { size } from "./modules/size";
import { awaited } from "./modules/awaited";
import { hasProperty } from "./modules/hasProperty";
import { hasValue } from "./modules/hasValue";
import { satisfy } from "./modules/satisfy";

/**
 * #### ✨ List of `ts-helper` object functions ✨:
 * - {@link keys}
 * - {@link fromEntries}
 * - {@link entries}
 * - {@link reversed}
 * - {@link size}
 * - {@link awaited}
 * - {@link hasProperty}
 * - {@link hasValue}
 * - {@link satisfy}
 * ---------------------------
 * Do you have any ideas or recommendations for improvement?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export const obj: {
	readonly keys: typeof keys;
	readonly fromEntries: typeof fromEntries;
	readonly entries: typeof entries;
	readonly reversed: typeof reversed;
	readonly size: typeof size;
	readonly awaited: typeof awaited;
	readonly hasProperty: typeof hasProperty;
	readonly hasValue: typeof hasValue;
	readonly satisfy: typeof satisfy;
} = <const>{
	keys,
	fromEntries,
	entries,
	reversed,
	size,
	awaited,
	hasProperty,
	hasValue,
	satisfy,
};

export {
	keys,
	fromEntries,
	entries,
	reversed,
	size,
	awaited,
	hasProperty,
	hasValue,
	satisfy,
};
