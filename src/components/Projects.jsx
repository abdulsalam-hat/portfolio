

import blog from "../assets/blog.png";
function Projects() {
  const projects = [
  {
    title: "My Blog Website",
    description:
      "A responsive blog website designed to display articles and provide an engaging reading experience.",
    image: blog,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveLink: "https://my-final-project-sooty.vercel.app",
    githubLink: "https://github.com/abdulsalam-hat",
  },
];
  return (
    <section
      id="projects"
      className="bg-[#111019] py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <div className="mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            My recent work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Featured <span className="text-purple-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl leading-7">
            Here are some projects I've built while
            developing my frontend skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-[#1b1925] border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500 transition duration-300"
            >

              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-7">

                <h3 className="text-2xl font-bold text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-purple-500/10 text-purple-300 px-3 py-2 rounded-lg text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg transition"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-5 py-3 rounded-lg transition"
                  >
                    GitHub ↗
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
