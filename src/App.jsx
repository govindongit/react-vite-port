import { useState } from "react";

export default function PortfolioWebsite() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const whatsappLink =
    "https://wa.me/918108537883?text=Hello%20Govind,%20I%20want%20to%20build%20a%20website.";

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Shopify",
    "WordPress",
    "AI Integrations",
    "REST APIs",
    "MongoDB",
    "MySQL",
  ];

  const services = [
    {
      title: "AI-Powered Web Development",
      desc: "Modern websites integrated with AI tools, automation, chatbots, and scalable frontend architecture.",
    },
    {
      title: "E-Commerce Development",
      desc: "Custom Shopify and WooCommerce experiences focused on conversions, speed, and scalability.",
    },
    {
      title: "Performance Optimization",
      desc: "Core Web Vitals optimization, SEO enhancements, caching, and fast-loading UI systems.",
    },
    {
      title: "Full Stack Applications",
      desc: "Complete frontend + backend solutions using React, Next.js, Node.js, and databases.",
    },
  ];

  const projects = [
    {
      title: "Fashion ECom Store",
      tech: "Shopify • Liquid • JavaScript",
      desc: "High-converting fashion e-commerce experience with custom sections, optimized UX, and dynamic product flows.",
    },
    {
      title: "Agency Website",
      tech: "React • Tailwind • Framer Motion",
      desc: "Modern agency website focused on futuristic UI, motion effects, and AI-driven service presentation.",
    },
    {
      title: "Business Landing Page",
      tech: "React • Node.js • MongoDB",
      desc: "Business landing page with integrated contact form, performance optimizations, and scalable architecture for future growth.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden scroll-smooth">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-5 flex items-center justify-between">
          <div className="text-2xl font-black tracking-wide">
            GN<span className="text-cyan-400">.</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-wider text-zinc-300">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-cyan-300 transition-all"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-cyan-300 transition-all"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className="hover:text-cyan-300 transition-all"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection("whyme")}
              className="hover:text-cyan-300 transition-all"
            >
              Why Me
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:text-cyan-300 transition-all"
            >
              Contact
            </button>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden flex flex-col gap-1"
          >
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileMenu && (
          <div className="md:hidden px-6 pb-6 pt-2 bg-black/95 border-t border-white/10">
            <div className="flex flex-col gap-4 text-sm uppercase tracking-wider text-zinc-300">
              <button
                onClick={() => {
                  scrollToSection("home");
                  setMobileMenu(false);
                }}
                className="text-left hover:text-cyan-300 transition-all"
              >
                Home
              </button>

              <button
                onClick={() => {
                  scrollToSection("services");
                  setMobileMenu(false);
                }}
                className="text-left hover:text-cyan-300 transition-all"
              >
                Services
              </button>

              <button
                onClick={() => {
                  scrollToSection("work");
                  setMobileMenu(false);
                }}
                className="text-left hover:text-cyan-300 transition-all"
              >
                Work
              </button>

              <button
                onClick={() => {
                  scrollToSection("whyme");
                  setMobileMenu(false);
                }}
                className="text-left hover:text-cyan-300 transition-all"
              >
                Why Me
              </button>

              <button
                onClick={() => {
                  scrollToSection("contact");
                  setMobileMenu(false);
                }}
                className="text-left hover:text-cyan-300 transition-all"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </header>
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative px-6 md:px-16 py-30 border-b border-white/10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,200,0.15),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(0,120,255,0.15),transparent_30%)]"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Building Future-Ready Digital Experiences
            </div>

            <h1 className="text-4xl md:text-7xl font-black leading-tight tracking-tight">
              Web Developer
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                For The AI Era
              </span>
            </h1>

            <p className="mt-8 text-lg text-zinc-300 leading-relaxed max-w-2xl">
              I create high-performance websites, scalable applications,
              AI-integrated platforms, and conversion-focused digital
              experiences using the latest modern technologies.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button
                onClick={() => scrollToSection("work")}
                className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition-all duration-300"
              >
                View Projects
              </button>

              <a
                href={whatsappLink}
                target="_blank"
                className="px-8 py-4 rounded-2xl border border-white/20 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 inline-flex items-center justify-center"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-cyan-500/20 rounded-full"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold">Tech Stack</h3>
                  <p className="text-zinc-400 mt-1">
                    Modern tools for scalable products
                  </p>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl font-bold">
                  AI
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="px-4 py-4 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 md:px-16 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
              Services
            </p>

            <h2 className="text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
              Development solutions designed for modern businesses.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-400/40 hover:bg-white/[0.07] transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 mb-6"></div>

                <h3 className="text-2xl font-semibold mb-4 group-hover:text-cyan-300 transition-all">
                  {service.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed text-lg">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="work"
        className="px-6 md:px-16 py-24 border-t border-white/10 border-b border-white/10 bg-white/[0.02]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
                Featured Work
              </p>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-2xl">
                Projects built with performance, scalability & UX in mind.
              </h2>
            </div>

            <p className="text-zinc-400 max-w-lg">
              Combining development, design systems, AI integrations, and
              performance optimization to build future-ready digital products.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative rounded-3xl border border-white/10 overflow-hidden bg-black/30 hover:border-cyan-400/40 transition-all duration-500"
              >
                <div className="h-56 bg-gradient-to-br from-cyan-500/30 via-blue-500/10 to-purple-500/30"></div>

                <div className="p-8">
                  <p className="text-cyan-300 text-sm mb-3">{project.tech}</p>

                  <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-300 transition-all">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ME */}
      <section id="whyme" className="px-6 md:px-16 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
              Why Work With Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
              More than websites, building digital growth systems.
            </h2>

            <div className="space-y-6 text-zinc-300 text-lg leading-relaxed">
              <p>
                I focus on modern development practices that combine
                performance, automation, AI integrations, scalability, and user
                experience.
              </p>

              <p>
                From startup landing pages to enterprise platforms, I create
                solutions that are fast, visually modern, SEO-friendly, and
                optimized for conversions.
              </p>

              <p>
                Staying updated with AI-driven workflows and emerging
                technologies helps businesses stay relevant in a rapidly
                evolving digital landscape.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              "AI Workflow Integration",
              "Modern UI/UX",
              "SEO & Speed Optimization",
              "Scalable Architecture",
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-all duration-300"
              >
                <div className="text-5xl font-black text-cyan-400 mb-4">
                  0{index + 1}
                </div>

                <h4 className="text-xl font-semibold leading-snug">{item}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 md:px-16 py-24">
        <div className="max-w-6xl mx-auto rounded-[40px] overflow-hidden border border-white/10 bg-gradient-to-br from-cyan-500/10 via-black to-blue-500/10 p-10 md:p-16 text-center">
          <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm mb-6">
            Let’s Build Something Great
          </p>

          <h2 className="text-4xl md:text-6xl font-black leading-tight max-w-4xl mx-auto">
            Ready to create a next-generation digital experience?
          </h2>

          <p className="mt-8 text-zinc-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Whether it’s a startup, brand, e-commerce store, or enterprise
            platform — I can help transform your vision into a scalable and
            high-performing web experience.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            className="mt-10 inline-flex items-center justify-center px-10 py-5 rounded-2xl bg-white text-black font-semibold text-lg hover:scale-105 transition-all duration-300"
          >
            Let's Connect!
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-16 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-400 text-sm">
          <p>© 2026 Govind. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-cyan-300 transition-all"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-cyan-300 transition-all"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className="hover:text-cyan-300 transition-all"
            >
              Work
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              className="hover:text-cyan-300 transition-all"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
