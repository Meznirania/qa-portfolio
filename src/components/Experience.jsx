import { motion } from "framer-motion"
import { FaBriefcase, FaGraduationCap } from "react-icons/fa"

function Experience() {

    const experiences = [
        {
            title: "QA Analyst",
            company: "Business Soccer",
            date: "2024 - Present",
            tasks: [
                "Manual Testing & Regression Testing",
                "API Testing with Postman",
                "Bug Reporting & Tracking",
                "Test Case Design",
                "Collaboration with Developers",
            ],
        },

        {
            title: "Automation Testing Training",
            company: "Vision Digital Lab",
            date: "2024",
            tasks: [
                "Selenium WebDriver",
                "Cypress Automation",
                "QA Methodologies",
                "Agile Testing",
            ],
        },
    ]

    const education = [
        {
            title: "ISTQB Foundation Level",
            school: "GASQ",
            date: "2023 - 2024",
            desc: "Software testing principles, test design and QA best practices.",
        },

        {
            title: "Automation Testing Certification",
            school: "Vision Digital Lab",
            date: "2024 - 2025",
            desc: "Practical training in Selenium, Cypress and automated QA workflows.",
        },
    ]

    return (
        <section className="bg-[#f5f5f7] py-32 px-6 md:px-20">

            {/* TITLE */}
            <div className="text-center mb-24">

                <h2 className="text-5xl font-black text-[#0b1220]">
                    PARCOURS PROFESSIONNEL
                </h2>

                <div className="w-28 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

            </div>

            <div className="grid lg:grid-cols-2 gap-20">

                {/* EXPERIENCE */}
                <div>

                    <div className="flex items-center gap-4 mb-16">

                        <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl">
                            <FaBriefcase size={24} />
                        </div>

                        <h3 className="text-3xl font-bold text-[#0b1220]">
                            Expérience Professionnelle
                        </h3>

                    </div>

                    <div className="space-y-10">

                        {experiences.map((exp, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-white rounded-[35px] shadow-xl p-10 border border-gray-200"
                            >

                                <div className="flex justify-between items-start mb-8">

                                    <div>

                                        <h4 className="text-3xl font-bold text-[#0b1220]">
                                            {exp.title}
                                        </h4>

                                        <p className="text-purple-600 font-bold mt-2">
                                            {exp.company}
                                        </p>

                                    </div>

                                    <span className="bg-gray-100 px-5 py-2 rounded-full text-sm text-gray-500 font-semibold">
                                        {exp.date}
                                    </span>

                                </div>

                                <ul className="space-y-5">

                                    {exp.tasks.map((task, i) => (

                                        <li
                                            key={i}
                                            className="flex items-start gap-4 text-gray-600 text-lg"
                                        >

                                            <span className="text-purple-500 mt-2">
                                                •
                                            </span>

                                            {task}

                                        </li>

                                    ))}

                                </ul>

                            </motion.div>

                        ))}

                    </div>

                </div>

                {/* EDUCATION */}
                <div>

                    <div className="flex items-center gap-4 mb-16">

                        <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
                            <FaGraduationCap size={24} />
                        </div>

                        <h3 className="text-3xl font-bold text-[#0b1220]">
                            Education
                        </h3>

                    </div>

                    <div className="space-y-10">

                        {education.map((edu, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-white rounded-[35px] shadow-xl p-10 border border-gray-200"
                            >

                                <div className="flex justify-between items-start mb-8">

                                    <div>

                                        <h4 className="text-3xl font-bold text-[#0b1220]">
                                            {edu.title}
                                        </h4>

                                        <p className="text-blue-600 font-bold mt-2">
                                            {edu.school}
                                        </p>

                                    </div>

                                    <span className="bg-gray-100 px-5 py-2 rounded-full text-sm text-gray-500 font-semibold">
                                        {edu.date}
                                    </span>

                                </div>

                                <p className="text-gray-600 text-lg leading-relaxed">
                                    {edu.desc}
                                </p>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Experience