import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-10 gradient-text">
          About Me
        </h2>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8">
          <p className="text-lg text-gray-300 leading-8">
            Computer Engineering graduate with a
            strong academic record (CGPA 9.93/10)
            and hands-on experience in software
            development, machine learning,
            AI-powered applications, and web technologies.

            <br /><br />

            Passionate about improving product quality,
            enhancing customer experiences, and leveraging
            AI tools to simplify workflows and create
            innovative solutions.

            <br /><br />

            Interested in opportunities within
            Quality Assurance, Customer Success,
            Client Relations, and AI-enabled roles
            that combine technology, creativity,
            and user-focused thinking.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default About;