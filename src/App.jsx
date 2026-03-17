import React, { useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Wrench,
  Droplets,
  Thermometer,
  Phone,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  ShieldCheck,
  Clock,
  MapPin,
} from "lucide-react";

/* --- UPDATED CUSTOM PIPE GRID BACKGROUND --- */
const PipeGridBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-slate-950">
    {/* The Repeating Pipe Grid Pattern */}
    <svg
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 opacity-20"
    >
      <defs>
        <pattern
          id="pipe-pattern"
          width="100"
          height="100"
          patternUnits="userSpaceOnUse"
        >
          {/* Pipe Lines (Cross shape) */}
          <path
            d="M 50 0 L 50 100 M 0 50 L 100 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-cyan-900"
            strokeLinecap="square"
          />
          {/* Connector Joint (Center circle) */}
          <circle
            cx="50"
            cy="50"
            r="8"
            className="fill-slate-950 stroke-cyan-800"
            strokeWidth="3"
          />
          {/* Inner Bolt */}
          <circle cx="50" cy="50" r="3" className="fill-cyan-700" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pipe-pattern)" />
    </svg>

    {/* Large Overlay Animated 'Flow' Pipes (Kept for depth) */}
    <svg
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0"
    >
      <motion.path
        d="M0 100 H 200 V 400 H 800 V 200"
        stroke="cyan"
        strokeWidth="2"
        fill="none"
        className="opacity-30"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.3 }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
      <motion.path
        d="M800 600 H 500 V 300"
        stroke="orange"
        strokeWidth="2"
        fill="none"
        className="opacity-30"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.3 }}
        transition={{
          duration: 7,
          delay: 1,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
    </svg>

    {/* Vignette overlay to darken edges */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]"></div>
  </div>
);

const PlumbingLanding = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // SEO Schema for Local Business
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "PlumbingService",
    name: "HydroCore Plumbing",
    image: "https://example.com/logo.jpg",
    telephone: "1-800-555-PIPE",
    address: {
      "@type": "PostalAddress",
      streetAddress: "101 Industrial Way",
      addressLocality: "Metro City",
      addressRegion: "NY",
      postalCode: "10001",
      addressCountry: "US",
    },
    priceRange: "$$",
  };

  const services = [
    {
      icon: <Droplets className="w-8 h-8 text-cyan-400" />,
      title: "Leak Detection",
      desc: "Acoustic sensor technology to find hidden leaks behind walls without destruction.",
    },
    {
      icon: <Thermometer className="w-8 h-8 text-orange-500" />,
      title: "Thermal Heating",
      desc: "Tankless water heater installation and high-efficiency boiler maintenance.",
    },
    {
      icon: <Wrench className="w-8 h-8 text-cyan-400" />,
      title: "Emergency Repair",
      desc: "24/7 rapid response team for burst pipes, backups, and critical failures.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
      title: "Pipe Relining",
      desc: "Trenchless epoxy pipe restoration. Stronger than PVC, zero digging required.",
    },
  ];

  return (
    <HelmetProvider>
      <div className="font-sans bg-slate-950 text-slate-200 selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden relative">
        {/* --- SEO & METADATA --- */}
        <Helmet>
          <title>HydroCore | Advanced Plumbing & Leak Detection</title>
          <meta
            name="description"
            content="24/7 Emergency plumbing services using advanced leak detection and trenchless technology. Licensed, insured, and ready for deployment."
          />
          <meta name="theme-color" content="#020617" />
          <script type="application/ld+json">
            {JSON.stringify(schemaMarkup)}
          </script>
        </Helmet>

        {/* --- NAVIGATION --- */}
        <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                <Wrench className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-wider text-white">
                HYDRO<span className="text-cyan-400">CORE</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
              <a
                href="#services"
                className="hover:text-cyan-400 transition-colors"
              >
                Services
              </a>
              <a
                href="#technology"
                className="hover:text-cyan-400 transition-colors"
              >
                Technology
              </a>
              <a
                href="#contact"
                className="hover:text-cyan-400 transition-colors"
              >
                Contact
              </a>
              <div className="h-6 w-px bg-slate-800 mx-2"></div>
              <div className="flex items-center gap-2 text-white">
                <Phone className="w-4 h-4 text-orange-500 animate-pulse" />
                <span className="font-mono text-orange-400 font-bold">
                  123-456-789
                </span>
              </div>
              <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-5 py-2 rounded-sm font-bold transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                CALL NOW
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-slate-950 pt-24 px-6 md:hidden">
            <div className="flex flex-col space-y-6 text-xl font-bold text-slate-300">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#technology" onClick={() => setIsMobileMenuOpen(false)}>
                Technology
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-orange-500"
              >
                Emergency Call
              </a>
            </div>
          </div>
        )}

        {/* --- HERO SECTION --- */}
        <header className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          {/* Insert the new background component here */}
          <PipeGridBackground />

          {/* Radial Gradient Glows for atmosphere */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-mono mb-6 uppercase tracking-widest">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-ping" />
                24/7 Emergency Response
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                PRECISION FLOW <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  SYSTEMS INTEGRATED
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                We don't just fix pipes, we engineer solutions. Using advanced
                diagnostic imaging and trenchless technology to protect your
                infrastructure.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wide transition-all hover:shadow-[0_0_30px_rgba(234,88,12,0.4)] flex items-center justify-center gap-2 group">
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  CALL US NOW
                </button>
                <button className="w-full sm:w-auto border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 px-8 py-4 rounded-sm font-bold uppercase tracking-wide transition-all bg-slate-900/50 backdrop-blur-sm">
                  View Service Map
                </button>
              </div>
            </motion.div>
          </div>

          {/* Scrolling Stats Bar */}
          <div className="absolute bottom-0 w-full border-t border-white/5 bg-slate-950/80 backdrop-blur-sm py-6 z-20">
            <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-8 text-sm font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <Clock className="text-cyan-500 w-4 h-4" />{" "}
                <span>RESPONSE TIME: &lt; 45 MIN</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-cyan-500 w-4 h-4" />{" "}
                <span>LICENSED & INSURED: #HYDRO-1234</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-cyan-500 w-4 h-4" />{" "}
                <span>SERVING YOURCITY</span>
              </div>
            </div>
          </div>
        </header>

        {/* --- SERVICES GRID --- */}
        <section
          id="services"
          className="py-24 bg-slate-900/50 relative border-t border-slate-800"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Core Capabilities
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative p-8 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 transition-colors rounded-sm overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative z-10">
                    <div className="mb-6 p-3 bg-slate-900 w-fit rounded-lg border border-slate-800 group-hover:border-cyan-500/30 transition-colors">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- PROCESS / DIAGNOSTIC SECTION --- */}
        <section
          id="technology"
          className="py-24 bg-slate-950 overflow-hidden border-t border-slate-800 relative"
        >
          {/* Add background here too for continuity, but darker */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <PipeGridBackground />
          </div>
          <div className="absolute inset-0 bg-slate-950/80"></div>{" "}
          {/* Darken overlay */}
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-400 font-mono text-sm tracking-wider uppercase mb-2 block">
                Diagnostic Tech
              </span>
              <h2 className="text-4xl font-bold text-white mb-6">
                See What Others Miss
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Old school plumbing relies on guesswork and demolition. We use
                HD sewer cameras, acoustic listening devices, and thermal
                imaging to pinpoint issues with surgical precision.
              </p>

              <ul className="space-y-4">
                {[
                  "Non-Invasive Leak Detection",
                  "Hydro-Jetting Pipe Cleansing",
                  "Digital Pressure Testing",
                  "Real-time Video Reporting",
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>

              <button className="mt-10 flex items-center gap-2 text-white font-bold border-b border-cyan-500 pb-1 hover:text-cyan-400 transition-colors">
                Explore Our Technology <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Visual element representing "Scanner" */}
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/20 blur-[60px] rounded-full" />
              <div className="relative bg-slate-900 border border-slate-700 p-2 rounded-xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="aspect-video bg-slate-950 rounded-lg overflow-hidden relative">
                  {/* Simulated Scanner Line */}
                  <motion.div
                    className="absolute top-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_cyan] z-20"
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-mono text-slate-800 font-bold opacity-30">
                        SCANNING
                      </div>
                      <div className="text-cyan-500 font-mono text-sm mt-2">
                        SYSTEM INTEGRITY CHECK
                      </div>
                    </div>
                  </div>

                  {/* Grid overlay */}
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CALL TO ACTION --- */}
        <section
          id="contact"
          className="py-24 relative border-t border-slate-800"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/20 to-slate-950 z-0" />
          {/* Add background here too for continuity */}
          <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
            <PipeGridBackground />
          </div>
          <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              EMERGENCY?
            </h2>
            <p className="text-xl text-slate-300 mb-10">
              Water damage waits for no one. Our rapid response units are
              stationed throughout the city.
            </p>
            <div className="bg-slate-900/80 backdrop-blur p-8 rounded-2xl border border-slate-800 inline-block w-full max-w-lg shadow-2xl shadow-orange-900/20">
              <div className="text-sm text-slate-500 font-mono mb-2 uppercase">
                Emergency Dispatch Line
              </div>
              <a
                href="tel:8005557473"
                className="block text-4xl md:text-5xl font-bold text-orange-500 hover:text-orange-400 transition-colors font-mono tracking-tighter"
              >
                (123) 456-789
              </a>
              <div className="mt-4 flex justify-center items-center gap-2 text-green-500 text-sm font-bold">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Disptachers Online Now
              </div>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="bg-black py-12 border-t border-slate-900 text-sm text-slate-500 relative z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Wrench className="text-slate-700 w-5 h-5" />
              <span className="font-bold text-slate-300 tracking-wider">
                HYDROCORE
              </span>
            </div>

            <div className="flex gap-6">
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Contact
              </a>
            </div>

            <div className="text-right">
              <p>© {new Date().getFullYear()} HydroCore Systems LLC.</p>
              <p>Licensed Master Plumber #1234</p>
            </div>
          </div>
        </footer>
      </div>
    </HelmetProvider>
  );
};

export default PlumbingLanding;
