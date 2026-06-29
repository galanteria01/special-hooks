import { renderHook, act } from "@testing-library/react";

import useTable from "./use-table";

const data = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }));

describe("useTable", () => {
  it("paginates", () => {
    const { result } = renderHook(() =>
      useTable({ data, initialPageSize: 10 })
    );
    expect(result.current.totalPages).toBe(3);
    expect(result.current.paginatedData).toHaveLength(10);
    expect(result.current.paginatedData[0].id).toBe(1);

    act(() => result.current.nextPage());
    expect(result.current.currentPage).toBe(2);
    expect(result.current.paginatedData[0].id).toBe(11);
  });

  it("sorts via toggleSort", () => {
    const { result } = renderHook(() =>
      useTable({ data, initialPageSize: 5 })
    );
    act(() => result.current.toggleSort("id"));
    expect(result.current.sortDirection).toBe("asc");
    act(() => result.current.toggleSort("id"));
    expect(result.current.sortDirection).toBe("desc");
    expect(result.current.paginatedData[0].id).toBe(25);
  });
});
