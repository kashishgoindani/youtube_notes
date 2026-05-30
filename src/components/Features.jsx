import { FEATURES } from "../constants";

export default function Features() {
  return (
    <section className="features" aria-label="Key features">
      {FEATURES.map(f => (
        <div className="feat-card" key={f.name}>
          <div className="feat-card__emoji" aria-hidden="true">{f.emoji}</div>
          <h3 className="feat-card__name">{f.name}</h3>
          <p className="feat-card__desc">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}
