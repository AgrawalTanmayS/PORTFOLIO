import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

function Hero() {
  return (
    <section
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Tanmay S. Agrawal
        </h1>

        <div className="text-xl md:text-3xl gradient-text font-semibold mb-6">
          Quality Assurance Engineer
          <br />
          Customer-Centric Professional
          <br />
          AI-Assisted Innovator
        </div>

        <div className="text-lg text-gray-300 mb-8">
          CGPA: 9.93 / 10
        </div>

        <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed">
          Passionate about improving product quality,
          enhancing customer experiences, and leveraging
          AI tools to simplify workflows and create
          innovative solutions.
        </p>

        <div className="flex justify-center gap-5 mt-10">
          <a
            href="https://github.com/AgrawalTanmayS"
            target="_blank"
            rel="noreferrer"
            className="text-3xl hover:text-violet-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/tanmay-agrawal-6b8699255"
            target="_blank"
            rel="noreferrer"
            className="text-3xl hover:text-violet-400"
          >
            <FaLinkedin />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;