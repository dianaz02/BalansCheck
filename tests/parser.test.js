import { describe, expect, test } from "@jest/globals";
import { parseAmount } from "../parser.js";

describe("parseAmount", () => {
  test("parses a space-grouped amount with a decimal comma and tenge", () => {
    expect(parseAmount("1 234 567,89 тг")).toBe(1234567.89);
  });

  test("parses US-style grouping and decimal separators", () => {
    expect(parseAmount("1,234,567.89")).toBe(1234567.89);
  });

  test("parses European-style grouping and decimal separators", () => {
    expect(parseAmount("1.234.567,89")).toBe(1234567.89);
  });

  test("parses a KZT-prefixed decimal amount", () => {
    expect(parseAmount("KZT 45.67")).toBe(45.67);
  });

  test("preserves a Unicode minus sign", () => {
    expect(parseAmount("−2 500 ₸")).toBe(-2500);
  });

  test("returns null when the input contains no amount", () => {
    expect(parseAmount("not available")).toBeNull();
  });
});
