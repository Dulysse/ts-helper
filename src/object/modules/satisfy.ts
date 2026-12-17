import { entries, hasProperty } from "@/object";

/**
 * helper function to check if a value is an object and not null.
 * @param object The value to check.
 * @returns A boolean indicating whether the value is an object and not null.
 */
function isDefinedObject(object: unknown): object is object {
	return typeof object === "object" && object !== null;
}

/**
 * - Check if an object satisfies a given shape, returning a boolean indicating whether the object matches the shape and apply the shape type to the target object.
 *
 * @param object The object to check.
 * @param shape The shape to check against.
 *
 * @example
 * ```tsx
 * import { satisfy } from "@dulysse1/ts-helper/object";
 *
 * const obj: Record<string, unknown> = { a: "ahaha",
 *   b: 111,
 *   c: true,
 *   d: "no",
 * };
 *
 * const shape = {
 *   a: "ahaha",
 *   b: 111,
 * };
 *
 * if (satisfy(obj, shape)) {
 *   // obj is now typed as { a: "ahaha"; b: 111; } & Record<string, unknown>
 * }
 * ```
 * ---------------------------
 * Do you have any questions about `satisfy` usage ?
 * #### Contact me!
 * @author Ulysse Dupont -->
 *  [my email](mailto:ulyssedupont2707@gmail.com)
 *  | [my github](https://github.com/Dulysse)
 *  | [my LinkedIn](https://www.linkedin.com/in/ulysse-dupont)
 */
export function satisfy<TObject extends object, TShape extends object>(
	object: TObject,
	shape: TShape,
): object is TObject & TShape {
	return entries(shape).every(([key, value]) => {
		if (!hasProperty(object, key)) return false;
		const objectValue = object[key];
		if (Array.isArray(value) && Array.isArray(objectValue)) {
			return (
				value.length === objectValue.length &&
				value.every((v, i) => {
					const ov = objectValue[i];
					return isDefinedObject(v) && isDefinedObject(ov)
						? satisfy(ov, v)
						: v === ov;
				})
			);
		}

		if (isDefinedObject(objectValue) && isDefinedObject(value)) {
			return satisfy(objectValue, value);
		}

		// @ts-expect-error: Type comparison is intentional, we want to check if the value is the same type and value as the shape.
		return objectValue === value;
	});
}
