import { motion } from "framer-motion"

function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#050816] text-white">

            {/* GRID BACKGROUND */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px]" />

            {/* GRADIENT */}
            <div className="absolute w-[700px] h-[700px] bg-purple-700/20 rounded-full blur-3xl"></div>

            {/* CONTENT */}
            <div className="relative z-10 text-center px-6">

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="uppercase tracking-[8px] text-sm text-purple-400 mb-6"
                >
                    QA ENGINEER • SOFTWARE TESTING
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="text-5xl md:text-8xl font-black leading-tight"
                >
                    Bonjour, je suis{" "}
                    <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                        Rania Mezni
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-400 text-xl md:text-3xl mt-10"
                >
                    QA Engineer • Manual Testing • Automation • API Testing
                </motion.p>

            </div>

        </section>
    )
}

export default Hero