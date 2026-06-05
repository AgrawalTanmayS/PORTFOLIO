import { motion } from "framer-motion";
import certifications from "../data/certifications";

function Certifications() {
  return (
    <section
      id="certifications"
      className="max-w-6xl mx-auto px-6 py-28"
    >
      <h2 className="text-4xl font-bold mb-12 gradient-text">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
            className="
            bg-white/5
            border border-white/10
            backdrop-blur-md
            rounded-2xl
            p-5
            hover:border-violet-500
            transition
            "
          >
            {cert}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;