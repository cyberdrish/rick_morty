import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect } from "react";
import { getCharacters } from "../service/api";
import CharacterTable from "./CharacterTable";

function Characters() {
  const navigate = useNavigate();
  const search = useSearch({ from: "/characters" }) as { page?: number };
  const storedCurrent = Number(localStorage.getItem("LocalStoredPage") ?? "1");
  const page = Number(search.page ?? (storedCurrent || 1));

  useEffect(() => {
    localStorage.setItem("LocalStoredPage", String(page));
  }, [page]);

  const setPage = (p: number) =>
    navigate({
      to: "/characters",
      search: { page: p },
    });

  const query = useQuery({
    queryKey: ["characters", page],
    queryFn: () => getCharacters(page),
    placeholderData: (prev) => prev,
  });

  const totalPages = query.data?.info.pages ?? page;

  return (
    <div>
      <div>
        <div>
          <h2 className="text-4xl m-10">Characters</h2>
          <span className="m-4">
            Page {page} / {totalPages}
          </span>
          <button
            className="transition-colors rounded-xl border-1 border-solid border-transparent text-xl font-medium cursor-pointer bg-gray-800 disabled:text-gray-500 py-2.5 px-5 disabled:bg-gray-700 mb-8"
            disabled={query.isFetching}
            onClick={() => query.refetch()}
          >
            Refresh
          </button>
          {query.isFetching && <span>Loading…</span>}
        </div>
        {query.isError && (
          <p>Failed to load:{(query.error as Error).message}</p>
        )}
        {query.data && (
          <>
            <CharacterTable data={query.data.results} />
            <div>
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page <= 1 || query.isFetching}
                className="transition-colors rounded-xl border-1 border-solid border-transparent text-xl font-medium cursor-pointer bg-gray-800 disabled:text-gray-500 py-2.5 px-5 disabled:bg-gray-700"
              >
                Prev
              </button>
              <span>
                Page {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page >= totalPages || query.isFetching}
                className="transition-colors rounded-xl border-1 border-solid border-transparent text-xl font-medium cursor-pointer bg-gray-800 disabled:text-gray-500 py-2.5 px-5 disabled:bg-gray-700"
              >
                Next
              </button>
              {query.isFetching && "Loading..."}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Characters;
