import projects from "./data/projects.json"
import { motion } from "framer-motion"

function App() {
  return (
    <div className="bg-slate-900 text-gray-200 min-h-screen scroll-smooth relative overflow-hidden">

      {/* CYBER GLOW BACKGROUND */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-slate-900/80 border-b border-slate-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-cyan-400">
            Marwan Abdallah
          </h1>

          <div className="space-x-6 hidden md:flex">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="flex items-center justify-center min-h-screen text-center px-6 pt-20 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-cyan-400 tracking-tight">
            Marwan Abdallah
          </h1>

          <p className="mt-4 text-2xl md:text-3xl font-medium text-gray-300">
            Junior Penetration Tester | Network Security & Web Application Testing
          </p>

          <p className="mt-6 text-gray-400 text-lg leading-relaxed">
            I identify security weaknesses in web applications and internal networks,
            helping organizations reduce risk through structured penetration testing
            and vulnerability assessment.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#contact"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/40"
            >
              Hire Me
            </a>

            <a
              href="/Marwan_DEPI_CV1.pdf"
              download
              className="border border-cyan-500 text-cyan-400 px-8 py-3 rounded-lg hover:bg-cyan-500 hover:text-black transition duration-300"
            >
              Download CV
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section
        id="about"
        className="py-24 px-6 bg-slate-800"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-cyan-400">
            About Me
          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-relaxed">
            Cybersecurity student with CCNA and Security+ background, 
            currently specializing in penetration testing through DEPI. 
            Experienced in network reconnaissance, vulnerability scanning, 
            and web application security testing using industry-standard tools.
          </p>
        </div>
      </motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        className="py-24 px-6 bg-slate-900"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-cyan-400">
            Technical Skills
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Cybersecurity",
                items: [
                  "Penetration Testing",
                  "Vulnerability Assessment",
                  "Network Security",
                  "Reconnaissance Techniques",
                ],
              },
              {
                title: "Tools",
                items: [
                  "Kali Linux",
                  "Nmap",
                  "Metasploit",
                  "Virtual Machines",
                ],
              },
              {
                title: "Programming",
                items: ["Python (OOP)", "Automation Scripts"],
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-cyan-500 transition"
              >
                <h3 className="text-xl font-semibold text-cyan-400">
                  {category.title}
                </h3>

                <ul className="mt-6 space-y-3 text-gray-300">
                  {category.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        className="py-24 px-6 bg-slate-800"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-cyan-400">
            Projects
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="bg-slate-900 p-8 rounded-xl border border-slate-700 hover:border-cyan-500 transition"
              >
                <h3 className="text-2xl font-semibold text-cyan-400">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="text-sm bg-slate-700 px-3 py-1 rounded-full text-cyan-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline"
                  >
                    GitHub
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="py-24 px-6 bg-slate-900"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-cyan-400">
            Contact Me
          </h2>

          <p className="text-gray-400 mt-4">
            Interested in working together? Send me a message.
          </p>

          <form className="mt-12 space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500"
            />

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-black py-4 rounded-lg font-semibold transition duration-300 shadow-lg shadow-cyan-500/30"
            >
              Send Message
            </button>
          </form>
        </div>
      </motion.section>

    </div>
  )
}

export default App