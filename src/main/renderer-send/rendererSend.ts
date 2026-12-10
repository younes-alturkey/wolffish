import { BrowserWindow, type WebContents } from 'electron'

/**
 * webContents.send into a dead render frame does not throw — Electron logs
 * "Render frame was disposed" with a stack, once per call. A streaming turn
 * makes thousands of calls, so a crashed renderer buries the terminal and the
 * real cause with it. isDestroyed() stays false after a renderer crash; only
 * isCrashed() sees it.
 */
export function sendToRenderer(wc: WebContents, channel: string, payload: unknown): void {
  if (wc.isDestroyed() || wc.isCrashed()) return
  wc.send(channel, payload)
}

export function sendToAllWindows(channel: string, payload: unknown): void {
  for (const w of BrowserWindow.getAllWindows()) {
    if (!w.isDestroyed()) sendToRenderer(w.webContents, channel, payload)
  }
}
