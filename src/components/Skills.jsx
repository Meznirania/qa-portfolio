import { motion } from "framer-motion"
import {
    SiSelenium,
    SiPostman,
    SiFirebase,
    SiGithub,
    SiJira,
    SiReact,
} from "react-icons/si"

import { FaBug } from "react-icons/fa"


function Skills() {

    const skills = [
        {
            name: "Selenium",
            icon: <SiSelenium size={40} />,
        },
        {
            name: "Postman",
            icon: <SiPostman size={40} />,
        },
        {
            name: "Firebase",
            icon: <SiFirebase size={40} />,
        },
        {
            name: "GitHub",
            icon: <SiGithub size={40} />,
        },
        {
            name: "Jira",
            icon: <SiJira size={40} />,
        },
        {
            name: "React",
            icon: <SiReact size={40} />,
        },
        {
            name: "Bug Testing",
            icon: <FaBug size={40} />,
        },
    ]

    return (
        <section className="relative z-10 px-6 md:px-20 py-24">

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="text-5xl font-bold text-center mb-16"
            >
                My <span className="text-blue-500">Skills</span>
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                {skills.map((skill, index) => (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center shadow-lg hover:border-blue-500 transition"
                    >
                        <div className="flex justify-center mb-5 text-blue-400">
                            {skill.icon}
                        </div>
                        <h3 className="text-xl font-semibold">
                            {skill.name}
                        </h3>

                    </motion.div>

                ))}

            </div>

        </section>
    )
}

export default Skills