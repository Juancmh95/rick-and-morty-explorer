import { useEffect, useMemo, useState, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { rm } from "../api/rm";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

function CardsSkeleton() {
  return (
    <div className="bg-white/80 dark:bg-white/5 rounded-lg shadow p-4 animate-pulse">
      <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded mb-3" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
      <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
    </div>
  );
}

export default function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = Math.max(parseInt(searchParams.get("page") || "1", 10), 1);
  const initialQuery = (searchParams.get("q") || "").trim();

  const [page, setPage] = useState(initialPage);
  const [query, setQuery] = useState(initialQuery);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // Callback estable para SearchBar (evita volver a page=1 al paginar)
  const handleSearch = useCallback((text) => {
    setPage(1);
    setQuery(text);
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr(null);

    rm.characters(page, { name: query || undefined })
      .then((d) => { if (alive) setData(d); })
      .catch((e) => { if (alive) setErr(e); })
      .finally(() => { if (alive) setLoading(false); });

    return () => { alive = false; };
  }, [page, query]);

  // sincroniza URL (?page & ?q)
  useEffect(() => {
    const params = {};
    if (page > 1) params.page = String(page);
    if (query) params.q = query;
    setSearchParams(params); // sin replace:true
  }, [page, query, setSearchParams]);

  const results = useMemo(() => data?.results ?? [], [data]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h1 className="text-2xl font-semibold">Rick & Morty — Characters</h1>
        <SearchBar
          placeholder="Buscar un personaje…"
          onSearch={handleSearch}
        />
      </header>

      {loading ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          {Array.from({ length: 12 }).map((_, i) => <CardsSkeleton key={i} />)}
        </div>
      ) : err ? (
        <div className="p-6 bg-red-50 text-red-700 rounded">
          <p className="mb-3 font-medium">Error: {String(err?.message || err)}</p>
          <button
            type="button"
            className="px-3 py-2 rounded border"
            onClick={() => { setPage(1); setQuery(""); }}
          >
            Reintentar
          </button>
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
            {results.map((c) => (
              <li key={c.id}>
                <Link to={`/character/${c.id}`}>
                  <Card
                    title={c.name}
                    subtitle={`${c.status} • ${c.species}`}
                    image={c.image}
                    footer={c.location?.name ? `Última ubicación: ${c.location.name}` : ""}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <nav className="flex items-center gap-3 mt-6">
            <button
              type="button"
              className="px-3 py-2 border rounded disabled:opacity-50"
              disabled={!data?.info?.prev}
              onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }}
            >
              « Anterior
            </button>

            <span>Página {page} de {data?.info?.pages ?? 1}</span>

            <button
              type="button"
              className="px-3 py-2 border rounded disabled:opacity-50"
              disabled={!data?.info?.next}
              onClick={(e) => { e.preventDefault(); setPage((p) => p + 1); }}
            >
              Siguiente »
            </button>
          </nav>
        </>
      )}
    </div>
  );
}
