import { describe, it, expect } from "vitest";
import { formatBatchStatus } from "./categorize";

describe("formatBatchStatus", () => {
  it("formats idle state", () => {
    expect(formatBatchStatus({ state: "idle" })).toEqual({ text: "Ready" });
  });

  it("formats done state when all repos succeeded", () => {
    expect(
      formatBatchStatus({
        state: "done",
        categorized: 12,
        skipped: 0,
        completedAt: "2026-01-01T00:00:00.000Z",
      }),
    ).toEqual({ text: "Done! 12 categorized, 0 skipped" });
  });

  it("formats done state with partial failures and surfaces the error", () => {
    expect(
      formatBatchStatus({
        state: "done",
        categorized: 10,
        skipped: 2,
        error: "Rate limited",
        completedAt: "2026-01-01T00:00:00.000Z",
      }),
    ).toEqual({
      text: "Done! 10 categorized, 2 failed",
      error: "Rate limited",
    });
  });

  it("formats done state when all repos failed and surfaces the error", () => {
    expect(
      formatBatchStatus({
        state: "done",
        categorized: 0,
        skipped: 225,
        error: "OpenCode API error 400: MissingSessionID",
        completedAt: "2026-01-01T00:00:00.000Z",
      }),
    ).toEqual({
      text: "Failed. 0 categorized, 225 failed",
      error: "OpenCode API error 400: MissingSessionID",
    });
  });

  it("formats cancelled state with failure reason when errors occurred", () => {
    expect(
      formatBatchStatus({
        state: "cancelled",
        categorized: 3,
        skipped: 1,
        error: "No category returned for repo",
        completedAt: "2026-01-01T00:00:00.000Z",
      }),
    ).toEqual({
      text: "Stopped. 3 categorized, 1 failed.",
      error: "No category returned for repo",
    });
  });

  it("formats error state", () => {
    expect(
      formatBatchStatus({ state: "error", message: "Token invalid" }),
    ).toEqual({ text: "Error: Token invalid" });
  });
});
