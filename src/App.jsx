function App() {
  return (
    <>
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
              <span className="text-purple-500">✦</span>TaskNova
            </div>

            <ul className="flex gap-10">
              <li><a href="#pricing" className="hover:text-purple-400 transition duration-300">Pricing</a></li>
              <li><a href="#faq" className="hover:text-purple-400 transition duration-300">FAQ</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition duration-300">Contact</a></li>
            </ul>
          </div>

          <button className="border border-slate-700 text-white py-2 px-5 rounded-xl hover:border-purple-500 hover:bg-purple-500/10 transition-duration-300">
            Log in
          </button>
        </nav>
      </header>

      <main>
        <section>
          Hero Section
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
    </>
  );
}

export default App