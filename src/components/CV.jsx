import { motion } from "framer-motion"

function CV() {
    return (
        <section className="relative z-10 px-6 md:px-20 py-24">

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl font-bold text-center mb-16"
            >
                My <span className="text-blue-500">CV</span>
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="max-w-3xl mx-auto bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 text-center shadow-xl"
            >

                <h3 className="text-2xl font-bold mb-4">
                    Download My Resume
                </h3>

                <p className="text-gray-400 mb-8">
                    You can download my full CV to see my experience, skills, and academic background in detail.
                </p>

                <a
                    href="/cv.pdf"
                    download
                    className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
                >
                    Download CV
                </a>

            </motion.div>

        </section>
    )
}

export default CV