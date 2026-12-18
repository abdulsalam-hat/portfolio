

export default function(){
    return(
        <footer className="bg-[#0c0b12] border-t border-white/10 py-8 px-6">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-bold text-purple-400">AA <span className="text-white">.</span></h2>
                <p className="text-gray-500 text-sm text-center">©️{new Date().getFullYear()}Abdulsalam.All rights reserved.</p>
                <a href="#home" className="text-purple-400 hover:text-purple-300 text-sm">Back to top⬆️</a>
            </div>

        </footer>
    )
}