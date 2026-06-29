import { useCallback, useMemo, useState } from "react";

export type SortDirection = "asc" | "desc";

export interface UseTableOptions<T> {
  data: T[];
  initialPageSize?: number;
  initialPage?: number;
  initialSortBy?: keyof T | null;
  initialSortDirection?: SortDirection;
}

export interface UseTableReturn<T> {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  paginatedData: T[];
  sortBy: keyof T | null;
  sortDirection: SortDirection;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  toggleSort: (column: keyof T) => void;
}

export default function useTable<T>({
  data,
  initialPageSize = 10,
  initialPage = 1,
  initialSortBy = null,
  initialSortDirection = "asc",
}: UseTableOptions<T>): UseTableReturn<T> {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSizeState] = useState(initialPageSize);
  const [sortBy, setSortBy] = useState<keyof T | null>(initialSortBy);
  const [sortDirection, setSortDirection] =
    useState<SortDirection>(initialSortDirection);

  const sortedData = useMemo(() => {
    if (!sortBy) return data;
    const copy = [...data];
    copy.sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      if (av == null && bv == null) return 0;
      if (av == null) return sortDirection === "asc" ? -1 : 1;
      if (bv == null) return sortDirection === "asc" ? 1 : -1;
      if (av < bv) return sortDirection === "asc" ? -1 : 1;
      if (av > bv) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [data, sortBy, sortDirection]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(sortedData.length / pageSize)),
    [sortedData.length, pageSize]
  );

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const setPage = useCallback(
    (page: number) => {
      setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    },
    [totalPages]
  );

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setCurrentPage(1);
  }, []);

  const nextPage = useCallback(
    () => setCurrentPage((p) => Math.min(p + 1, totalPages)),
    [totalPages]
  );

  const prevPage = useCallback(
    () => setCurrentPage((p) => Math.max(p - 1, 1)),
    []
  );

  const toggleSort = useCallback((column: keyof T) => {
    setSortBy((prevColumn) => {
      if (prevColumn === column) {
        setSortDirection((dir) => (dir === "asc" ? "desc" : "asc"));
        return prevColumn;
      }
      setSortDirection("asc");
      return column;
    });
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    pageSize,
    totalPages,
    paginatedData,
    sortBy,
    sortDirection,
    setPage,
    setPageSize,
    nextPage,
    prevPage,
    toggleSort,
  };
}
