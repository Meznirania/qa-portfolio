import { motion } from "framer-motion"
import profile from "../assets/profile.png"

function About() {
    return (
        <section className="bg-[#f5f5f7] py-32 px-6 md:px-20">

            {/* TITLE */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-24"
            >
                <h2 className="text-5xl font-black text-[#0b1220]">
                    À PROPOS
                </h2>

                <div className="w-28 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>
            </motion.div>

            {/* CARD */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-[40px] shadow-2xl overflow-hidden grid md:grid-cols-2"
            >

                {/* LEFT */}
                <div className="p-12 flex flex-col items-center border-r border-gray-200">

                    <img
                        src={profile}
                        alt="Profile"
                        className="w-64 h-64 object-cover rounded-3xl shadow-xl"
                    />

                    <div className="w-full mt-12 space-y-8">

                        <div className="flex justify-between border-b pb-4">
                            <span className="text-gray-400 uppercase tracking-[3px] text-sm">
                                Rôle
                            </span>

                            <span className="font-semibold text-right text-[#0b1220]">
                                QA Engineer | Manual & Automation Testing
                            </span>
                        </div>

                        <div className="flex justify-between border-b pb-4">
                            <span className="text-gray-400 uppercase tracking-[3px] text-sm">
                                Localisation
                            </span>

                            <span className="font-semibold text-[#0b1220]">
                                Tunisia
                            </span>
                        </div>

                        <div className="flex justify-between border-b pb-4">
                            <span className="text-gray-400 uppercase tracking-[3px] text-sm">
                                Statut
                            </span>

                            <span className="text-purple-600 font-bold">
                                ● Disponible
                            </span>
                        </div>

                    </div>

                </div>

                {/* RIGHT */}
                <div className="p-12 md:p-16">

                    <p className="uppercase tracking-[6px] text-purple-600 text-sm font-bold mb-6">
                        BIOGRAPHIE
                    </p>

                    <h3 className="text-5xl font-black leading-tight text-[#0b1220] mb-10">
                        L'Excellence Logicielle par la{" "}
                        <span className="text-purple-600">
                            Précision
                        </span>{" "}
                        & l'Ingénierie.
                    </h3>

                    <div className="space-y-8 text-gray-600 text-xl leading-relaxed">

                        <p>
                            QA Engineer passionnée par les tests logiciels,
                            l’automatisation et l’assurance qualité.
                            Expérience en tests manuels, API Testing,
                            Selenium et reporting de bugs.
                        </p>

                        <p>
                            Maîtrise des méthodologies Agile,
                            conception des cas de test,
                            validation fonctionnelle et suivi qualité.
                        </p>

                        <p>
                            Objectif : garantir des applications
                            performantes, fiables et une excellente
                            expérience utilisateur.
                        </p>

                    </div>

                </div>

            </motion.div>

        </section>
    )
}

export default About