export const FPS = 30;

export const colors = {
  brand: "#5b5bf6",
  brandDark: "#4a3ee0",
  text: "#16161d",
  muted: "#6b6b78",
  surface: "#ffffff",
  panel: "#f2f2f7",
  green: "#34c759",
};

export const font =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif';
export const mono = '"SF Mono", ui-monospace, Menlo, monospace';

/** Seconds → frames. */
export const s = (seconds: number) => Math.round(seconds * FPS);
