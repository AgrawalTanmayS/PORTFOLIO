import { motion } from "framer-motion";

const strengths = [
  "Quality Assurance & Testing",
  "Customer Success",
  "Client Communication",
  "AI-Assisted Productivity",
  "Technical Troubleshooting",
  "Problem Solving",
  "Agile Collaboration",
  "Process Improvement",
];

function Strengths() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-12 gradient-text">
        Featured Strengths
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {strengths.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.1,
              duration: 0.6,
            }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md
            border border-white/10 rounded-2xl
            p-6 hover:border-violet-500
            transition"
          >
            <h3 className="font-semibold text-center">
              {item}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Strengths;