import React, { useMemo } from "react";

import ErrorMessage from "../components/ErrorMessage.jsx";
import PostCard from "../components/PostCard.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { usePosts } from "../hooks/usePosts.js";

/**
 * Render the profile page.
 * @returns {JSX.Element} Profile page component.
 */
const Profile = () => {
  const { user } = useAuth();
  const { posts, loading, error } = usePosts(1, 20);

  const myPosts = useMemo(() => {
    if (!user) {
      return [];
    }

    return posts.filter((post) => post.authorName === user.username);
  }, [posts, user]);

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl bg-white p-6 shadow-card">
        <h1 className="font-serif text-3xl text-primary">Your profile</h1>
        <p className="mt-2 text-sm text-muted">{user?.email}</p>
      </div>

      {loading ? (
        <p className="text-sm text-muted">Loading your posts...</p>
      ) : (
        <div className="space-y-4">
          {myPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          {!myPosts.length && (
            <p className="text-sm text-muted">You have not published yet.</p>
          )}
        </div>
      )}
      <ErrorMessage message={error} />
    </section>
  );
};

export default Profile;
