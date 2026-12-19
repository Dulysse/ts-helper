/* eslint-disable @typescript-eslint/no-unused-vars */
import { describe, expect, it } from "vitest";
import { obj, type FromEntries } from "@/object";
import { Test } from "@/test";

Test.Describe(
	"Get an object from given entries",
	Test.It<
		FromEntries<
			(["a", string] | ["b", number] | ["c", boolean] | ["d", string])[]
		>,
		{
			a?: string | undefined;
			b?: number | undefined;
			c?: boolean | undefined;
			d?: string | undefined;
		}
	>(),
	Test.It<FromEntries<["a", string][]>, { a?: string | undefined }>(),
	Test.It<
		FromEntries<[["a", string], ["b", number], ["c", boolean], ["d", string]]>,
		{
			a: string;
			b: number;
			c: boolean;
			d: string;
		}
	>(),
	Test.It<
		FromEntries<[["name", "Ulysse"], ["age", 26]]>,
		{
			name: "Ulysse";
			age: 26;
		}
	>(),
	Test.It<FromEntries<unknown[][]>, Record<PropertyKey, unknown>>(),
);

Test.Describe(
	"Does not trust plain union-key arrays",
	Test.It<
		FromEntries<["posts" | "users" | "comments", Promise<number>][]>,
		{
			posts?: Promise<number> | undefined;
			users?: Promise<number> | undefined;
			comments?: Promise<number> | undefined;
		}
	>(),
);

const entityConditions = {
	posts: { where: { isPublished: true } },
	users: { where: { isActive: true } },
	comments: { where: { isApproved: true } },
} as const;
const entityConditionsV2 = obj.fromEntries(obj.entries(entityConditions));
const optionalSource: { required: string; optional?: number } = {
	required: "present",
};
const optionalSourceResult = obj.fromEntries(obj.entries(optionalSource));
const mappedEntityEntries = obj
	.entries(entityConditions)
	.map(([entity]) => <const>[entity, Promise.resolve(1)]);
const mappedEntityObject = obj.fromEntries(mappedEntityEntries);
const resolvedEntityObject = obj.awaited(mappedEntityObject);
const incompleteEntityEntries = obj
	.entries(entityConditions)
	.map(() => <const>["posts", Promise.resolve(1)]);
const incompleteEntityObject = obj.fromEntries(incompleteEntityEntries);

Test.Describe(
	"Preserves complete keys from entries",
	Test.It<keyof typeof entityConditionsV2, keyof typeof entityConditions>(),
	Test.It<typeof entityConditionsV2.posts, typeof entityConditions.posts>(),
	Test.It<
		typeof mappedEntityObject,
		{
			posts: Promise<number>;
			users: Promise<number>;
			comments: Promise<number>;
		}
	>(),
	Test.It<
		typeof optionalSourceResult,
		{ required: string; optional?: number | undefined }
	>(),
	Test.It<
		Awaited<typeof resolvedEntityObject>,
		{
			posts: number;
			users: number;
			comments: number;
		}
	>(),
	Test.It<
		typeof incompleteEntityObject,
		{ posts?: Promise<number> | undefined }
	>(),
);

describe("obj.fromEntries", () => {
	it("creates an object from entry pairs", () => {
		expect(
			obj.fromEntries([
				["name", "Ulysse"],
				["age", 26],
			]),
		).toEqual({ name: "Ulysse", age: 26 });
	});

	it("uses the last value when a key occurs more than once", () => {
		expect(
			obj.fromEntries([
				["status", "pending"],
				["status", "complete"],
			]),
		).toEqual({ status: "complete" });
	});

	it("supports symbol keys and returns an empty object for no entries", () => {
		const symbol = Symbol("key");
		const object = obj.fromEntries([[symbol, "value"]]);

		expect(object[symbol]).toBe("value");
		expect(obj.fromEntries([])).toEqual({});
	});
});
