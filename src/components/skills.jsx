


export default function Skills() {
    const skills = [
        {
            name:"HTML",
            description:"building pages structure",
            level:"Markup language",
            icon:"🌐"
        },
        {
            name:"CSS",
            description:"creating pages style and responsiveness",
            level:"Styling language",
            icon:"🎨",
        },
        {
            name:"JavaScript",
            description:"Adding functionality to pages",
            level:"Programming language",
            icon:"⚡",
        },
        {
            name:"React",
            description:"building interactive user interfaces",
            level:"JavaScript library",
            icon:"⚛️",
        }
    ]
    return(
        <section  id="skills" className="bg-[#0c0b12]  py-24 px-6 md:px-12">            
        <div className="max-w-7xl mx-auto">
                    <div className="mb-14">
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            What I work with
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="text-purple-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl leading-7">
            These are the technologies I use to bring
            my web development ideas to life.
          </p>
        </div>


        <div className="grid grid-cols-1 sm:gid-cols-2 lg:grid-cols-4 gap-6">

            {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-[#171521] border border-white/10 p-7 rounded-2xl hover:border-purple-500 hover:-translate-y-2 transition duration-300"
            >

            <div className="text-4xl mb-6">
                {skill.icon}
              </div>

            <h3 className="text-xl font-bold text-white mb-2">
                {skill.name}
              </h3>

              <p className="text-purple-400 text-xs mb-4">
                {skill.level}
              </p>

               </div>
            )
            )}
        </div>

        </div>
        </section>
    )
}    