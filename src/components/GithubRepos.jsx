import { useState, useEffect } from 'react';

const USERNAME = 'shnclrsolas';

function RepoCard({
  name,
  description,
  html_url,
  language,
  stargazers_count
}) {
  return (
    <article className="github-repo-card flex flex-col gap-3 p-4">

      <h3 className="font-bold break-all">
        {name}
      </h3>

      <p className="text-sm leading-relaxed">
        {description || 'No description provided.'}
      </p>

      <div className="flex flex-wrap items-center gap-2">

        <span className="repo-tag">
          {language || 'Other'}
        </span>

        <span className="repo-tag">
          ☆ {stargazers_count}
        </span>

      </div>

      <a
        href={html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="work-link mt-auto"
      >
        View Repository ↗
      </a>

    </article>
  );
}

export default function GithubRepos() {

  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {

    const controller = new AbortController();

    async function fetchRepos() {

      setLoading(true);
      setError('');

      try {

        const response = await fetch(
          `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            `Unable to load repositories (${response.status}).`
          );
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setRepos(data);
        }

      } catch (err) {

        if (!controller.signal.aborted) {
          setError(err.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    fetchRepos();

    return () => controller.abort();

  }, [retry]);

  return (
    <section className="github-section mt-8 p-4 md:p-6">

      <h2 className="text-xl md:text-2xl font-bold">
        My GitHub Repositories ✩
      </h2>

      <p className="mb-5">
        Explore my latest public coding projects,
        fetched directly from GitHub.
      </p>

      {loading && (
        <p role="status">
          Loading repositories... ♡
        </p>
      )}

      {error && (
        <div role="alert">
          <p>{error}</p>

          <button
            onClick={() => setRetry(old => old + 1)}
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && repos.length === 0 && (
        <p>No public repositories found.</p>
      )}

      {!loading && !error && (
        <div className="github-grid grid grid-cols-1 md:grid-cols-2 gap-4">

          {repos.map(repo => (
            <RepoCard
              key={repo.id}
              {...repo}
            />
          ))}

        </div>
      )}

      <div className="mt-6 text-center">

        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="gamebutton"
        >
          Visit My GitHub Profile ♡
        </a>

      </div>

    </section>
  );
}
