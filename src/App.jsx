import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code,
  Terminal,
  Cpu,
  Layers,
  GitBranch,
  Globe,
  ExternalLink,
  ChevronDown,
  Filter,
  GraduationCap,
  BookOpen,
  Award,
  MapPin,
  Zap,
  User,
  Briefcase
} from 'lucide-react';

// --- Data & Config ---

const personalInfo = {
  name: "HARSHIT BHATNAGAR",
  role: "Full Stack Developer & Programmer",
  bio: "Passionate about building scalable web applications and solving complex algorithmic problems. Dedicated to writing clean, efficient code and exploring new technologies.",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "harshitbhatnagar2005@gmail.com"
  }
};

// --- Skills Data with Logos ---

const skills = [
  { name: "MERN Stack", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", category: "Web Dev", color: "text-red-400", bg: "bg-red-400/10" },
  { name: "Data Structures", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", category: "Core", color: "text-rose-400", bg: "bg-rose-400/10" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", category: "Languages", color: "text-red-500", bg: "bg-red-500/10" },
  { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", category: "Languages", color: "text-rose-300", bg: "bg-rose-300/10" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", category: "Tools", color: "text-red-400", bg: "bg-red-400/10" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", category: "Tools", color: "text-white", bg: "bg-white/10", invert: true },
  { name: "MATLAB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg", category: "Simulation", color: "text-red-400", bg: "bg-red-400/10" },
  { name: "ReactJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", category: "Frontend", color: "text-rose-400", bg: "bg-rose-400/10" },
  { name: "Node JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", category: "Backend", color: "text-red-500", bg: "bg-red-500/10" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", category: "Database", color: "text-rose-300", bg: "bg-rose-300/10" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", category: "Languages", color: "text-red-400", bg: "bg-red-400/10" },
];



// --- Interactive Background Component ---

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      mouse.radius = window.innerWidth < 768 ? 80 : 150;
      initParticles();
    };

    const handleMouseMove = (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        mouse.x = event.touches[0].clientX;
        mouse.y = event.touches[0].clientY;
      }
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    class Ember {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 50; // Start below screen
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 1.5 + 0.5; // Rise up
        this.speedX = (Math.random() - 0.5) * 0.5; // Slight drift
        this.opacity = Math.random() * 0.5 + 0.5;
        this.fadeRate = Math.random() * 0.005 + 0.002;

        // Ember palettes: varying shades of red/orange
        const rand = Math.random();
        if (rand > 0.9) this.color = [255, 200, 200]; // Whitish hot
        else if (rand > 0.6) this.color = [239, 68, 68]; // Red-500
        else this.color = [185, 28, 28]; // Red-700
      }

      update() {
        // Mouse interaction
        if (mouse.x != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouse.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = forceDirectionX * force * 3; // Push strength
            const directionY = forceDirectionY * force * 3;

            this.x -= directionX; // Move away
            this.y -= directionY;
          }
        }

        this.y -= this.speedY; // Move up
        this.x += this.speedX;
        this.opacity -= this.fadeRate;

        // Reset if transparent or off screen
        if (this.opacity <= 0 || this.y < -50) {
          this.reset();
        }

        this.draw();
      }

      draw() {
        ctx.beginPath();
        // Glow effect
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
        const [r, g, b] = this.color;

        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${this.opacity})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2, false);
        ctx.fill();

        // Solid center
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2, false);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const densityDivisor = window.innerWidth < 768 ? 150 : 100; // Adjust density
      const numberOfParticles = Math.floor(canvas.width / 5); // Based on width

      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Ember());
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchstart', handleTouchMove);
    window.addEventListener('touchend', handleMouseLeave);
    window.addEventListener('mouseout', handleMouseLeave);

    handleResize();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchend', handleMouseLeave);
      window.removeEventListener('mouseout', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 bg-black" />; // Global Black Background
};

// --- Custom Hooks & Helper Components ---

const useTypewriter = (text, speed = 100, delay = 0) => {
  const [displayText, setDisplayText] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText((prev) => text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, started]);

  return displayText;
};

const RevealOnScroll = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Components ---

const Navbar = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-red-900/20 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <div className="flex-shrink-0 group z-50">
            <span
              className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-900 bg-clip-text text-transparent cursor-pointer group-hover:from-rose-900 group-hover:to-red-600 transition-all duration-500"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              PortFolio
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium transition-all duration-300 hover:text-red-500 relative group ${activeSection === link.name.toLowerCase() ? 'text-red-500' : 'text-slate-300'}`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full ${activeSection === link.name.toLowerCase() ? 'w-full' : ''}`}></span>
                </a>
              ))}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-red-900/20 animate-slide-down shadow-2xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-3 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900 hover:pl-6 transition-all duration-200 border-l-2 border-transparent hover:border-red-600"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const typedRole = useTypewriter(personalInfo.role, 50, 1000);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden z-10 bg-transparent">
      {/* Overlay gradient to ensure text readability against particles */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 pointer-events-none"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">


        <RevealOnScroll delay={100}>
          {/* Responsive Font Size: text-4xl on mobile, text-8xl on desktop */}
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-800 to-red-600 animate-gradient-x">
              {personalInfo.name}
            </span>
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <div className="h-16 md:h-12 mb-8 flex items-center justify-center">
            <span className="text-lg md:text-3xl text-slate-300 font-light border-r-2 border-red-600 pr-2 animate-blink">
              {typedRole}
            </span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={300}>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mix-blend-screen px-4">
            {personalInfo.bio}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={400}>
          <div className="flex flex-col sm:flex-row justify-center gap-4 px-8 sm:px-0">
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center px-8 py-3 rounded-full bg-red-700 text-white font-medium overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-red-600/25 active:scale-95"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <Linkedin className="mr-2 relative z-10" size={20} />
              <span className="relative z-10">LinkedIn</span>
            </a>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-8 py-3 rounded-full bg-slate-900/80 backdrop-blur-sm text-white font-medium border border-slate-700 hover:bg-slate-800 transition-all hover:scale-105 hover:border-red-600 active:scale-95"
            >
              <Github className="mr-2" size={20} />
              GitHub
            </a>
          </div>
        </RevealOnScroll>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500 hover:text-red-500 transition-colors cursor-pointer hidden sm:block">
          <ChevronDown size={32} onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })} />
        </div>
      </div>
    </section>
  );
};

const education = [
  {
    degree: "B.Tech (CSE)",
    institution: "Noida International University",
    year: "2024 - 2028",
    address: "Gautam Budh Nagar, Greater Noida, Uttar Pradesh",
    description: "Currently pursuing Bachelor of Technology in Computer Science and Engineering. Focusing on advanced algorithms, web technologies, and system design.",
    icon: GraduationCap,
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "DAV Public School",
    year: "2023",
    grade: "94.6%",
    address: "Sec - 37 Faridabad, Haryana",
    description: "Completed with distinction, majoring in Physics, Chemistry, and Mathematics.",
    icon: BookOpen,
  },
  {
    degree: "Secondary (10th)",
    institution: "DAV Public School",
    year: "2021",
    grade: "88.2%",
    address: "Sec - 37 Faridabad, Haryana",
    description: "Strong foundation in Science and Mathematics.",
    icon: Award,
  }
];

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState(null);

  // EMAILJS CONFIGURATION
  // TODO: Replace these placeholders with your actual EmailJS credentials
  const SERVICE_ID = 'service_e57hj59';
  const TEMPLATE_ID = 'template_by735d2';
  const PUBLIC_KEY = 'mGSKN6vW7f3X-Tptf';

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_name: 'Harsh', // Your name
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((result) => {
        setIsSubmitting(false);
        setIsSent(true);
        setTimeout(() => {
          setIsSent(false);
          onClose();
          setFormData({ name: '', email: '', message: '' });
        }, 3000);
      }, (error) => {
        console.error(error.text);
        setIsSubmitting(false);
        setError('Transmission failed. Please try again or use direct signal (email).');
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-slate-950 border border-red-900/50 rounded-2xl shadow-2xl shadow-red-900/20 p-8 transform transition-all animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        {!isSent ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Initialize Connection</h3>
              <div className="h-1 w-16 bg-red-600 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Identity</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Signal Protocol</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Transmission Data</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-red-700 hover:bg-red-800 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                  Transmitting...
                </>
              ) : (
                <>
                  <Mail size={20} />
                  Establish Link
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="text-red-500 text-4xl">✓</div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Signal Received</h3>
            <p className="text-slate-400">Communication channel established successfully.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- 3D Components ---

const TiltCard = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10; // Max rotation deg
    const rotateY = ((x - centerX) / centerX) * -10;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-100 ease-out ${className}`}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      }}
    >
      {children}
    </div>
  );
};

// --- Sections ---

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative z-10 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">About Me</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-red-600 to-rose-900 mx-auto rounded-full"></div>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
          {/* Holographic Profile Interface */}
          <div className="w-full md:w-1/2 flex justify-center perspective-1000">
            <TiltCard className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-red-900/30 bg-black/80 backdrop-blur-md shadow-2xl shadow-red-600/10 group">

              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"></div>

              {/* Scanning Line */}
              <div className="absolute left-0 right-0 h-1 bg-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.8)] animate-scan z-20"></div>

              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-red-600 z-20"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-red-600 z-20"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-red-600 z-20"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-600 z-20"></div>

              {/* Central Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                <div className="w-32 h-32 rounded-full border-2 border-red-600/50 flex items-center justify-center mb-6 relative group-hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-0 rounded-full border border-red-500/30 animate-ping opacity-20"></div>
                  <User size={64} className="text-red-400" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 tracking-wider">HARSHIT BHATNAGAR</h3>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/20 border border-red-600/30 text-red-300 text-sm mb-6">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  System Online
                </div>

                {/* Data Modules */}
                <div className="grid grid-cols-2 gap-4 w-full text-xs font-mono text-red-200/80">
                  <div className="bg-slate-900/50 p-2 rounded border border-red-900/30 text-center">
                    <span className="block text-slate-400 text-[10px] uppercase mb-1">Role</span>
                    Full Stack Dev
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded border border-red-900/30 text-center">
                    <span className="block text-slate-400 text-[10px] uppercase mb-1">Focus</span>
                    Web & AI
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded border border-red-900/30 text-center">
                    <span className="block text-slate-400 text-[10px] uppercase mb-1">Location</span>
                    Noida, IN
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded border border-red-900/30 text-center">
                    <span className="block text-slate-400 text-[10px] uppercase mb-1">Status</span>
                    Hiring Open
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="w-full md:w-1/2 text-slate-300">
            <RevealOnScroll delay={200}>
              <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600 mb-6">
                Architecting Future-Ready <br /> Digital Solutions
              </h3>
              <p className="text-lg leading-relaxed mb-6 text-slate-400">
                Hi, I'm <span className="text-white font-medium">Harshit</span>. I don't just write code; I engineer experiences.
                Currently pursuing my <span className="text-red-500">B.Tech in CSE</span> at <span className="text-red-500">Noida International University</span>, I bridge the gap between creative design and robust engineering.
              </p>
              <p className="text-lg leading-relaxed mb-8 text-slate-400">
                From pixel-perfect frontends to scalable backends, I thrive on solving complex problems with elegant, efficient solutions. My goal is to build software that not only functions flawlessly but also leaves a lasting impression.
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center hover:bg-slate-800 transition-colors group">
                  <Code className="text-red-500 mx-auto mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <div className="text-2xl font-bold text-white mb-1">2+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">Yrs Coding</div>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center hover:bg-slate-800 transition-colors group">
                  <Briefcase className="text-rose-500 mx-auto mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <div className="text-2xl font-bold text-white mb-1">1</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">Project</div>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center hover:bg-slate-800 transition-colors group">
                  <Zap className="text-red-400 mx-auto mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <div className="text-2xl font-bold text-white mb-1">24/7</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">Dedication</div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-32 relative z-10 bg-transparent text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Education Path</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-red-600 to-rose-900 mx-auto rounded-full mb-8"></div>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              My academic journey and milestones that define my foundation.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <RevealOnScroll key={index} delay={index * 150}>
              <TiltCard className="h-full">
                <div className="h-full p-8 rounded-2xl bg-black/50 border border-slate-800 backdrop-blur-md flex flex-col items-center text-center group hover:bg-slate-900 transition-all duration-300 relative overflow-hidden">

                  {/* Decorative Glow */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-red-600/20 rounded-full blur-3xl group-hover:bg-red-600/30 transition-all duration-500"></div>

                  <div className="w-16 h-16 rounded-full bg-slate-900/50 border border-slate-700 flex items-center justify-center mb-6 text-red-500 group-hover:text-white group-hover:bg-red-700 transition-all duration-300 shadow-lg group-hover:shadow-red-600/40">
                    <edu.icon size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-red-500 font-medium mb-1">{edu.institution}</p>

                  {/* Separate Address Field */}
                  {edu.address && (
                    <p className="text-slate-500 text-xs mb-3 font-medium bg-slate-900/50 px-3 py-1 rounded-md inline-block border border-slate-800">
                      {edu.address}
                    </p>
                  )}

                  <p className="text-slate-500 text-sm mb-4 font-mono border px-3 py-1 rounded-full border-slate-700 bg-slate-900/30 inline-block">
                    {edu.year}
                  </p>

                  {edu.grade && (
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-white">{edu.grade}</span>
                      <span className="text-xs text-slate-500 block">Score</span>
                    </div>
                  )}

                  <p className="text-slate-400 text-sm leading-relaxed mt-auto">
                    {edu.description}
                  </p>

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative z-10 overflow-hidden bg-transparent">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-900/50 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 mb-16 text-center">
        <RevealOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Technical Arsenal</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-red-600 to-rose-900 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A collection of powerful tools and technologies I use to bring ideas to life.
          </p>
        </RevealOnScroll>
      </div>

      {/* Marquee Container */}
      <div className="relative flex overflow-hidden w-full group">
        {/* Gradient Masks for smooth fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-20 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-20 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none"></div>

        {/* Marquee Track */}
        <div className="flex animate-scroll hover:[animation-play-state:paused] whitespace-nowrap py-4">
          {/* First Set of Items */}
          <div className="flex items-center gap-8 md:gap-16 mx-4 md:mx-8">
            {skills.map((skill, index) => (
              <div key={`skill-1-${index}`} className="flex flex-col items-center gap-4 group/item cursor-pointer">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-900/50 rounded-2xl border border-slate-800 flex items-center justify-center backdrop-blur-md hover:border-red-600/50 hover:bg-slate-800/80 hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-red-600/20">
                  {skill.isLucide ? (
                    <skill.fallback size={48} className="text-red-500 group-hover/item:text-white transition-colors" />
                  ) : (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className={`w-12 h-12 md:w-14 md:h-14 object-contain transition-all duration-300 ${skill.invert ? 'filter invert brightness-0 opacity-70 group-hover/item:opacity-100' : 'opacity-80 group-hover/item:opacity-100 grayscale group-hover/item:grayscale-0'}`}
                    />
                  )}
                </div>
                <span className="text-slate-500 font-medium text-sm md:text-base group-hover/item:text-red-500 transition-colors uppercase tracking-wider">{skill.name}</span>
              </div>
            ))}
          </div>

          {/* Duplicate Set of Items for seamless loop */}
          <div className="flex items-center gap-8 md:gap-16 mx-4 md:mx-8">
            {skills.map((skill, index) => (
              <div key={`skill-2-${index}`} className="flex flex-col items-center gap-4 group/item cursor-pointer">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-900/50 rounded-2xl border border-slate-800 flex items-center justify-center backdrop-blur-md hover:border-red-600/50 hover:bg-slate-800/80 hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-red-600/20">
                  {skill.isLucide ? (
                    <skill.fallback size={48} className="text-red-500 group-hover/item:text-white transition-colors" />
                  ) : (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className={`w-12 h-12 md:w-14 md:h-14 object-contain transition-all duration-300 ${skill.invert ? 'filter invert brightness-0 opacity-70 group-hover/item:opacity-100' : 'opacity-80 group-hover/item:opacity-100 grayscale group-hover/item:grayscale-0'}`}
                    />
                  )}
                </div>
                <span className="text-slate-500 font-medium text-sm md:text-base group-hover/item:text-red-500 transition-colors uppercase tracking-wider">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {


  return (
    <section id="projects" className="py-16 md:py-24 relative z-10 bg-transparent text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-rose-900 mx-auto rounded-full"></div>
          </div>
        </RevealOnScroll>

        <div className="flex justify-center items-center">
          <RevealOnScroll delay={100}>
            <div className="bg-slate-900/10 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-700/50 hover:border-red-900/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/20 group max-w-lg w-full p-6 md:p-8 mx-auto">
              <div className="h-40 md:h-48 bg-slate-800/30 rounded-xl relative overflow-hidden group-hover:bg-slate-800/50 transition-colors mb-6 flex items-center justify-center border border-slate-700/30">
                <div className="absolute inset-0 flex items-center justify-center text-slate-700 group-hover:scale-110 transition-transform duration-500">
                  <Cpu size={60} className="opacity-20 text-red-600 animate-pulse" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
                <span className="relative z-10 px-4 py-2 bg-red-900/30 border border-red-500/30 rounded-lg text-red-400 font-mono text-sm uppercase tracking-widest backdrop-blur-md">
                  In Progress
                </span>
              </div>

              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors">
                  Upcoming Projects
                </h3>
                <p className="text-slate-400 text-base mb-6 leading-relaxed">
                  I'm currently engineering the next generation of digital solutions. something revolutionary is brewing in the lab.
                </p>
                <div className="flex justify-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-bounce"></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-bounce delay-100"></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

const Contact = ({ onOpenModal }) => {
  return (
    <section id="contact" className="py-16 md:py-24 relative z-10 bg-transparent text-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <RevealOnScroll>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6">Ready to Collaborate?</h2>
          <p className="text-slate-400 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a project in mind, a question about my stack, or just want to connect, feel free to reach out.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6">
            <button
              onClick={onOpenModal}
              className="flex items-center w-full sm:w-auto justify-center px-8 py-4 rounded-full bg-red-700 text-white font-bold tracking-wide hover:bg-red-800 transition-all hover:scale-105 shadow-lg shadow-red-600/30 group"
            >
              <Mail className="mr-2 group-hover:animate-bounce" size={20} />
              Say Hello
            </button>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center w-full sm:w-auto justify-center px-8 py-4 rounded-full bg-slate-900/80 backdrop-blur-sm text-white font-bold border border-slate-700 hover:bg-slate-800 transition-all hover:scale-105 hover:border-red-600/50"
            >
              <Linkedin className="mr-2" size={20} />
              LinkedIn Profile
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative z-10 bg-black/80 backdrop-blur-md py-8 border-t border-red-900/30">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="mb-4 md:mb-0">
          <span className="text-lg font-bold text-white">HB.</span>
          <p className="text-slate-400 text-sm mt-1">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-6 justify-center md:justify-end">
          <a href={personalInfo.socials.github} className="text-slate-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <Github size={20} />
          </a>
          <a href={personalInfo.socials.linkedin} className="text-slate-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <Linkedin size={20} />
          </a>
          <a href={personalInfo.socials.email} className="text-slate-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-20% 0px -20% 0px" }
    );

    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-slate-200 selection:bg-red-600/30 overflow-x-hidden relative">
      <ParticleBackground />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact onOpenModal={() => setIsModalOpen(true)} />
      </main>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Footer />
    </div>
  );
};

export default App;
