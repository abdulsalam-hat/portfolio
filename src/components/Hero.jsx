import Abdulsalam from "../assets/Abdulsalamcv.png";

import Profile from "../assets/Profile.webp";
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#0c0b12] flex items-center px-6 md:px-12 pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 items-center gap-14">

       
        <div>
          <p className="text-purple-400 font-semibold tracking-[4px] text-sm mb-6">
            FRONTEND DEVELOPER
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Hello, I'm Abdulsalam.
            <span className="block text-purple-400 mt-2">
              I build for the web.
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg leading-8 max-w-xl mb-10">
            I'm a frontend developer passionate about
            creating beautiful, responsive and
            user-friendly websites using modern
            web technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-700 text-white px-7 py-3 rounded-lg transition duration-300"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-7 py-3 rounded-lg transition duration-300"
            >
              Contact Me
            </a>
            <a
               href={Abdulsalam}
               download
               className="inline-block border border-purple-500 text-purple-400 px-7 py-3 rounded-lg hover:bg-purple-500 hover:text-white transition-all duration-300"
           >
               Download CV
              </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">

            <div className="absolute inset-0 bg-purple-600 rounded-full blur-3xl opacity-20"></div>

            <img
              src={Profile}
              alt="Abdulsalam - Frontend Developer"
              className="relative w-full h-full object-cover rounded-full border-4 border-purple-500 shadow-2xl shadow-purple-500/20"
            />

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
