/** Gộp className, bỏ giá trị falsy */
export function clsx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ')
}
