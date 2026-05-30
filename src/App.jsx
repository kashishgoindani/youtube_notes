import Background from "./components/Background";
import Navbar     from "./components/Navbar";
import Hero       from "./components/Hero";
import UrlForm    from "./components/UrlForm";
import Features   from "./components/Features";

export default function App() {
  return (
    <div className="app">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <UrlForm />
        <Features />
      </main>
    </div>
  );
}
