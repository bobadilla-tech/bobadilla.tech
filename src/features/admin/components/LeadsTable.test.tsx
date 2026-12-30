import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import LeadsTable, { type LeadRow } from "./LeadsTable";

const leads: LeadRow[] = Array.from({ length: 10 }, (_, index) => ({
	id: String(index),
	source: index % 2 ? "Estimate" : "Contact",
	name: `Lead ${index}`,
	email: `lead${index}@example.test`,
	company: "Example",
	summary: "Summary",
	value: "$0",
	createdAt: "2026-12-01T00:00:00Z",
}));

const toOutput = (rows: LeadRow[]) =>
	renderToString(
		createElement(LeadsTable, {
			leads: rows,
			summary: { total: rows.length, contacts: 5, estimates: 5, totalValue: "$0" },
		}),
	).replaceAll("<!-- -->", "");

describe("LeadsTable", () => {
	it("paginates the leads", () => {
		const output = toOutput(leads);

		expect(output.match(/mailto:/g)).toHaveLength(8);
		expect(output).toContain("Page 1 of 2");
	});

	it("shows the empty state", () => {
		expect(toOutput([])).toContain("No leads matched your search.");
	});
});
