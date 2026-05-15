import React, { useMemo, useState } from "react";

import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { usePosts } from "../hooks/usePosts.js";

/**
 * Render the home feed page.
 * @returns {JSX.Element} Home page component.
 */
const Home = () => {
  const [search, setSearch] = useState("");
  const { posts, loading, error, page, totalPages, setPage } = usePosts(1, 10);

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return posts;
    }

    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.authorName.toLowerCase().includes(term)
    );
  }, [posts, search]);

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl bg-white p-4 shadow-card">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by title or author..."
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-text outline-none ring-secondary/60 focus:ring-2"
        />
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="animate-pulse rounded-xl bg-white p-6 shadow-card"
            >
              <div className="h-6 w-2/3 rounded bg-gray-200" />
              <div className="mt-3 h-4 w-1/3 rounded bg-gray-200" />
              <div className="mt-4 h-4 w-full rounded bg-gray-200" />
              <div className="mt-2 h-4 w-5/6 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          {!filteredPosts.length && (
            <p className="text-sm text-muted">No posts found.</p>
          )}
        </div>
      )}

      <ErrorMessage message={error} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
};

export default Home;
