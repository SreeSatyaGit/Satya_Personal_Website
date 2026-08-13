import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <Hero />
        <Work />
        <About />
      </main>
      <Contact />
    </>
  );
}
