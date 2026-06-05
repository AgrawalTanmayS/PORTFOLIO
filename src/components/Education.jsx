import { motion } from "framer-motion";

const education = [
  {
    year: "2022 - 2026",
    title: "B.Tech Computer Engineering",
    institute: "Indus University, Ahmedabad",
    score: "CGPA: 9.93 / 10",
  },
  {
    year: "2022",
    title: "12th Science",
    institute: "NIB School of Science, Palanpur",
    score: "79.84%",
  },
  {
    year: "2020",
    title: "10th",
    institute: "Shree Nirmal Highschool, Palanpur",
    score: "80.33%",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto px-6 py-28"
    >
      <h2 className="text-4xl font-bold mb-12 gradient-text">
        Education
      </h2>

      <div className="space-y-8">
        {education.map((item, index) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
            className="
            bg-white/5
            border border-white/10
            backdrop-blur-md
            rounded-3xl
            p-6
            "
          >
            <div className="text-violet-400 font-semibold">
              {item.year}
            </div>

            <h3 className="text-2xl font-bold mt-2">
              {item.title}
            </h3>

            <p className="text-gray-300 mt-2">
              {item.institute}
            </p>

            <p className="text-green-400 mt-2 font-semibold">
              {item.score}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Education;