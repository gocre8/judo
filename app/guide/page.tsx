import Link from "next/link";

export default function GuidePage() {
  return (
    <div className="section">
      <section className="detail-hero">
        <h1>Guide</h1>
        <p className="muted-label">Reference notes for Judo and Jiu-Jitsu study, exports, connections, and direction cues.</p>
      </section>

      <section className="detail-panel private-note">
        <h3>Private Study Tool</h3>
        <p>
          This is a personal study app for me and a few friends I train with. Please don&apos;t repost or share it widely.
          It is not a coaching resource: the notes and images are study aids, not checked instruction, so learn techniques
          from a qualified instructor.
        </p>
      </section>

      <section className="guide-columns">
        <div className="guide-column">
          <section className="detail-panel">
            <h3>Judo</h3>
            <ul className="unordered-list">
              <li>
                Browse Judo throws by family in the <Link className="text-link" href="/library?practice=Judo">Judo library</Link>.
              </li>
              <li>
                Kuzushi arrows now mark the primary and secondary off-balancing directions for throws like <Link className="text-link" href="/moves/deashi-harai">Deashi Harai</Link> and <Link className="text-link" href="/moves/osoto-gari">Osoto Gari</Link>.
              </li>
              <li>
                Filter by direction in the library with options like <Link className="text-link" href="/library?practice=Judo&kuzushi=forward-right">forward-right ↗</Link> or <Link className="text-link" href="/library?practice=Judo&kuzushi=backward-right">backward-right ↘</Link>.
              </li>
            </ul>
          </section>

          <section className="detail-panel">
            <h3>Judo Direction Arrows</h3>
            <ul className="unordered-list">
              <li><strong>Primary arrow</strong> is the main kuzushi direction to study first.</li>
              <li><strong>Secondary arrow</strong> is a common adjacent or follow-on direction when stance, timing, or reaction shifts.</li>
              <li>Read them as study cues, not rigid absolutes for every grip, stance, or entry variation.</li>
            </ul>
            <p className="muted-label">
              Example: paired arrows on <Link className="text-link" href="/moves/deashi-harai">Deashi Harai</Link> and <Link className="text-link" href="/moves/uchi-mata">Uchi Mata</Link> show the main entry direction first and the nearby secondary direction second.
            </p>
            <ul className="unordered-list">
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=forward"><strong>↑</strong> forward kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=backward"><strong>↓</strong> backward kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=left"><strong>←</strong> left kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=right"><strong>→</strong> right kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=forward-right"><strong>↗</strong> forward-right kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=forward-left"><strong>↖</strong> forward-left kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=backward-right"><strong>↘</strong> backward-right kuzushi</Link></li>
              <li><Link className="text-link" href="/library?practice=Judo&kuzushi=backward-left"><strong>↙</strong> backward-left kuzushi</Link></li>
            </ul>
          </section>
        </div>

        <div className="guide-column">
          <section className="detail-panel">
            <h3>Jiu-Jitsu</h3>
            <ul className="unordered-list">
              <li>
                Browse position groups in the <Link className="text-link" href="/library?practice=Jiu-Jitsu">Jiu-Jitsu library</Link>.
              </li>
              <li>
                The first decision views are live on <Link className="text-link" href="/moves/closed-guard">Closed Guard</Link> and will expand into passing and top control next.
              </li>
              <li>
                Training context is filterable with <Link className="text-link" href="/library?practice=Jiu-Jitsu&training=Gi">Gi</Link> and <Link className="text-link" href="/library?practice=Jiu-Jitsu&training=No-gi">No-gi</Link>.
              </li>
            </ul>
          </section>

          <section className="detail-panel">
            <h3>BJJ Points (IBJJF)</h3>
            <ul className="unordered-list">
              <li><strong>4</strong> — Mount, or back control with both hooks in.</li>
              <li><strong>3</strong> — Guard pass (to side control, north-south, kesa, and so on).</li>
              <li><strong>2</strong> — Takedown, sweep from guard, or knee on belly.</li>
              <li>Points count only after you hold the position for 3 seconds. Submissions win outright and score no points.</li>
              <li>Moves that score show a points badge in the library and on the move page.</li>
              <li>
                Source: <a className="text-link" href="https://ibjjf.com/books-videos" target="_blank" rel="noreferrer">IBJJF rule book</a>. Kids and juvenile divisions use the same values.
              </li>
            </ul>
          </section>

          <section className="detail-panel">
            <h3>Class Tips</h3>
            <ul className="unordered-list">
              <li>
                <strong>Grip with your weak hand first, turning at the hips.</strong> Taking the first grip with the weak hand while the hips are turned protects you from being swept or thrown while you build your grips. (From class, December 2026.)
              </li>
            </ul>
          </section>

          <section className="detail-panel">
            <h3>Connections And Notes</h3>
            <ul className="unordered-list">
              <li><strong>Connects to</strong> is a generalized fallback bucket.</li>
              <li><strong>Sets up</strong> means this move tends to lead into the next one.</li>
              <li><strong>Follows from</strong> means this move is often available after the listed move or reaction.</li>
              <li><strong>Counters</strong> means this move answers the other move.</li>
              <li><strong>If defended, look for</strong> means a failed or blocked attack may open those options.</li>
              <li><strong>Countered by</strong> means the listed move answers this one (the reverse of Counters).</li>
              <li><strong>Works with</strong> means the moves pair well but are less directional.</li>
              <li><Link className="text-link" href="/progress#notes-export"><strong>Export notes</strong></Link> creates a readable Markdown file.</li>
              <li><strong>Backup JSON</strong> keeps the machine-readable browser backup for future restore work.</li>
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}
