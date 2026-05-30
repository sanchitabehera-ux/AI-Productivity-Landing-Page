import {
  Calendar,
  BookOpen,
  Brain,
  FileQuestion,
  BarChart3,
  Quote,
  Check,
  ChevronDown,
  ChevronRight
} from "lucide-react";

import { useState } from "react";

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

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Computer Science Student",
      content: "TaskNova has completely changed how I study. The AI-powered features help me stay organized and focused."
    },
    {
      name: "Michael Lee",
      role: "Engineering Student",
      content: "TaskNova has helped me manage my study schedule more effectively. The flashcard feature is particularly useful for quick revisions."
    },
    {
      name: "Emily Davis",
      role: "Business Student",
      content: "I love how TaskNova combines all the tools I need in one place. The notes assistant has been a game-changer for me."
    }
  ];

  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for getting started.",
      popular: false,
      features: [
      "Task Management",
      "Basic Notes",
      "Flashcards",
      "Progress Tracking"
      ],
    },
    {
      name: "⭐ Pro",
      price: "$9.99/mo",
      description: "For serious learners.",
      popular: true,
      features: [
      "All Free Plan Features",
      "AI Notes Assistant",
      "Unlimited Flashcards",
      "Advanced Analytics",
      "Priority Support",
      "Customizable Workspaces"
      ]
    },
    {
      name: "Premium",
      price: "$19.99/mo",
      description: "For study groups.",
      popular: false,
      features: [
        "All Pro Plan Features",
        "Team Collaboration",
        "Shared Workspaces",
        "Group Analytics",
        "Early Access to New Features",
        "Premium Support"
      ]
    }
  ];

  const faqs = [
    {
      question: "Is TaskNova free to use?",
      answer: "Yes, TaskNova offers a free plan with essential study tools."
    },
    {
      question: "Can I upgrade later?",
      answer: "Absolutely. You can switch to Pro or Premium at any time."
    },
    {
      question: "Is there a free trial available for the Pro plan ?",
      answer: "Yes, we offer a 7-day free trial for our Pro plan. You can upgrade or cancel anytime during the trial period."
    },
    {
      question: "Does TaskNova work on mobile devices?",
      answer: "Yes, TaskNova is fully responsive and works across devices."
    },
    {
      question: "How does the AI Notes Assistant work?",
      answer: "Our AI Notes Assistant helps you organize and summarize your notes for better retention."
    }
  ];

  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <div className="bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-white min-h-screen">
      {/* Navbar */}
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
        {/* Hero Section */}
        <section className="flex flex-col items-center gap-7 text-center max-w-3xl mx-auto py-32">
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

        {/* Features Section */}
        <section className="py-32 px-6 mx-auto">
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
                  <Icon className="w-10 h-10 text-violet-500 mb-6" />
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

        {/* Testimonials Section */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Testimonials Heading & Description */}
            <div>
              <h2 className="text-4xl font-semibold text-center mb-6">
                What students are saying about TaskNova
              </h2>
              <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                Join thousands of students who have transformed their study routine with TaskNova.
              </p>
            </div>
            {/* Testimonials Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div 
                key={testimonial.name} 
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <Quote className="w-10 h-10 text-violet-500 mb-6" />
                  <p className="text-slate-400 italic mb-3">
                    "{testimonial.content}"
                  </p>
                  <div className="flex gap-1 mb-3">
                    ★ ★ ★ ★ ★
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">
                      {testimonial.name}
                    </h4>
                    <p className="text-slate-400 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Pricing Section */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Pricing Heading & Description */}
            <div>
              <h2 className="text-4xl font-semibold text-center mb-6">
                Flexible pricing plans for every learner
              </h2>
              <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                Start free and upgrade when you're ready.
                Choose the plan that matches your study goals.
              </p>
            </div>
            {/* Pricing Cards */}
            <div className= "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plans.map((plan) => (
                <div 
                key={plan.name}
                className={`
                rounded-2xl p-8 mb-6 relative 
                ${
                  plan.popular 
                    ? "bg-violet-500/10 border-2 border-violet-500 scale-105 py-12 px-8 shadow-[0_0_30px_rgba(168,85,247,0.25)]"
                    : "bg-slate-900 border-slate-800"
                  }`}>
                  {/* Badge */}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-violet-500 text-white text-sm font-bold py-1 px-3 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  {/* Plan Name */}
                  <h3 className="text-2xl font-semibold mb-3">
                    {plan.name}
                  </h3>
                  {/* Plan Price */}
                  <p className="text-3xl font-bold mb-4">
                    {plan.price}
                  </p>
                  {/* Plan Description */}
                  <p className="text-slate-400 mb-6">
                    {plan.description}
                  </p>
                  {/* Plan Features */}
                  <ul className= "space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-slate-300">
                        <Check className="w-5 h-5 text-violet-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {/* Select Plan Button */}
                  <button className={`
                    w-full py-3 rounded-xl font-semibold 
                    ${
                      plan.popular 
                        ? "bg-violet-500 hover:bg-violet-600 transition duration-300"
                        : "bg-slate-800 hover:bg-slate-700 transition duration-300"
                    }`}>
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordions */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            {/* FAQ Heading & Description */}
            <div>
              <h2 className="text-4xl font-semibold text-center mb-6">
                Frequently Asked Questions
              </h2>
              <p className="max-w-2xl text-center text-slate-400 leading-relaxed mx-auto mb-10">
                Got questions? We’ve got answers. Find out more about TaskNova and how it can help you study smarter.
              </p>
            </div>
            {/* FAQ Accordions */}
            <div>
              {faqs.map((faq, index) => (
                <div 
                key={index}
                className="border border-slate-800 rounded-xl mb-4 transition-all duration-300 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]">
                  {/* Question Row */}
                  <div 
                  onClick={() =>
                    setOpenFAQ(
                      openFAQ === index ? null : index)
                  }
                  className="flex justify-between items-center p-6 cursor-pointer">
                    <h3 className="text-lg font-semibold">
                      {faq.question}
                    </h3>
                    <span>
                      {openFAQ === index ? (
                        <ChevronDown className={`transition-all duration-300 ${
                          openFAQ === index ? "rotate-180 text-violet-500" : ""
                      }`} />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-violet-500" />
                      )}
                    </span>
                  </div>
                  {/* Answer */}
                  {openFAQ === index && (
                    <div className="px-5 pb-5 text-gray-400">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        Footer
      </footer>
    </div>
  );
}

export default App