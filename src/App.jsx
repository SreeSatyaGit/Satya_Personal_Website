import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Highlights from "./components/Highlights";
import Press from "./components/Press";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <Hero />
        <About />
        <Work />
        <Highlights />
        <Press />
      </main>
      <Contact />
    </>
  );
}
