
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <div className="navbar__icon" aria-hidden="true">▶</div>
        <span className="navbar__title">NoteAI</span>
      </div>
      <span className="navbar__badge">● LIVE</span>
    </nav>
  );
}
