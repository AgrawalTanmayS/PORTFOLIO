import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import projects from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-28"
    >
      <h2 className="text-4xl font-bold mb-12 gradient-text">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
            className="
            bg-white/5
            backdrop-blur-md
            border border-white/10
            rounded-3xl
            p-6
            hover:border-violet-500
            hover:-translate-y-2
            transition-all
            duration-300
            "
          >
            <h3 className="text-xl font-bold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400 mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="
                  text-sm
                  px-3 py-1
                  rounded-full
                  bg-violet-600/20
                  border border-violet-500/30
                  "
                >
                  {item}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
              inline-flex
              items-center
              gap-2
              text-violet-400
              hover:text-violet-300
              "
            >
              <FaGithub />
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;