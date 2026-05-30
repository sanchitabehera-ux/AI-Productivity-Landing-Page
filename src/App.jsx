import { 
  Calendar,
  BookOpen,
  Brain,
  FileQuestion,
  BarChart3
} from "lucide-react";

function App() {
  const features = [
    {
      icon: Calendar,
      title: "Smart Task Planner",
      description: "Plan your day, set priorities and never miss a deadline."
    },
    {
      icon: BookOpen,
      title: "AI Notes Assistant",
      description: "Take notes, organize information and never lose important insights."
    },
    {
      icon: Brain,
      title: "Flashcards",
      description: "Revise faster with AI-generated flashcards."
    },
    {
      icon: FileQuestion,
      title: "Quizzes",
      description: "Test your knowledge with interactive quizzes tailored to your study material."
    },
    {
      icon: BarChart3,
      title: "Progress Tracker",
      description: "Track your learning progress and stay consistent."
    }
  ];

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
          <div>
            {/* Features Heading */}
            <h2 className="text-4xl font-semibold text-center mb-6">
              Everything you need to stay ahead
            </h2>
            {/* Feature Description */}
            <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
              Powerful features designed to help you study smarter, not harder.</p>
          </div>
          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto max-w-6xl">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div 
                key={feature.title} 
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 gap-4">
                  <Icon className="w-10 h-10 text-violet-500 mb-4"/>
                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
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