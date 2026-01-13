export function paddingToStyle(padding?: { top?: number; right?: number; bottom?: number; left?: number }) {
  if (!padding) return {};
  return {
    paddingTop: padding.top ?? 0,
    paddingRight: padding.right ?? 0,
    paddingBottom: padding.bottom ?? 0,
    paddingLeft: padding.left ?? 0
  } as const;
}

export function applyCssVars(vars?: Record<string, string>) {
  if (!vars) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(vars)) {
    out[`--${k}`] = String(v);
  }
  return out;
}
