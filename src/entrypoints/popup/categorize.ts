import type { BatchStatus } from "@/shared/types/messages";
import { h, setJobButtons } from "./shared";

let root: HTMLElement | null = null;
let startBtn: HTMLButtonElement | null = null;
let cancelBtn: HTMLButtonElement | null = null;
let statusText: HTMLParagraphElement | null = null;
let errorText: HTMLParagraphElement | null = null;

export function renderCategorizeTab(): HTMLElement {
  root = h("div", { id: "categorizeTab" });
  root.innerHTML = `
      <h2>Batch Categorize</h2>
      <p>
        Categorize all uncategorized starred repos into Star Lists. The
        process runs in the background so you can close this popup.
      </p>
      <div class="sync-controls">
        <button id="startBatch">Categorize</button>
        <button id="cancelBatch" class="danger" style="display: none">
          Cancel
        </button>
        <p id="batchStatus" class="hint">Ready</p>
        <p id="batchError" class="batch-error" style="display: none"></p>
      </div>
  `;
  return root;
}

export function initCategorizeTab(): void {
  const container = root ?? document;
  startBtn = container.querySelector("#startBatch") as HTMLButtonElement;
  cancelBtn = container.querySelector("#cancelBatch") as HTMLButtonElement;
  statusText = container.querySelector("#batchStatus") as HTMLParagraphElement;
  errorText = container.querySelector("#batchError") as HTMLParagraphElement;

  loadStatus();

  startBtn.addEventListener("click", async () => {
    const reply = await browser.runtime.sendMessage({ type: "startBatch" });
    if (reply?.alreadyRunning) {
      statusText!.textContent = "Batch already running";
    } else if (reply?.error) {
      statusText!.textContent = `Error: ${reply.error}`;
    }
  });

  cancelBtn.addEventListener("click", () => {
    browser.runtime.sendMessage({ type: "cancelBatch" });
    statusText!.textContent = "Cancelling...";
  });
}

function loadStatus() {
  browser.storage.session
    .get("batchStatus")
    .then((r) => r.batchStatus as BatchStatus | undefined)
    .then((status) => renderStatus(status ?? { state: "idle" }));
}

export function formatBatchStatus(status: BatchStatus): {
  text: string;
  error?: string;
} {
  switch (status.state) {
    case "idle":
      return { text: "Ready" };

    case "running":
      if (status.message) {
        return { text: status.message };
      }
      if (status.current > 0) {
        return { text: `Processing ${status.current}: ${status.currentRepo}` };
      }
      return { text: "Starting..." };

    case "done":
      if (status.categorized === 0 && status.skipped > 0) {
        return {
          text: `Failed. 0 categorized, ${status.skipped} failed`,
          error: status.error,
        };
      }
      if (status.skipped > 0) {
        return {
          text: `Done! ${status.categorized} categorized, ${status.skipped} failed`,
          error: status.error,
        };
      }
      return {
        text: `Done! ${status.categorized} categorized, 0 skipped`,
      };

    case "error":
      return { text: `Error: ${status.message}` };

    case "cancelled":
      return {
        text: `Stopped. ${status.categorized} categorized, ${status.skipped} ${status.skipped > 0 ? "failed" : "skipped"}.`,
        error: status.error,
      };
  }
}

function renderStatus(status: BatchStatus) {
  if (!startBtn || !cancelBtn || !statusText || !errorText) return;

  setJobButtons(startBtn, cancelBtn, status.state === "running");

  const formatted = formatBatchStatus(status);
  statusText.textContent = formatted.text;
  if (formatted.error) {
    errorText.textContent = formatted.error;
    errorText.style.display = "block";
  } else {
    errorText.textContent = "";
    errorText.style.display = "none";
  }
}

export function onBatchProgress(status: BatchStatus): void {
  renderStatus(status);
}
