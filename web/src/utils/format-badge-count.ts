// Contadores da sidebar cabem em ~3 caracteres: acima de 99 vira "99+".
export function formatBadgeCount(count: number): string {
  return count > 99 ? "99+" : String(count);
}
