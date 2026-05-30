
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__tag">
        <span className="hero__dot" aria-hidden="true" />
        AI-Powered Video Analysis
      </div>

      <h1 className="hero__heading">
        Turn Videos into
        <br />
        <span className="hero__accent">Actionable Notes</span>
      </h1>

      <p className="hero__sub">
        Paste a YouTube link and let AI extract summaries, key points,
        and structured documentation instantly.
      </p>
    </section>
  );
}
