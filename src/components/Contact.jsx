import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-6 py-28"
    >
      <h2 className="text-4xl font-bold mb-12 gradient-text">
        Contact
      </h2>

      <div
        className="
        bg-white/5
        border border-white/10
        backdrop-blur-md
        rounded-3xl
        p-8
        "
      >
        <div className="space-y-6 text-lg">
          <div className="flex items-center gap-4">
            <FaEnvelope />
            <span>
              agrawaltanmay450@gmail.com
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaPhone />
            <span>
              +91 7043027389
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaMapMarkerAlt />
            <span>
              Palanpur, Gujarat, India
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaGithub />
            <a
              href="https://github.com/AgrawalTanmayS"
              target="_blank"
              rel="noreferrer"
              className="text-violet-400"
            >
              GitHub Profile
            </a>
          </div>

          <div className="flex items-center gap-4">
            <FaLinkedin />
            <a
              href="https://www.linkedin.com/in/tanmay-agrawal-6b8699255"
              target="_blank"
              rel="noreferrer"
              className="text-violet-400"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;