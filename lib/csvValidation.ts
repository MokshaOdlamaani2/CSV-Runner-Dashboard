import { z } from "zod";

export const CsvDataSchema = z.array(
  z.object({
    date: z.string(),
    person: z.string(),
    miles: z.preprocess((val) => Number(val), z.number()),
  })
);

export function validateCsvHeaders(headers: string[]) {
  const required = ["date", "person", "miles"];
  const missing = required.filter((h) => !headers.includes(h));
  if (missing.length) throw new Error(`Missing headers: ${missing.join(", ")}`);
}
