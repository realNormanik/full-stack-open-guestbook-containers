import { useEffect, useState } from "react";

const request = async (path = "", options) => {
  const response = await fetch(`/api/entries${path}`, options);
  if (!response.ok) throw new Error(`Błąd ${response.status}`);
  return response.status === 204 ? null : response.json();
};

const App = () => {
  const [entries, setEntries] = useState([]);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const run = async (action) => {
    try {
      await action();
      setEntries(await request());
      setError("");
    } catch (e) {
      setError(`Connection failed. ${e.message}`);
    };
  };

  useEffect(() => {
    run(async () => {}).finally(() => setLoading(false));
  }, []);

  const add = async (event) => {
    event.preventDefault();
    setSaving(true);
    await run(async () => {
      await request("", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, message }),
      });
      setMessage("");
    });
    setSaving(false);
  };

  return (
    <div className="split">
      <header className="stage">
        <div className="stage-intro">
          <h1>Guest Book</h1>
          <p className="stage-lead">You made it here. Leave a few words for whoever comes next.</p>
        </div>

        <form className="sign-form" onSubmit={add}>
          <label className="field">
            <span className="field-head">Name</span>
            <input className="field-input" placeholder="Your name" autoComplete="name"
              required maxLength={40}
              value={author} onChange={(e) => setAuthor(e.target.value)} />
          </label>
          <label className="field">
            <span className="field-head">
              Message
              <span aria-hidden="true">{message.length}/200</span>
            </span>
            <textarea className="field-input" placeholder="Write your message"
              required maxLength={200}
              value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <button className="btn-sign" disabled={saving}>
            {saving ? "Adding…" : "Add entry"}
          </button>
        </form>
      </header>

      <main className="wall">
        <div className="wall-head">
          <h2>What people wrote</h2>
          {entries.length > 0 && (
            <span className="wall-count">
              {entries.length} {entries.length === 1 ? "entry" : "entries"}
            </span>
          )}
        </div>

        {error && <p className="notice-error" role="alert">{error}</p>}
        {loading && <p className="loading">Loading entries</p>}
        {!loading && !error && entries.length === 0 && (
          <div className="empty">
            <h3>The wall is empty</h3>
            <p>Add the first entry.</p>
          </div>
        )}

        <ul className="bubbles">
          {entries.map((entry) => (
            <li key={entry._id} className="bubble-item">
              <p className="bubble">{entry.message}</p>
              <div className="signature">
                <strong className="signature-name">{entry.author}</strong>
                <button className="btn-delete" aria-label={`Delete entry by ${entry.author}`}
                  onClick={() => run(() => request(`/${entry._id}`, { method: "DELETE" }))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <p className="py-3 mb-0 text-center text-sm text-foreground">
          Built with React & Docker
        </p>
      </main>

      <footer className="">
        

        {/* GitHub */}
        <aside className="github">
          <div className="z-2 fixed w-50 h-50 right-0 bottom-0 overflow-hidden after:content-[''] after:block after:absolute after:left-0 after:right-0 after:bottom-0 after:z-0 after:border-t-[12.5rem] after:border-t-transparent after:border-l-[12.5rem] after:border-l-transparent after:border-b-[12.5rem] after:border-b-[#343535]">
            <div className="u1 z-1 w-full h-full top-0 right-0 absolute justify-end -rotate-45">
              <a
                target="_blank"
                rel="noreferrer"
                aria-label="github-repo"
                href="https://github.com/realNormanik/full-stack-open-guestbook-containers"
                className="u1 focus:text-g-100 hover:text-[#a6a6a6] text-white text-base font-mono no-underline px-6 pt-[.1875rem] pb-6 m-0 -mb-5 transition-colors duration-[150ms] ease-[cubic-bezier(1,-.115,.975,.855)]"
              >
                <p className="text-current font-normal text-base mt-4 mb-4">
                  View on GitHub
                </p>

                <svg className="fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" aria-hidden="true" width="35" height="35">
                  <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2.3z" />
                </svg>
              </a>
            </div>
          </div>
        </aside>
      </footer>
    </div>
  );
};

export default App;
