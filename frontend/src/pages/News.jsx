import { useEffect, useMemo, useState } from "react";
import { getNews } from "../services/api";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import Badge from "../components/Badge";

export default function News() {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const PAGE_SIZE = 5;

  useEffect(() => {
    setLoading(true);
    getNews()
      .then((res) => {
        const newsArray = Array.isArray(res?.data?.data) ? res.data.data : [];

        setNews(newsArray);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  // Derived data (must be before returns)
  const categories = useMemo(() => {
    return Array.from(new Set(news.map((n) => n.category).filter(Boolean)));
  }, [news]);

  const filteredNews =
    category === "all" ? news : news.filter((n) => n.category === category);

  const start = (page - 1) * PAGE_SIZE;
  const paginated = filteredNews.slice(start, start + PAGE_SIZE);
  const totalPages = Math.ceil(filteredNews.length / PAGE_SIZE);

  // Conditional UI
  if (loading) return <Loading />;
  if (error) return <ErrorState />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Market News</h1>

        <select
          className="border rounded px-2 py-1 rounded text-sm
            bg-white text-gray-900
            dark:bg-gray-800 dark:text-gray-100
            dark:border-gray-700
            focus:outline-none focus:ring-2 focus:ring-pulse-primary"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* News List */}
      <div className="space-y-4">
        {paginated.length === 0 && (
          <div className="text-sm text-gray-500">No news available</div>
        )}

        {paginated.map((item) => (
          <div
            key={item.id}
            className="border rounded p-4 transition
    bg-white dark:bg-gray-800
    hover:bg-gray-50 dark:hover:bg-gray-700
    border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-medium">{item.title}</h2>
              <Badge label={item.category} />
            </div>

            <div className="text-sm text-gray-500 flex justify-between">
              <span>{item.source}</span>
              <span>{new Date(item.timestamp).toLocaleString()}</span>
            </div>

            <p className="text-sm mt-2 text-gray-400">{item.summary}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-end gap-2">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          <span className="text-sm flex items-center">
            Page {page} of {totalPages}
          </span>

          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
