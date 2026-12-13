export interface PaginationResult<T> {
  readonly items: readonly T[];
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly hasPrev: boolean;
  readonly hasNext: boolean;
}

export function paginate<T>(items: readonly T[], page: number, perPage: number): PaginationResult<T> {
  const safePerPage = Math.max(1, Math.floor(perPage));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePerPage));
  const currentPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (currentPage - 1) * safePerPage;
  return {
    items: items.slice(start, start + safePerPage),
    currentPage,
    totalPages,
    totalItems,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages,
  };
}

export function pageNumbers(totalItems: number, perPage: number): number[] {
  const totalPages = Math.max(1, Math.ceil(totalItems / Math.max(1, perPage)));
  return Array.from({ length: totalPages }, (_, index) => index + 1);
}

export function pageHref(basePath: string, page: number): string {
  const normalized = basePath === '/' ? '/' : `${basePath.replace(/\/+$/, '')}/`;
  if (page <= 1) return normalized;
  return normalized === '/' ? `/page/${page}/` : `${normalized}page/${page}/`;
}
