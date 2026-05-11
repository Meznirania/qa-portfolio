import Hero from "../components/Hero"
import About from "../components/About"
import Skills from "../components/Skills"
import Projects from "../components/Projects"
import Contact from "../components/Contact"
import Education from "../components/Education"
import CV from "../components/CV"
function Home() {
    return (
        <>
            <Hero />

            <About />
            <Education />
            <CV />

            <Skills />

            <Projects />

            <Contact />
        </>
    )
}

export default Home