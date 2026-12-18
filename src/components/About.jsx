
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#111019] py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <Reveal>
          <div className="mb-12">
            <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
              Get to know me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white">
              About <span className="text-purple-400">Me</span>
            </h2>
          </div>
        </Reveal>

        <div className="max-w-3xl">

          <Reveal delay={0.1}>
            <p className="text-gray-300 text-lg leading-8 mb-6">
              I'm Abdulsalam Abdulganiu Ayinde, a junior
              frontend developer passionate about technology
              and creating meaningful digital experiences.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-gray-400 leading-8 mb-6">
              My journey into web development started with
              learning HTML and CSS. I later expanded my
              knowledge to JavaScript and React, where I
              developed an interest in building interactive
              and responsive web applications.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-gray-400 leading-8">
              Beyond coding, I enjoy sharing my knowledge
              by teaching others HTML and CSS. I'm constantly
              learning, improving my skills and working
              towards becoming a full-stack developer.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-12">

            <Reveal delay={0.1}>
              <div className="bg-[#1b1925] p-5 rounded-xl border border-white/5">
                <h3 className="text-3xl font-bold text-purple-400">4+</h3>
                <p className="text-gray-400 text-sm mt-2">
                  Technologies learned
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="bg-[#1b1925] p-5 rounded-xl border border-white/5">
                <h3 className="text-3xl font-bold text-purple-400">1+</h3>
                <p className="text-gray-400 text-sm mt-2">
                  Projects built
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="bg-[#1b1925] p-5 rounded-xl border border-white/5">
                <h3 className="text-3xl font-bold text-purple-400">100%</h3>
                <p className="text-gray-400 text-sm mt-2">
                  Passion for learning
                </p>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}
