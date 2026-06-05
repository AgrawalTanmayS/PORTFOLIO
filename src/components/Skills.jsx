import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "Java", "C", "C++"],
  },
  {
    title: "Web Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
    ],
  },
  {
    title: "AI & Data Science",
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-Learn",
    ],
  },
  {
    title: "Testing & QA",
    skills: [
      "Manual Testing",
      "JIRA",
      "Selenium",
      "Postman",
      "Test Case Writing",
      "Bug Reporting",
    ],
  },
  {
    title: "AI Tools",
    skills: [
      "ChatGPT",
      "Gemini",
      "Claude",
      "GitHub Copilot",
      "Prompt Engineering",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-28"
    >
      <h2 className="text-4xl font-bold mb-12 gradient-text">
        Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6"
          >
            <h3 className="text-2xl font-semibold mb-5">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="
                  px-4 py-2
                  rounded-full
                  bg-violet-600/20
                  border border-violet-500/30
                  hover:bg-violet-600/30
                  transition
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;