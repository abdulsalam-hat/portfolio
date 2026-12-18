

export default function Experiences() {
    return(
        <section
      id="experience"
      className="bg-[#0c0b12] py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <div className="mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            My journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="text-purple-400">Experience</span>
          </h2>
        </div>

        <div className="max-w-3xl border-l-2 border-purple-500 pl-8 relative">

          <div className="absolute `-left-[9px] ` top-2 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-purple-500/20" />

          <p className="text-purple-400 text-sm font-medium mb-3">
            Online Teaching
          </p>

          <h3 className="text-2xl font-bold text-white mb-3">
            HTML & CSS Tutor
          </h3>

          <p className="text-gray-400 leading-8 mb-5">
            I have experienced teaching HTML and CSS
            to secondary school students through online
            classes. This experience has helped me
            improve my communication, patience and
            ability to explain technical concepts.
          </p>

          <div className="flex flex-wrap gap-2">
            <span className="bg-purple-500/10 text-purple-300 px-4 py-2 rounded-lg text-sm">
              HTML
            </span>

            <span className="bg-purple-500/10 text-purple-300 px-4 py-2 rounded-lg text-sm">
              CSS
            </span>

            <span className="bg-purple-500/10 text-purple-300 px-4 py-2 rounded-lg text-sm">
              Teaching
            </span>
          </div>

        </div>
      </div>
    </section>

    )
}