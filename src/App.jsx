import {
  Calendar,
  BookOpen,
  Brain,
  FileQuestion,
  BarChart3,
  Quote,
  Check,
  ChevronDown,
  ChevronRight,
  CircleUserRound,
  Menu,
  X
} from "lucide-react";

import { useState } from "react";
import {Routes, Route, Link} from "react-router-dom";
import Dashboard from "./pages/Dashboard";

function HomePage() {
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-linear-to-br from-violet-950 via-slate-950 to-purple-950 text-white min-h-screen">
      {/* Navbar Section */}
      <header className="sticky top-0 z-50">
        <nav className="flex items-center justify-between px-6 py-4 bg-slate-900/30 backdrop-blur-md text-white border-b border-slate-800">

          
          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-10 max-w-7xl mx-auto">
            <ul className="flex gap-10">
              <li><a href="#features" className="hover:text-purple-400 transition duration-300">Features</a>
              </li>
              <li><a href="#solutions" className="hover:text-purple-400 transition duration-300">Solutions</a>
              </li>
              <li><a href="#resources" className="hover:text-purple-400 transition duration-300">Resources</a>
              </li>
            </ul>

            {/* Logo */}
            <div className="font-bold text-2xl">
              <span className="text-purple-500 text-3xl">✦ </span>TaskNova
            </div>

            <ul className="flex gap-10">
              <li><a href="#pricing" className="hover:text-purple-400 transition duration-300">Pricing</a></li>
              <li><a href="#faq" className="hover:text-purple-400 transition duration-300">FAQ</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Mobile Logo */}
          <div className="md:hidden font-bold text-2xl">
            <span className="text-purple-500 text-3xl">✦ </span>TaskNova
          </div>

          {/* Sign in Button */}
          <button className="border border-slate-700 text-white py-2 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition-duration-300 cursor-pointer">
            <CircleUserRound className="w-5 h-5 text-violet-500 inline-block mr-2" />
            Sign in
          </button>
        </nav>

        {
          isMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col gap-4 bg-slate-900 border-b border-slate-800">
              <ul className="flex flex-col items-center gap-6 py-6">
                <li><a href="#features">Features</a></li>
                <li><a href="#solutions">Solutions</a></li>
                <li><a href="#resources">Resources</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          )
        }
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
            <Link to="/dashboard">
              <button className="bg-violet-600 text-white py-3 px-5 rounded-xl hover:bg-violet-700 transition duration-300 cursor-pointer">
                Get Started Free ⇨
              </button>
            </Link>
            <button className="border border-slate-700 text-white py-3 px-5 rounded-xl hover:border-violet-500 hover:bg-violet-500/10 transition duration-300 cursor-pointer">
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
                  className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-2xl p-6 gap-4 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300">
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
                className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-2xl p-6 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300">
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
                rounded-2xl p-8 mb-6 relative hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300
                ${
                  plan.popular 
                    ? "bg-violet-500/10 border-2 border-violet-500 scale-105 py-12 px-8"
                    : "bg-slate-900/30 backdrop-blur-md border border-slate-800"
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
                    w-full py-3 rounded-xl font-semibold cursor-pointer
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

        {/* FAQ Section */}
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
                className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl mb-4 transition-all duration-500 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]">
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
                        <ChevronDown className={`w-6 h-6 text-violet-500 transition-transform duration-300 ${
                          openFAQ === index ? "rotate-180" : ""
                      }`} />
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

      {/* Footer Section */}
      <footer className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto py-16 px-6">
          {/* Brand */}
          <div className="text-center">
              <div className="font-semibold text-2xl flex items-center gap-2 justify-center">
                <span className="text-purple-500 text-3xl">✦ </span>TaskNova
              </div>
              <p className="text-gray-400 mt-4 mb-6">
                Your AI-powered study companion for productivity and success.
              </p>
          </div>
          {/* Footer Grid */}
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {/* Products */}
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-purple-400 transition duration-300">Features</a></li>
                <li><a href="#pricing" className="hover:text-purple-400 transition duration-300">Pricing</a></li>
                <li><a href="#testimonials" className="hover:text-purple-400 transition duration-300">Testimonials</a></li>
              </ul>
            </div>
            {/* Resources */}
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#faq" className="hover:text-purple-400 transition duration-300">FAQ</a></li>
                <li><a href="#support" className="hover:text-purple-400 transition duration-300">Support</a></li>
                <li><a href="#blog" className="hover:text-purple-400 transition duration-300">Blog</a></li>
              </ul>
            </div>
            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-purple-400 transition duration-300">About</a></li>
                <li><a href="#contact" className="hover:text-purple-400 transition duration-300">Contact</a></li>
              </ul>
            </div>
          </div>
          {/* Copyright Area */}
          <div className=" border-t border-slate-800 text-center text-gray-500 mt-10 pt-6">
            &copy; {new Date().getFullYear()} TaskNova. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App