export function cx(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function coordinatesLabel(): string {
  return "23.2599° N / 77.4126° E";
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}
