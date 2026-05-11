import { motion } from "framer-motion"
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaPhone
} from "react-icons/fa"

function Contact() {
    return (
        <section className="bg-[#f5f5f7] py-32 px-6 md:px-20">

            {/* TITLE */}
            <div className="text-center mb-24">

                <h2 className="text-5xl font-black text-[#0b1220]">
                    CONTACT
                </h2>

                <div className="w-28 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

            </div>

            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">

                {/* LEFT */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-[35px] shadow-2xl p-12 border border-gray-200"
                >

                    <p className="uppercase tracking-[6px] text-purple-600 text-sm font-bold mb-6">
                        LET'S CONNECT
                    </p>

                    <h3 className="text-5xl font-black text-[#0b1220] leading-tight mb-10">
                        Intéressé(e) par mon profil QA ?
                    </h3>

                    <p className="text-gray-600 text-xl leading-relaxed mb-12">
                        Disponible pour des opportunités QA,
                        tests logiciels, automation testing
                        et collaboration sur des projets tech.
                    </p>

                    <div className="space-y-8">

                        <div className="flex items-center gap-5">

                            <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center">
                                <FaEnvelope size={24} />
                            </div>

                            <div>
                                <p className="text-gray-400 text-sm uppercase tracking-[3px]">
                                    Email
                                </p>

                                <p className="text-[#0b1220] font-bold text-lg">
                                    yourmail@gmail.com
                                </p>
                            </div>

                        </div>

                        <div className="flex items-center gap-5">

                            <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center">
                                <FaPhone size={24} />
                            </div>

                            <div>
                                <p className="text-gray-400 text-sm uppercase tracking-[3px]">
                                    Phone
                                </p>

                                <p className="text-[#0b1220] font-bold text-lg">
                                    +216 XX XXX XXX
                                </p>
                            </div>

                        </div>

                    </div>

                </motion.div>

                {/* RIGHT */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#050816] text-white rounded-[35px] shadow-2xl p-12"
                >

                    <p className="uppercase tracking-[6px] text-purple-400 text-sm font-bold mb-6">
                        SOCIAL LINKS
                    </p>

                    <h3 className="text-5xl font-black leading-tight mb-12">
                        Retrouvez-moi en ligne.
                    </h3>

                    <div className="space-y-8">

                        <a
                            href="https://github.com/"
                            target="_blank"
                            className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500 transition"
                        >

                            <div className="flex items-center gap-5">

                                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                                    <FaGithub size={28} />
                                </div>

                                <div>
                                    <p className="text-gray-400">
                                        GitHub
                                    </p>

                                    <p className="font-bold text-xl">
                                        github.com/rania
                                    </p>
                                </div>

                            </div>

                        </a>

                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500 transition"
                        >

                            <div className="flex items-center gap-5">

                                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                                    <FaLinkedin size={28} />
                                </div>

                                <div>
                                    <p className="text-gray-400">
                                        LinkedIn
                                    </p>

                                    <p className="font-bold text-xl">
                                        linkedin.com/in/rania
                                    </p>
                                </div>

                            </div>

                        </a>

                    </div>

                </motion.div>

            </div>

        </section>
    )
}

export default Contact