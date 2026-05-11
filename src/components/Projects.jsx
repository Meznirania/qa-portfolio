import { motion } from "framer-motion"

function Projects() {

    const projects = [
        {
            title: "Selenium Automation",
            desc: "Automated UI testing using Selenium and C#.",
        },
        {
            title: "API Testing",
            desc: "REST API validation using Postman.",
        },
        {
            title: "Bug Reports",
            desc: "Professional QA bug reporting workflow.",
        },
    ]

    return (
        <section className="relative z-10 px-6 md:px-20 py-24">

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold text-center mb-16"
            >
                My <span className="text-purple-500">Projects</span>
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-10">

                {projects.map((project, index) => (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ delay: index * 0.2 }}
                        className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-lg hover:border-purple-500 transition"
                    >

                        <h3 className="text-2xl font-bold mb-4">
                            {project.title}
                        </h3>

                        <p className="text-gray-400">
                            {project.desc}
                        </p>

                    </motion.div>

                ))}

            </div>

        </section>
    )
}

export default Projects