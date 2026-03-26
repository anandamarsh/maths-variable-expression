export default function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Interactive Maths</p>
        <h1>Maths Variable Expression</h1>
        <p className="lede">
          Hello world. This project is now scaffolded, renamed, and ready for the
          next session to turn Jai&apos;s variable-expression lesson analysis into a
          game.
        </p>
        <div className="status-grid">
          <div className="status-card">
            <span className="status-label">Stage</span>
            <strong>Hello world</strong>
          </div>
          <div className="status-card">
            <span className="status-label">Lesson context</span>
            <strong>Copied into repo</strong>
          </div>
          <div className="status-card">
            <span className="status-label">Next target</span>
            <strong>Build the game loop</strong>
          </div>
        </div>
        <div className="context-note">
          <span>Context bundle:</span>
          <code>lesson-play-context/jai_write_var_expr</code>
        </div>
      </section>
    </main>
  );
}
