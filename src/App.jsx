import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import BackgroundGlow from "./components/BackgroundGlow"
import Contact from "./components/Contact"
import About from "./components/About"
import Experience from "./components/Experience"
import { useState, useEffect } from "react"
function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])
  return (
    <div className="bg-white text-black dark:bg-black dark:text-white">

      <BackgroundGlow />

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Hero />
      <About />
      <Experience />
      <Skills />

      <Projects />
      <Contact />

    </div>
  )
}

export default App