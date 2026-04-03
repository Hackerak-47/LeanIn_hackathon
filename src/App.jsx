import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Team from "./pages/Team";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="bg-black text-white scroll-smooth">
      <Navbar />

      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="events"><Events /></section>
      <section id="team"><Team /></section>
      <section id="contact"><Contact /></section>
    </div>
  );
}