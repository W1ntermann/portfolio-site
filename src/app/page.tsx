'use client'

import { useState, useEffect } from 'react'
import { Mail, MessageCircle, Github, MapPin, Calendar, Code, Briefcase, User, Download, ExternalLink, Globe, Menu, X } from 'lucide-react'
import Image from 'next/image'

// Language translations
const translations = {
  en: {
    nav: {
      about: "About",
      experience: "Experience", 
      projects: "Projects",
      skills: "Skills",
      contact: "Contact"
    },
    hero: {
      title: "Frontend Developer",
      description: "Passionate about creating beautiful, functional web applications with modern technologies. 1+ years of experience in React, TypeScript, and modern frontend development.",
      getInTouch: "Get in Touch",
      viewProjects: "View Projects"
    },
    about: {
      title: "About Me",
      profile: "Profile",
      profileText: "I'm a dedicated Frontend Developer with over a year of hands-on experience in building responsive and user-friendly web applications. I specialize in React, TypeScript, and modern CSS frameworks, with a strong focus on creating intuitive user experiences.",
      experience: "Experience",
      experienceText: "1+ years of professional experience in frontend development, working with modern JavaScript frameworks and libraries. Passionate about clean code, performance optimization, and staying up-to-date with the latest web technologies."
    },
    experience: {
      title: "Experience",
      role: "Frontend Developer",
      duration: "1+ Years Experience",
      description: "Developing responsive web applications using React, TypeScript, and modern CSS frameworks. Focus on creating intuitive user interfaces and optimizing application performance."
    },
    projects: {
      title: "Featured Projects",
      metalmaster: {
        title: "MetalMaster Site",
        description: "Professional metalworking business website with modern design and responsive layout. Features company information, services showcase, and contact integration."
      },
      beershop: {
        title: "Beer Shop - ПИВАС",
        description: "Complete e-commerce solution for a beer shop chain with multiple locations, product catalog, delivery integration, and franchise information."
      },
      drone: {
        title: "Drone Startup",
        description: "Modern drone technology platform showcasing products, services, and innovations in the drone industry with sleek design and interactive features."
      },
      shanti: {
        title: "ShantiAI Finance Platform",
        description: "Advanced AI-powered financial platform with automated trading, market analysis, and transparent execution. Features modern UI and comprehensive user dashboard."
      },
      liveDemo: "Live Demo",
      highlights: "Project Highlights",
      stats: {
        projects: "Projects",
        responsive: "Responsive", 
        techStack: "Tech Stack",
        deployments: "Deployments"
      }
    },
    skills: {
      title: "Technical Skills",
      frontend: "Frontend Technologies",
      styling: "Styling & Design",
      tools: "Tools & Others"
    },
    contact: {
      title: "Get In Touch",
      info: "Contact Information",
      workTogether: "Let's Work Together",
      workDescription: "I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to discuss potential collaborations.",
      emailMe: "Email Me",
      telegram: "Telegram"
    },
    footer: {
      copyright: "© 2025 Bohdan Hembatiuk. Built with Next.js and Tailwind CSS."
    }
  },
  uk: {
    nav: {
      about: "Про мене",
      experience: "Досвід",
      projects: "Проекти", 
      skills: "Навички",
      contact: "Контакти"
    },
    hero: {
      title: "Frontend Розробник",
      description: "Захоплююся створенням красивих, функціональних веб-додатків з сучасними технологіями. 1+ років досвіду в React, TypeScript та сучасній frontend розробці.",
      getInTouch: "Зв'язатися",
      viewProjects: "Переглянути проекти"
    },
    about: {
      title: "Про мене",
      profile: "Профіль",
      profileText: "Я відданий Frontend розробник з понад річним практичним досвідом створення адаптивних та зручних веб-додатків. Спеціалізуюся на React, TypeScript та сучасних CSS фреймворках, з сильним фокусом на створення інтуїтивних користувацьких інтерфейсів.",
      experience: "Досвід",
      experienceText: "1+ років професійного досвіду у frontend розробці, робота з сучасними JavaScript фреймворками та бібліотеками. Захоплююся чистим кодом, оптимізацією продуктивності та слідкую за останніми веб-технологіями."
    },
    experience: {
      title: "Досвід роботи",
      role: "Frontend Розробник",
      duration: "1+ років досвіду",
      description: "Розробка адаптивних веб-додатків з використанням React, TypeScript та сучасних CSS фреймворків. Фокус на створенні інтуїтивних користувацьких інтерфейсів та оптимізації продуктивності додатків."
    },
    projects: {
      title: "Рекомендовані проекти",
      metalmaster: {
        title: "Сайт MetalMaster",
        description: "Професійний веб-сайт металообробного бізнесу з сучасним дизайном та адаптивним макетом. Містить інформацію про компанію, демонстрацію послуг та інтеграцію контактів."
      },
      beershop: {
        title: "Пивний магазин - ПИВАС",
        description: "Повне e-commerce рішення для мережі пивних магазинів з кількома локаціями, каталогом товарів, інтеграцією доставки та інформацією про франшизу."
      },
      drone: {
        title: "Drone Стартап",
        description: "Сучасна платформа дрон-технологій, що демонструє продукти, послуги та інновації в індустрії дронів з елегантним дизайном та інтерактивними функціями."
      },
      shanti: {
        title: "ShantiAI Фінансова платформа",
        description: "Передова фінансова платформа з підтримкою ШІ з автоматизованою торгівлею, аналізом ринку та прозорим виконанням. Має сучасний інтерфейс та комплексну панель користувача."
      },
      liveDemo: "Демо",
      highlights: "Основні моменти проектів",
      stats: {
        projects: "Проекти",
        responsive: "Адаптивні",
        techStack: "Технології",
        deployments: "Розгортання"
      }
    },
    skills: {
      title: "Технічні навички",
      frontend: "Frontend технології",
      styling: "Стилізація та дизайн",
      tools: "Інструменти та інше"
    },
    contact: {
      title: "Зв'язатися зі мною",
      info: "Контактна інформація",
      workTogether: "Давайте працювати разом",
      workDescription: "Мене завжди цікавлять нові можливості та захоплюючі проекти. Не соромтеся звертатися, якщо хочете обговорити потенційну співпрацю.",
      emailMe: "Написати email",
      telegram: "Телеграм"
    },
    footer: {
      copyright: "© 2025 Богдан Гембатюк. Створено з Next.js та Tailwind CSS."
    }
  }
}

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [language, setLanguage] = useState<'en' | 'uk'>('en')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const t = translations[language]

  useEffect(() => {
    setMounted(true)
  }, [])

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  if (!mounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container-max py-3 sm:py-4">
          <div className="flex justify-between items-center">
            <div className="flex flex-col sm:flex-row sm:items-center">
              <h1 className="text-base sm:text-lg md:text-xl font-bold text-primary-600 leading-tight">
                <span className="block sm:hidden">B. Hembatiuk</span>
                <span className="hidden sm:block">Bohdan Hembatiuk</span>
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex gap-4">
                <a href="#about" className="text-gray-600 hover:text-primary-600 transition-colors">{t.nav.about}</a>
                <a href="#experience" className="text-gray-600 hover:text-primary-600 transition-colors">{t.nav.experience}</a>
                <a href="#projects" className="text-gray-600 hover:text-primary-600 transition-colors">{t.nav.projects}</a>
                <a href="#skills" className="text-gray-600 hover:text-primary-600 transition-colors">{t.nav.skills}</a>
                <a href="#contact" className="text-gray-600 hover:text-primary-600 transition-colors">{t.nav.contact}</a>
              </div>
              
              {/* Language Switcher */}
              <div className="flex items-center gap-2 border border-gray-200 rounded-lg p-1">
                <button
                  onClick={() => setLanguage('en')}
                  className={`flex items-center gap-1 px-3 py-1 rounded text-sm font-medium transition-colors ${
                    language === 'en' 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  EN
                </button>
                <button
                  onClick={() => setLanguage('uk')}
                  className={`flex items-center gap-1 px-3 py-1 rounded text-sm font-medium transition-colors ${
                    language === 'uk' 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  UA
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              {/* Mobile Language Switcher */}
              <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-white">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-2 rounded text-xs font-medium transition-colors ${
                    language === 'en' 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('uk')}
                  className={`px-3 py-2 rounded text-xs font-medium transition-colors ${
                    language === 'uk' 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  UA
                </button>
              </div>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-3 rounded-lg transition-all duration-200 ${
                  mobileMenuOpen 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-primary-100 hover:text-primary-600'
                }`}
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-6 py-6 border-t border-gray-200 bg-gray-50 rounded-b-lg">
              <div className="flex flex-col space-y-2">
                <a 
                  href="#about" 
                  className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium"
                  onClick={closeMobileMenu}
                >
                  {t.nav.about}
                </a>
                <a 
                  href="#experience" 
                  className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium"
                  onClick={closeMobileMenu}
                >
                  {t.nav.experience}
                </a>
                <a 
                  href="#projects" 
                  className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium"
                  onClick={closeMobileMenu}
                >
                  {t.nav.projects}
                </a>
                <a 
                  href="#skills" 
                  className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium"
                  onClick={closeMobileMenu}
                >
                  {t.nav.skills}
                </a>
                <a 
                  href="#contact" 
                  className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium"
                  onClick={closeMobileMenu}
                >
                  {t.nav.contact}
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-1 text-center lg:text-left animate-fade-in">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4">
                {t.hero.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-2xl mx-auto lg:mx-0">
                {t.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#contact" className="btn-primary">
                  <Mail className="w-5 h-5" />
                  {t.hero.getInTouch}
                </a>
                <a href="#projects" className="btn-secondary">
                  <Code className="w-5 h-5" />
                  {t.hero.viewProjects}
                </a>
              </div>
            </div>
            <div className="flex-shrink-0 animate-slide-up">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-2xl bg-gradient-to-br from-primary-400 to-primary-600 p-2">
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  <Image
                    src="/bohdan.png"
                    alt="Bohdan Hembatiuk - Frontend Developer"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover rounded-full"
                    priority
                    onError={(e) => {
                      // Fallback to initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.className = 'w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-4xl sm:text-6xl font-bold text-gray-400';
                      fallback.textContent = 'BH';
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container-max">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">{t.about.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
            <div className="card animate-slide-up">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-6 h-6 text-primary-600" />
                <h3 className="text-xl font-semibold">{t.about.profile}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t.about.profileText}
              </p>
            </div>
            <div className="card animate-slide-up">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-primary-600" />
                <h3 className="text-xl font-semibold">{t.about.experience}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t.about.experienceText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-padding bg-white">
        <div className="container-max">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">{t.experience.title}</h2>
          <div className="max-w-4xl mx-auto">
            <div className="card animate-slide-up">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Code className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{t.experience.role}</h3>
                  <p className="text-primary-600 font-medium mb-2">{t.experience.duration}</p>
                  <p className="text-gray-600 mb-4">
                    {t.experience.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">React</span>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">TypeScript</span>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">JavaScript</span>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">CSS</span>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">HTML</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding">
        <div className="container-max">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">{t.projects.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            
            {/* MetalMaster Project */}
            <div className="card animate-slide-up group">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src="/projects/metalmaster.jpg"
                  alt="MetalMaster Website Screenshot"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center';
                    fallback.innerHTML = '<div class="text-white text-xl font-bold">MetalMaster</div>';
                    target.parentNode?.appendChild(fallback);
                  }}
                />
                <div className="absolute inset-0 bg-primary-600 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t.projects.metalmaster.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.projects.metalmaster.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Vercel</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Responsive</span>
              </div>
              <div className="flex gap-3">
                <a 
                  href="https://metalmaster-site.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-4 py-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.projects.liveDemo}
                </a>
              </div>
            </div>

            {/* Beer Shop Project */}
            <div className="card animate-slide-up group">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src="/projects/beershop.jpg"
                  alt="ПИВАС Beer Shop Website Screenshot"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'h-48 bg-gradient-to-br from-amber-600 to-orange-700 flex items-center justify-center';
                    fallback.innerHTML = '<div class="text-white text-xl font-bold">ПИВАС</div>';
                    target.parentNode?.appendChild(fallback);
                  }}
                />
                <div className="absolute inset-0 bg-primary-600 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t.projects.beershop.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.projects.beershop.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Next.js</span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">E-commerce</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Multi-location</span>
              </div>
              <div className="flex gap-3">
                <a 
                  href="https://beer-shop-sooty.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-4 py-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.projects.liveDemo}
                </a>
              </div>
            </div>

            {/* DroneHub Project */}
            <div className="card animate-slide-up group">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src="/projects/dronestartup.jpg"
                  alt="Drone Startup Website Screenshot"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'h-48 bg-gradient-to-br from-blue-600 to-cyan-700 flex items-center justify-center';
                    fallback.innerHTML = '<div class="text-white text-xl font-bold">Drone Startup</div>';
                    target.parentNode?.appendChild(fallback);
                  }}
                />
                <div className="absolute inset-0 bg-primary-600 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t.projects.drone.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.projects.drone.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm">Technology</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Modern UI</span>
              </div>
              <div className="flex gap-3">
                <a 
                  href="https://dronehub-site.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-4 py-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.projects.liveDemo}
                </a>
              </div>
            </div>

            {/* ShantiAI Project */}
            <div className="card animate-slide-up group">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                  src="/projects/shantibot.jpg"
                  alt="ShantiAI Finance Platform Screenshot"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'h-48 bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center';
                    fallback.innerHTML = '<div class="text-white text-xl font-bold">ShantiAI</div>';
                    target.parentNode?.appendChild(fallback);
                  }}
                />
                <div className="absolute inset-0 bg-primary-600 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t.projects.shanti.title}</h3>
              <p className="text-gray-600 mb-4">
                {t.projects.shanti.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">AI/ML</span>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">FinTech</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Dashboard</span>
              </div>
              <div className="flex gap-3">
                <a 
                  href="https://shanti-ai.netlify.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-4 py-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.projects.liveDemo}
                </a>
              </div>
            </div>

          </div>
          
          {/* Projects Summary */}
          <div className="mt-12 text-center">
            <div className="card max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold mb-4">{t.projects.highlights}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">4+</div>
                  <div className="text-sm text-gray-600">{t.projects.stats.projects}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">100%</div>
                  <div className="text-sm text-gray-600">{t.projects.stats.responsive}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{language === 'uk' ? 'Сучасний' : 'Modern'}</div>
                  <div className="text-sm text-gray-600">{t.projects.stats.techStack}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{language === 'uk' ? 'Живі' : 'Live'}</div>
                  <div className="text-sm text-gray-600">{t.projects.stats.deployments}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-white">
        <div className="container-max">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">{t.skills.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="card animate-slide-up">
              <h3 className="text-lg font-semibold mb-4 text-primary-600">{t.skills.frontend}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>React</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-20"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>TypeScript</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-18"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>JavaScript</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-22"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card animate-slide-up">
              <h3 className="text-lg font-semibold mb-4 text-primary-600">{t.skills.styling}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>CSS3</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-20"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tailwind CSS</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-18"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Responsive Design</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-22"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card animate-slide-up">
              <h3 className="text-lg font-semibold mb-4 text-primary-600">{t.skills.tools}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Git</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-18"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Next.js</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-16"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Node.js</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full w-14"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-white">
        <div className="container-max">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">{t.contact.title}</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="card animate-slide-up">
                <h3 className="text-xl font-semibold mb-6">{t.contact.info}</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary-600" />
                    <a href="mailto:bogdangembatyuk@gmail.com" className="text-gray-600 hover:text-primary-600 transition-colors">
                      bogdangembatyuk@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-primary-600" />
                    <a href="https://t.me/badan_badanowycz" className="text-gray-600 hover:text-primary-600 transition-colors">
                      @badan_badanowycz
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-primary-600" />
                    <a href="https://github.com/W1ntermann" className="text-gray-600 hover:text-primary-600 transition-colors">
                      github.com/W1ntermann
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="card animate-slide-up">
                <h3 className="text-xl font-semibold mb-6">{t.contact.workTogether}</h3>
                <p className="text-gray-600 mb-6">
                  {t.contact.workDescription}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="mailto:bogdangembatyuk@gmail.com" className="btn-primary flex-1 justify-center">
                    <Mail className="w-5 h-5" />
                    {t.contact.emailMe}
                  </a>
                  <a href="https://t.me/badan_badanowycz" className="btn-secondary justify-center sm:justify-start">
                    <ExternalLink className="w-5 h-5" />
                    {t.contact.telegram}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container-max">
          <div className="text-center">
            <p className="text-gray-400">
              {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
