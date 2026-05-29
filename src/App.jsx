function App() {
  return (
    <div className="bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-white min-h-screen">
      <header>
        <nav className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white border-b border-slate-800">
          <div></div>
          <div className="flex items-center gap-10 max-w-7xl mx-auto">
            <ul className="flex gap-10">
              <li><a href="#features" className="hover:text-purple-400 transition duration-300">Features</a></li>
              <li><a href="#solutions" className="hover:text-purple-400 transition duration-300">Solutions</a></li>
              <li><a href="#resources" className="hover:text-purple-400 transition duration-300">Resources</a></li>
            </ul>

            <div className="font-bold text-2xl">
              <span className="text-purple-500 text-3xl">✦ </span>TaskNova
            </div>

            <ul className="flex gap-10">
              <li><a href="#pricing" className="hover:text-purple-400 transition duration-300">Pricing</a></li>
              <li><a href="#faq" className="hover:text-purple-400 transition duration-300">FAQ</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition duration-300">Contact</a></li>
            </ul>
          </div>

          <button className="border border-slate-700 text-white py-2 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition-duration-300">
            Log in
          </button>
        </nav>
      </header>

      <main>
        <section className="flex flex-col items-center gap-7 text-center max-w-3xl mx-auto py-34">
          <h1 className="text-6xl font-bold">
            Your AI Study Partner
            <br /> for 
            <span className="bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]"> Maximum Productivity</span>
          </h1> 

          <p className="max-w-2xl text-xl text-slate-400 leading-relaxed">
            Plan tasks, take notes, revise with flashcards,
            track progress, take quizzes and do much more — all in one place.
          </p>

          <div className="flex gap-5">
            <button className="bg-violet-600 text-white py-3 px-5 rounded-xl hover:bg-violet-700 transition duration-300">
              Get Started Free ⇨
            </button>
            <button className="border border-slate-700 text-white py-3 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition duration-300">
              Explore Features
            </button>
          </div>
        </section>

        <section>
          Features Section
        </section>
        <section>
          Testimonials Section
        </section>
        <section>
          Pricing Section
        </section>
        <section>
          FAQ Section
        </section>
      </main>
      <footer>
        Footer
      </footer>
    </div>
  );
}

export default App