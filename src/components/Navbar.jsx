import { motion } from "framer-motion"
import { useState } from "react"

function Navbar({ darkMode, setDarkMode }) {

    const [lang, setLang] = useState("FR")

    const toggleLanguage = () => {
        setLang(lang === "FR" ? "EN" : "FR")
    }

    const text = {
        FR: {
            home: "Accueil",
            skills: "Compétences",
            projects: "Projets",
            contact: "Contact"
        },
        EN: {
            home: "Home",
            skills: "Skills",
            projects: "Projects",
            contact: "Contact"
        }
    }

    return (
        <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800 backdrop-blur-md sticky top-0 z-50">

            {/* LOGO */}
            <motion.h1
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="text-3xl font-extrabold text-blue-500"
            >
                QA Portfolio
            </motion.h1>

            {/* MENU */}
            <motion.ul
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hidden md:flex gap-8 text-lg"
            >
                <li className="hover:text-blue-500 cursor-pointer">
                    {text[lang].home}
                </li>

                <li className="hover:text-blue-500 cursor-pointer">
                    {text[lang].skills}
                </li>

                <li className="hover:text-blue-500 cursor-pointer">
                    {text[lang].projects}
                </li>

                <li className="hover:text-blue-500 cursor-pointer">
                    {text[lang].contact}
                </li>
            </motion.ul>

            {/* BUTTONS */}
            <div className="flex items-center gap-4">

                {/* SLIDE BUTTON */}
                <button
                    onClick={toggleLanguage}
                    className="relative w-20 h-9 flex items-center bg-gray-800 rounded-full p-1 transition"
                >

                    <div
                        className={`absolute w-7 h-7 bg-white rounded-full shadow-md transform transition duration-300
                        ${lang === "FR" ? "translate-x-0" : "translate-x-10"}`}
                    />

                    <span className="w-1/2 text-xs text-center text-white z-10">
                        FR
                    </span>

                    <span className="w-1/2 text-xs text-center text-white z-10">
                        EN
                    </span>

                </button>



            </div>

        </nav>
    )
}

export default Navbar