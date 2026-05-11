import { motion } from "framer-motion"

function Education() {

    const education = [
        {
            title: "QA & Software Testing Training",
            school: "Self-learning / Online Courses",
            year: "2024 - 2025",
            desc: "Manual Testing, Selenium Automation, API Testing, Postman, Jira"
        },
        {
            title: "Bachelor Degree (Example)",
            school: "Your University / Institute",
            year: "2021 - 2024",
            desc: "Computer Science / Software Engineering fundamentals"
        },
        {
            title: "Certifications",
            school: "Coursera / Udemy",
            year: "2024",
            desc: "QA Testing, Automation Testing, REST API Testing"
        }
    ]

    return (
        <section id="education" className="relative z-10 px-6 md:px-20 py-24">

            {/* Title */}
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl font-bold text-center mb-16"
            >
                My <span className="text-purple-500">Education</span>
            </motion.h2>

            {/* Timeline */}
            <div className="space-y-10 border-l border-gray-700 pl-6">

                {education.map((item, index) => (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="relative bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:border-blue-500 transition"
                    >

                        {/* Dot */}
                        <div className="absolute -left-3 top-6 w-3 h-3 bg-blue-500 rounded-full"></div>

                        <h3 className="text-xl font-bold text-white">
                            {item.title}
                        </h3>

                        <p className="text-blue-400 text-sm mt-1">
                            {item.school} • {item.year}
                        </p>

                        <p className="text-gray-400 mt-3">
                            {item.desc}
                        </p>

                    </motion.div>

                ))}

            </div>

        </section>
    )
}

export default Education