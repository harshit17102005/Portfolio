import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import BlurText from './BlurText';
import { Instagram } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Prism from './Prism';
import PixelSnow from './PixelSnow';
import BorderGlow from './BorderGlow';
import GooeyNav from './GooeyNav';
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
  role: "MERN Stack Developer",
  bio: "I architect modern, high-performance web applications utilizing the MERN stack. Driven by a passion for clean code and innovative problem-solving, I create scalable digital experiences that seamlessly blend robust functionality with elegant design.",
  socials: {
    github: "https://github.com/harshit17102005",
    linkedin: "https://linkedin.com",
    email: "harshitbhatnagar2005@gmail.com",
    instagram: "https://www.instagram.com/harshit_bhatnagarr/"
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

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Education", href: "/education" },
    { label: "Experience", href: "/experience" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const handleMobileClick = (href) => {
    setIsOpen(false);
    if (href.includes('#')) {
       if (location.pathname !== '/') {
          navigate('/');
          setTimeout(() => {
             const target = document.querySelector(href.split('/')[1]);
             if (target) target.scrollIntoView({ behavior: 'smooth' });
          }, 100);
       } else {
          const target = document.querySelector(href.split('/')[1]);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
       }
    } else {
      navigate(href);
      window.scrollTo(0,0);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="w-full flex justify-end md:justify-center px-4 md:px-0">
        
        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <GooeyNav items={navItems} />
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden text-[#F5F5DC] p-2 focus:outline-none relative z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-t border-[#F5F5DC]/10 shadow-2xl flex flex-col items-center py-6 gap-6 z-40">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleMobileClick(item.href)}
              className="text-[#F5F5DC] text-lg font-medium hover:text-[#D4AF37] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const typedRole = useTypewriter(personalInfo.role, 50, 1000);

  return (
    <section id="home" className="relative min-h-[100vh] flex items-start justify-center pt-12 lg:pt-16 pb-20 overflow-hidden z-10 bg-transparent mt-[-4rem]">
      {/* Overlay gradient to ensure text readability against particles */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 pointer-events-none"></div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">

          {/* Left Content */}
          <div className="text-left w-full lg:w-1/2 pt-10 lg:pt-0">
            <div className="mb-2">
              <BlurText
                text="Hi, I'm"
                delay={50}
                initialDelay={100}
                animateBy="words"
                direction="top"
                className="text-lg sm:text-xl md:text-2xl text-[#E6C280] font-light tracking-wide m-0"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 flex flex-col">
              <BlurText
                text="HARSHIT"
                delay={50}
                initialDelay={400}
                animateBy="letters"
                direction="top"
                className="text-[#FFF8E7] m-0"
              />
              <BlurText
                text="BHATNAGAR"
                delay={50}
                initialDelay={800}
                animateBy="letters"
                direction="top"
                className="text-[#D4AF37] m-0"
              />
            </h1>

            <RevealOnScroll delay={1200}>
              <div className="h-10 mb-6 flex items-center">
                <span className="text-xl md:text-3xl text-[#F5F5DC] font-light border-r-2 border-[#D4AF37] pr-2 animate-blink">
                  {typedRole}
                </span>
              </div>
            </RevealOnScroll>

            <BlurText
              text={personalInfo.bio}
              delay={20}
              initialDelay={1400}
              animateBy="words"
              direction="top"
              className="text-[#F5F5DC]/80 mb-8 max-w-xl text-base md:text-lg leading-relaxed mix-blend-screen"
            />

            <RevealOnScroll delay={400}>
              {/* Badges */}
              <div className="flex flex-wrap gap-4 mb-10">
                {[
                  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
                  { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', invert: true },
                  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' }
                ].map((tech) => (
                  <div key={tech.name} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4AF37]/30 bg-black/40 backdrop-blur-sm">
                    <img src={tech.icon} alt={tech.name} className={`w-5 h-5 ${tech.invert ? 'invert' : ''}`} />
                    <span className="text-[#F5F5DC]/90 text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10 z-20">
                <BorderGlow animated={true} borderRadius={8} className="inline-block w-full sm:w-auto">
                  <a
                    href="/projects"
                    className="flex w-full items-center justify-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-black font-semibold transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  >
                    View My Work
                    <span className="text-xl leading-none">→</span>
                  </a>
                </BorderGlow>
                <BorderGlow animated={true} borderRadius={8} backgroundColor="transparent" className="inline-block w-full sm:w-auto">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    className="flex w-full items-center justify-center gap-2 px-8 py-3 rounded-lg bg-black text-[#E6C280] font-medium transition-all"
                  >
                    View Resume
                  </a>
                </BorderGlow>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-6">
                <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-colors">
                  <Github size={24} />
                </a>
                <a href="/contact" className="text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Content - Graphic */}
          <div className="hidden lg:flex w-1/2 justify-center items-center relative lg:-mt-16 lg:translate-x-12">
            <RevealOnScroll delay={500} className="relative flex items-center justify-center w-full max-w-md aspect-square">
              {/* Outer rings */}
              <div className="absolute inset-0 rounded-full border border-[#D4AF37]/10 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-[#D4AF37]/20 animate-[spin_15s_linear_infinite_reverse] border-dashed"></div>
              <div className="absolute inset-12 rounded-full border border-[#D4AF37]/30 animate-[spin_20s_linear_infinite]"></div>

              {/* Core glow */}
              <div className="absolute inset-20 bg-gradient-to-tr from-[#D4AF37]/10 to-transparent rounded-full blur-2xl"></div>

              {/* Center icon */}
              <div className="relative z-10 text-[100px] font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#FFF8E7] to-[#D4AF37] drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]">
                &lt;/&gt;
              </div>

              {/* Orbital dots */}
              <div className="absolute inset-0 animate-[spin_12s_linear_infinite]">
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#F5F5DC] rounded-full shadow-[0_0_10px_#F5F5DC] -translate-x-1/2 -translate-y-1/2"></div>
              </div>
              <div className="absolute inset-4 animate-[spin_8s_linear_infinite_reverse]">
                <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-[#D4AF37] rounded-full shadow-[0_0_10px_#D4AF37] -translate-x-1/2 translate-y-1/2"></div>
              </div>
            </RevealOnScroll>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-[#F5F5DC]/50 hover:text-[#D4AF37] transition-colors cursor-pointer hidden sm:flex flex-col items-center gap-2">
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full animate-[ping_1.5s_infinite]"></div>
          </div>
          <ChevronDown size={20} onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })} />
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
    grade: "9.01 CGPA",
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
          <div className="text-center mb-16 lg:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-[#F5F5DC] mb-4">Where Ideas Meet Engineering</h2>
            <p className="text-[#E6C280] italic text-lg mb-6">“Simplicity is the soul of efficiency.” — Austin Freeman</p>
            <div className="w-20 h-1.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] mx-auto lg:ml-0 rounded-full"></div>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
          {/* Left Column - Text & Stats */}
          <div className="w-full lg:w-1/2">
            <RevealOnScroll delay={200}>
              <p className="text-lg leading-relaxed mb-6 text-[#F5F5DC]/80 lg:text-left">
                I’m a MERN Stack Developer who enjoys turning ideas into digital experiences that feel as good as they perform. For me, development isn’t simply about making things work—it’s about writing thoughtful code, solving the right problems, and building products with clarity, purpose, and attention to detail.
              </p>
              <p className="text-lg leading-relaxed mb-6 text-[#F5F5DC]/80 lg:text-left">
                Currently pursuing my B.Tech in Computer Science & Engineering at Noida International University, I’m continually refining both my development and problem-solving skills. I’ve solved 100+ DSA problems in C++ and 50+ in Java, and I’m currently deepening my understanding of Data Structures & Algorithms through Java.
              </p>
              <p className="text-lg leading-relaxed mb-10 text-[#F5F5DC]/80 lg:text-left">
                I’m driven by curiosity, consistency, and the desire to keep becoming a better engineer—one problem, one project, and one line of code at a time.
              </p>

              {/* Stats Row Redesign */}
              <div className="flex flex-col sm:flex-row items-center sm:divide-x divide-white/10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] mt-8 w-full">

                <div className="flex items-center gap-4 px-6 py-5 w-full group">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Code className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white leading-tight">150+</div>
                    <div className="text-sm text-[#D4AF37] font-medium tracking-wide">DSA Solved</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 px-6 py-5 w-full group border-t sm:border-t-0 border-white/10">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Briefcase className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white leading-tight">Full</div>
                    <div className="text-sm text-[#D4AF37] font-medium tracking-wide">Stack</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 px-6 py-5 w-full group border-t sm:border-t-0 border-white/10">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Zap className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white leading-tight">24/7</div>
                    <div className="text-sm text-[#D4AF37] font-medium tracking-wide">Dedication</div>
                  </div>
                </div>

              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column - Profile Card */}
          <div className="w-full lg:w-5/12 flex justify-center lg:justify-end">
            <RevealOnScroll delay={400} className="w-full max-w-md">
              <div className="w-full">
                <div className="relative overflow-hidden bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
                  {/* Subtle top glare */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                  <div className="flex flex-col items-center text-center mb-8 relative z-10">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#D4AF37]/20 to-transparent p-1 mb-4 border border-[#D4AF37]/30 shadow-[0_0_20px_rgba(212,175,55,0.15)] flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-[#D4AF37] font-light text-3xl tracking-widest">
                        HB
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-wide">Harshit Bhatnagar</h3>
                    <p className="text-[#D4AF37] font-medium mt-1">B.Tech CSE, 5th Semester</p>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-black/30 transition-all">
                      <div className="bg-[#D4AF37]/10 p-2 rounded-xl shrink-0">
                        <GraduationCap className="text-[#D4AF37]" size={20} />
                      </div>
                      <div className="text-left">
                        <p className="text-white text-sm font-medium leading-tight">Noida International University</p>
                        <p className="text-white/50 text-xs mt-1">Greater Noida, UP</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-black/30 transition-all">
                      <div className="bg-[#D4AF37]/10 p-2 rounded-xl shrink-0">
                        <MapPin className="text-[#D4AF37]" size={20} />
                      </div>
                      <div className="text-left">
                        <p className="text-white text-sm font-medium">New Delhi</p>
                        <p className="text-white/50 text-xs mt-1">Base Location</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-black/30 transition-all">
                      <div className="bg-[#D4AF37]/10 p-2 rounded-xl shrink-0">
                        <Mail className="text-[#D4AF37]" size={20} />
                      </div>
                      <div className="text-left">
                        <p className="text-white text-sm font-medium">harshitbhatnagar2005@gmail.com</p>
                        <p className="text-white/50 text-xs mt-1">Email</p>
                      </div>
                    </div>
                  </div>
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
    <section id="education" className="pt-10 pb-20 md:pt-12 md:pb-32 relative z-10 bg-transparent flex flex-col items-center justify-center w-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        <RevealOnScroll className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#F5F5DC] mb-6">Education Path</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] rounded-full mb-6 mx-auto"></div>
          <p className="text-[#E6C280] text-lg max-w-2xl mx-auto">
            The foundational milestones of my academic journey and continuous learning.
          </p>
        </RevealOnScroll>

        <div className="flex flex-col gap-12 relative z-10 w-full max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <RevealOnScroll key={index} delay={index * 150} className="w-full">
              <div className="w-full flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 md:gap-8 group">

                {/* Icon Column */}
                <div className="flex-shrink-0 mt-1">
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 group-hover:scale-110 transition-all duration-300">
                    <edu.icon size={28} className="text-white" />
                  </div>
                </div>

                {/* Content Column */}
                <div className="flex-1 flex flex-col w-full">

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-3">
                    <h3 className="text-2xl font-bold text-white tracking-wide">{edu.degree}</h3>
                    <span className="text-[#D4AF37] font-mono text-sm tracking-wider px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 w-fit mx-auto md:mx-0">
                      {edu.year}
                    </span>
                  </div>

                  <p className="text-[#E6C280] font-medium text-lg mb-4">{edu.institution}</p>

                  {edu.grade && (
                    <div className="mb-4 flex justify-center md:justify-start">
                      <p className="text-[#D4AF37] font-bold text-xl tracking-wide">
                        Score: {edu.grade}
                      </p>
                    </div>
                  )}

                  <p className="text-[#F5F5DC]/80 text-base leading-relaxed mb-5 max-w-2xl mx-auto md:mx-0">
                    {edu.description}
                  </p>

                  {edu.address && (
                    <p className="text-[#F5F5DC]/50 text-sm flex items-center justify-center md:justify-start gap-2">
                      <MapPin size={16} className="text-[#D4AF37]/60" />
                      {edu.address}
                    </p>
                  )}

                </div>

              </div>

              {/* Minimal separator line */}
              {index !== education.length - 1 && (
                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-12"></div>
              )}
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="pt-10 pb-20 md:pt-12 md:pb-32 relative z-10 bg-transparent flex flex-col items-center justify-center w-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        <RevealOnScroll className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#F5F5DC] mb-6">Professional Experience</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] rounded-full mb-6 mx-auto"></div>
          <p className="text-[#E6C280] text-lg max-w-2xl mx-auto">
            My professional journey and industry experience.
          </p>
        </RevealOnScroll>

        <div className="flex flex-col gap-12 relative z-10 w-full md:max-w-4xl">
          <RevealOnScroll delay={150} className="w-full">
            <div className="w-full flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 md:gap-8 group">

              {/* Icon Column */}
              <div className="flex-shrink-0 mt-1">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 group-hover:scale-110 transition-all duration-300">
                  <Briefcase size={28} className="text-white" />
                </div>
              </div>

              {/* Content Column */}
              <div className="flex-1 flex flex-col w-full">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-3">
                  <h3 className="text-2xl font-bold text-white tracking-wide">Web Developer Intern</h3>
                  <span className="text-[#D4AF37] font-mono text-sm tracking-wider px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 w-fit mx-auto md:mx-0">
                    11th July 2026 - Present
                  </span>
                </div>

                <p className="text-[#E6C280] font-medium text-lg mb-4 flex flex-wrap items-center justify-center md:justify-start gap-x-3">
                  Defensive Cyber Consulting Services
                  <a href="https://defensive-cyber.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-colors text-sm">
                    <ExternalLink size={14} />
                    defensive-cyber.com
                  </a>
                </p>

                <div className="text-[#F5F5DC]/80 text-base leading-relaxed mb-5 max-w-2xl mx-auto md:mx-0 text-left w-full space-y-3">
                  <p className="flex items-start gap-3">
                    <span className="text-[#D4AF37] mt-1.5">•</span>
                    <span>Integrated and deployed the CISA (Cybersecurity and Infrastructure Security Agency) RSS API to stream real-time threat intelligence and security alerts directly to the platform.</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#D4AF37] mt-1.5">•</span>
                    <span>Architected and maintained responsive, high-performance web interfaces ensuring optimal user experience across all devices.</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#D4AF37] mt-1.5">•</span>
                    <span>Implemented secure web development practices and optimized backend data delivery for maximum efficiency.</span>
                  </p>
                </div>

                <p className="text-[#F5F5DC]/50 text-sm flex items-center justify-center md:justify-start gap-2">
                  <MapPin size={16} className="text-[#D4AF37]/60" />
                  Work from Home
                </p>

              </div>

            </div>
          </RevealOnScroll>
        </div>

      </div>
    </section>
  );
};

const categorizedSkills = [
  {
    category: "Languages",
    items: [
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    ]
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", invert: true },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ]
  },
  {
    category: "Tools & OS",
    items: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", invert: true },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "Windows", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "MATLAB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg" },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen py-20 relative z-10 bg-transparent flex flex-col items-center justify-center">
      <div className="relative z-10 w-full max-w-full mx-auto px-4 sm:px-12 md:px-24 lg:px-32 flex flex-col items-center">

        {/* Main Heading */}
        <RevealOnScroll className="w-full flex flex-col items-center mb-20 md:translate-x-32 lg:translate-x-64">
          <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5DC] mb-6 text-center">Technical Arsenal</h2>
          <div className="w-24 h-1 bg-[#F5F5DC]/30 mx-auto rounded-full"></div>
          <p className="text-[#F5F5DC]/80 text-xl mt-6 text-center max-w-3xl mx-auto">
            The powerful tools and technologies I use to architect and build robust digital solutions.
          </p>
        </RevealOnScroll>

        <div className="w-full max-w-[1400px] mx-auto flex flex-col gap-10 md:gap-12 mt-4">
          {categorizedSkills.map((categoryGroup, catIndex) => (
            <RevealOnScroll key={catIndex} delay={catIndex * 150} className="w-full flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8">

              {/* Category Name */}
              <div className="w-full md:w-[30%] lg:w-[35%] flex md:justify-end mt-4">
                <h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#E6C280] tracking-wider text-center md:text-right uppercase border-b md:border-b-0 md:border-r border-[#D4AF37]/30 pb-3 md:pb-0 md:pr-8 inline-block md:block">
                  {categoryGroup.category}
                </h3>
              </div>

              {/* Skills Icons */}
              <div className="w-full md:w-[70%] lg:w-[65%] flex flex-wrap justify-center md:justify-start gap-4">
                {categoryGroup.items.map((skill, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 group w-16 md:w-16">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-3 transition-all duration-300 group-hover:-translate-y-2 group-hover:bg-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className={`w-full h-full object-contain ${skill.invert ? 'filter invert opacity-70 group-hover:opacity-100' : 'opacity-70 group-hover:opacity-100'} transition-opacity duration-300`}
                      />
                    </div>
                    <span className="text-[#F5F5DC]/60 group-hover:text-[#D4AF37] text-sm font-medium tracking-wide transition-colors duration-300 text-center">{skill.name}</span>
                  </div>
                ))}
              </div>

            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen py-20 relative z-10 bg-transparent text-center flex flex-col items-center justify-center">
      <div className="relative z-10 w-full max-w-full mx-auto px-4 sm:px-12 md:px-24 lg:px-32 flex flex-col items-center">

        {/* Main Heading */}
        <RevealOnScroll className="w-full flex flex-col items-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5DC] mb-6 text-center">Featured Projects</h2>
          <div className="w-24 h-1 bg-[#F5F5DC]/30 mx-auto rounded-full"></div>
          <p className="text-[#F5F5DC]/80 text-xl mt-6 text-center max-w-3xl mx-auto">
            A showcase of my finest work, ranging from complex full-stack applications to focused utility tools.
          </p>
        </RevealOnScroll>

        {/* Flagship Projects Section */}
        <RevealOnScroll delay={100} className="w-full mb-24 flex flex-col items-center">
          <div className="flex flex-col items-center mb-12">
            <h3 className="text-3xl font-bold text-[#F5F5DC] mb-3 text-center">Flagship Projects</h3>
            <p className="text-[#F5F5DC]/60 text-center">Large-scale, feature-rich applications</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-[1400px]">
            {/* AlgoVerse Project */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-[#F5F5DC]/10 hover:border-[#F5F5DC]/30 transition-all duration-300 hover:bg-white/10 group p-6 flex flex-col">
              <div className="h-56 bg-black/40 rounded-xl relative overflow-hidden mb-6 flex items-center justify-center border border-[#F5F5DC]/10 group-hover:border-[#D4AF37]/50 transition-colors">
                <img src="/AlgoVerse.png" alt="AlgoVerse" className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-30 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                  <div className="flex gap-4">
                    <a href="https://github.com/harshit17102005/AlgoVerse.git" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors text-white shadow-lg">
                      <Github size={24} />
                    </a>
                    <a href="https://algoverse-jet.vercel.app/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors text-white shadow-lg">
                      <ExternalLink size={24} />
                    </a>
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 px-3 py-1 bg-black/60 border border-[#F5F5DC]/20 rounded-md text-[#F5F5DC] font-mono text-xs uppercase tracking-wider backdrop-blur-md">
                  Flagship
                </span>
              </div>
              <h4 className="text-2xl font-bold text-[#F5F5DC] mb-3 text-left group-hover:text-[#D4AF37] transition-colors">AlgoVerse</h4>
              <p className="text-[#F5F5DC]/70 text-sm md:text-base mb-6 text-left">
                A web-based DSA learning and practice platform designed to help students learn through structured content, coding practice, and progress tracking. Features secure authentication and REST APIs.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">TypeScript</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">React</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">Node.js</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">MongoDB</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">Tailwind CSS</span>
              </div>
            </div>
            {/* HouseHunt Project */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-[#F5F5DC]/10 hover:border-[#F5F5DC]/30 transition-all duration-300 hover:bg-white/10 group p-6 flex flex-col">
              <div className="h-56 bg-black/40 rounded-xl relative overflow-hidden mb-6 flex items-center justify-center border border-[#F5F5DC]/10 group-hover:border-[#D4AF37]/50 transition-colors">
                <img src="/HouseHunt.png" alt="HouseHunt" className="w-full h-full object-cover object-[center_20%] group-hover:opacity-30 transition-all duration-300 brightness-110" />
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                  <div className="flex gap-4">
                    <a href="https://github.com/harshit17102005/HouseHunt.git" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors text-white shadow-lg">
                      <Github size={24} />
                    </a>
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 px-3 py-1 bg-black/60 border border-[#F5F5DC]/20 rounded-md text-[#F5F5DC] font-mono text-xs uppercase tracking-wider backdrop-blur-md">
                  Flagship
                </span>
              </div>
              <h4 className="text-2xl font-bold text-[#F5F5DC] mb-3 text-left group-hover:text-[#D4AF37] transition-colors">HouseHunt</h4>
              <p className="text-[#F5F5DC]/70 text-sm md:text-base mb-6 text-left">
                A full-stack real estate web application to discover properties for buying or renting, featuring property search, filtering, and location-based discovery.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">React.js</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">Node.js</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">MongoDB</span>
                <span className="px-3 py-1 bg-white/5 border border-[#F5F5DC]/10 rounded-full text-xs text-[#F5F5DC]/80 font-mono hover:border-[#D4AF37]/50 transition-colors">Firebase</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Mini Projects Section */}
        <RevealOnScroll delay={150} className="w-full flex flex-col items-center">
          <div className="flex flex-col items-center mb-12">
            <h3 className="text-3xl font-bold text-[#F5F5DC] mb-3 text-center">Noteworthy Projects</h3>
            <p className="text-[#F5F5DC]/60 text-center">Additional full-stack applications and recent work</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-[1400px]">
            {[
              {
                title: "AadiVaani",
                description: "A multilingual voice-based learning platform using Google Translate API to make educational content more accessible.",
                tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
                github: "https://github.com/harshit17102005/AadiVaani.git",
                demo: "https://aadi-vaani.vercel.app/"
              },
              {
                title: "LUXE",
                description: "A modern full-stack e-commerce platform offering a premium online shopping experience with dynamic product listings.",
                tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
                github: "https://github.com/harshit17102005/CODSOFT_TASKSNO1.git",
                demo: "https://codsoft-tasksno-1-blush.vercel.app/"
              },
              {
                title: "ProManage",
                description: "A full-stack task management application integrating Google Calendar API to synchronize deadlines with RESTful APIs.",
                tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Google API"],
                github: "https://github.com/harshit17102005/CODSOFT_TASKSNO2.git",
                demo: "https://codsoft-tasksno-2.vercel.app"
              }
            ].map((project, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-[#F5F5DC]/10 hover:border-[#F5F5DC]/30 hover:bg-white/10 transition-all duration-300 group text-left flex flex-col min-h-[200px]">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-[#F5F5DC] group-hover:text-[#D4AF37] transition-colors">{project.title}</h4>
                  <div className="flex gap-2 ml-4 shrink-0 mt-0.5">
                    {project.github !== "#" && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[#F5F5DC]/40 hover:text-[#D4AF37] transition-colors p-1">
                        <Github size={18} />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-[#F5F5DC]/40 hover:text-[#D4AF37] transition-colors p-1">
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-[#F5F5DC]/70 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[#F5F5DC]/60 text-xs font-mono bg-black/20 px-2 py-1 rounded border border-white/5">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
};

const Contact = ({ onOpenModal }) => {
  return (
    <section id="contact" className="w-full min-h-screen relative z-10 bg-transparent flex flex-col items-center justify-start overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center">
        <RevealOnScroll>
          <div className="flex flex-col items-center justify-center w-full text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-[#F5F5DC] mb-4 md:mb-6">Let's Work Together</h2>
            <p className="text-[#F5F5DC]/70 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
              I'm currently looking for new opportunities. Whether you have a project in mind, a question about my stack, or just want to connect, feel free to reach out.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 z-20 relative mt-4">
            <a
              href="https://www.linkedin.com/in/harshit-bhatnagar-31207b317"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center w-full sm:w-auto justify-center px-8 py-4 rounded-full bg-[#0077b5]/20 border border-[#0077b5]/50 hover:bg-[#0077b5] text-[#F5F5DC] hover:text-white font-bold transition-all duration-300 shadow-lg group"
            >
              <Linkedin className="mr-3 group-hover:scale-110 transition-transform" size={24} />
              LinkedIn
            </a>
            <a
              href="mailto:harshitbhatnagar2005@gmail.com"
              className="flex items-center w-full sm:w-auto justify-center px-8 py-4 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 hover:bg-[#D4AF37] text-[#F5F5DC] hover:text-black font-bold transition-all duration-300 shadow-lg group"
            >
              <Mail className="mr-3 group-hover:animate-bounce" size={24} />
              harshitbhatnagar2005@gmail.com
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative z-10 bg-black/80 backdrop-blur-md py-8 border-t border-[#F5F5DC]/30">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="mb-4 md:mb-0">
          <span className="text-lg font-bold text-[#F5F5DC]">Harshit Bhatnagar</span>
        </div>
        <div className="flex space-x-6 justify-center md:justify-end">
          <a href={personalInfo.socials.github} className="text-[#F5F5DC] hover:text-white transition-colors transform hover:scale-110">
            <Github size={20} />
          </a>
          <a href={personalInfo.socials.linkedin} className="text-[#F5F5DC] hover:text-white transition-colors transform hover:scale-110">
            <Linkedin size={20} />
          </a>
          <a href="/contact" className="text-[#F5F5DC] hover:text-white transition-colors transform hover:scale-110">
            <Mail size={20} />
          </a>
          <a href={personalInfo.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-[#F5F5DC] hover:text-white transition-colors transform hover:scale-110">
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen text-[#F5F5DC] selection:bg-[#F5F5DC]/30 overflow-x-hidden relative bg-black flex flex-col">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <PixelSnow
          color="#ffffff"
          flakeSize={0.015}
          minFlakeSize={1.25}
          pixelResolution={320}
          speed={0.7}
          density={0.2}
          direction={160}
          brightness={0.6}
          depthFade={6}
          farPlane={15}
          gamma={0.4545}
          variant="snowflake"
        />
      </div>
      <Navbar />
      <main className="flex-grow flex flex-col pt-16">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
            </>
          } />
          <Route path="/education" element={
            <div className="flex-grow flex items-center"><Education /></div>
          } />
          <Route path="/experience" element={
            <div className="flex-grow flex items-center"><Experience /></div>
          } />
          <Route path="/skills" element={
            <div className="flex-grow flex items-center w-full"><Skills /></div>
          } />
          <Route path="/projects" element={
            <div className="flex-grow flex items-center w-full"><Projects /></div>
          } />
          <Route path="/contact" element={
            <div className="flex-grow flex items-center w-full"><Contact onOpenModal={() => setIsModalOpen(true)} /></div>
          } />
        </Routes>
      </main>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Footer />
    </div>
  );
};

export default App;
