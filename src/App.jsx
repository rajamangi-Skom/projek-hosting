import { useState } from "react";
import Navbar from "../src/Components/layout/Navbar/Navbar.jsx";
import Projects from "../src/Components/pages/Project/Project.jsx";
import Skills from "../src/Components/pages/Skiils/Skills.jsx";
import Hero from "../src/Components/pages/Hero/Hero.jsx";
import Footer from "./Components/layout/Footer/Footer.jsx";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar setSearch={setSearch} />
      <Hero />
      <Skills />
      <Projects search={search} />
      <Footer />
    </>
  );
}

export default App;
