import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, X, Menu, FileText } from 'lucide-react';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for active section tracking
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const openResume = () => {
    window.open('https://drive.google.com/file/d/16S0fMLFS2UmsIdBoaIdq6mGWp59PASyn/view?usp=sharing', '_blank', 'noopener,noreferrer');
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-50/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={() => scrollToSection('hero')} className="text-xl font-serif font-semibold hover:text-gray-600 transition-colors">
            SS
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 text-sm items-center">
            {['About', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`hover:text-gray-600 transition-all pb-1 ${
                  activeSection === item.toLowerCase()
                    ? 'text-gray-800 border-b-2 border-gray-700'
                    : 'text-gray-700 border-b-2 border-transparent'
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={openResume}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              <FileText size={16} />
              Get Resume
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-gray-700 hover:text-gray-600 transition-colors"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Sidebar */}
          <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 md:hidden transform transition-transform duration-300">
            <div className="flex flex-col h-full">
              {/* Close Button */}
              <div className="flex justify-end p-4">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-gray-600 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col px-4 gap-4">
                {['About', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-left text-base py-2 border-l-3 pl-3 transition-all ${
                      activeSection === item.toLowerCase()
                        ? 'text-gray-800 border-gray-700 font-semibold'
                        : 'text-gray-600 border-transparent hover:text-gray-800 hover:border-gray-400'
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={openResume}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors mt-4"
                >
                  <FileText size={16} />
                  Get Resume
                </button>
              </nav>
            </div>
          </div>
        </>
      )}

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl w-full">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Text Content */}
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                Sanchita Sharda
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                QA Engineer | Manual & Automation Testing | Quality Advocate
              </p>
              <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed">
                Ensuring Quality & Reliability. Passionate about delivering bug-free applications
                through comprehensive testing strategies and meticulous attention to detail.
              </p>
            </div>

            {/* Profile Image */}
            <div className="flex-shrink-0">
              <img
                src="/profile.jpg"
                alt="Sanchita Sharda"
                className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover shadow-lg border-4 border-gray-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 bg-white">
        <div className="max-w-4xl w-full">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">About Me</h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p className="text-base md:text-lg">
              Hello! I'm Sanchita Sharda, a dedicated QA Engineer specializing in comprehensive manual testing and automation strategies. With a keen eye for detail and a passion for quality, I ensure that applications meet the highest standards before reaching end users.
            </p>
            <p className="text-base md:text-lg">
              My expertise lies in executing thorough test cases, identifying edge cases, and documenting bugs with clear reproduction steps. I have hands-on experience with functional, regression, integration, and exploratory testing across web applications, mobile apps, and ERPs. I'm also building my automation testing skills using tools like Jest to improve test coverage and efficiency. I believe that quality assurance is not just about finding bugs... it's about ensuring a seamless user experience and delivering reliable, high-performance applications.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {['Manual Testing', 'Automation Testing', 'Jest', 'Selenium', 'API Testing', 'Regression Testing', 'Bug Tracking', 'Test Case Design', 'Agile/Scrum', 'JIRA'].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl w-full">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12">Experience</h2>
          <div className="space-y-12">
            {[
              {
                title: 'QA Engineer',
                company: 'Eravue',
                period: 'June 2025 - Present',
                location: 'Delhi, India',
                points: [
                  'Performed comprehensive testing of ERPs, web applications, and mobile apps across multiple platforms, executing functional, regression, and integration testing to ensure quality standards',
                  'Developed and executed detailed test cases and test plans, identifying and documenting bugs with clear reproduction steps using issue tracking tools',
                  'Collaborated with development teams in agile sprints to validate fixes, conduct smoke testing, and ensure seamless product releases',
                  'Implemented automated testing using Jest for unit and integration testing, improving test coverage and reducing manual testing effort'
                ]
              },
              {
                title: 'QA Engineer Intern',
                company: 'Rein Games Pvt. Ltd.',
                period: 'Oct 2024 - April 2025',
                location: 'Noida, India',
                points: [
                  'Conducted end-to-end testing of money-based gaming applications, ensuring gameplay mechanics, payment integrations, and user flows functioned correctly across different devices',
                  'Performed exploratory, functional, and usability testing to identify edge cases, UI inconsistencies, and performance bottlenecks in gaming environments',
                  'Validated game logic, transaction processing, and real-time multiplayer features while maintaining detailed test documentation and participating in agile development workflows'
                ]
              }
            ].map((job, idx) => (
              <div key={idx} className="border-l-2 border-gray-300 pl-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <span className="text-sm text-gray-500 mt-1 md:mt-0">{job.period}</span>
                </div>
                <p className="text-gray-700 font-medium mb-1">{job.company}</p>
                <p className="text-gray-500 text-sm mb-3 italic">{job.location}</p>
                <ul className="space-y-2">
                  {job.points.map((point, pointIdx) => (
                    <li key={pointIdx} className="text-gray-600 leading-relaxed flex">
                      <span className="mr-2">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20 bg-white">
        <div className="max-w-4xl w-full">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12">Testing Projects</h2>
          <div className="space-y-8">
            {[
              {
                title: 'Magic Rummy - Real-Time Gaming Application',
                description: 'Conducted comprehensive end-to-end testing of a real-time money-based rummy game, ensuring gameplay mechanics, payment integrations, transaction processing, and multiplayer functionality worked flawlessly across different devices and network conditions.',
                tech: ['Manual Testing', 'Functional Testing', 'Payment Integration Testing', 'Multiplayer Testing', 'Cross-Device Testing'],
                link: 'https://magic-rummy-cash-rummy-online.en.softonic.com/android'
              },
              {
                title: 'Daysfold - Habit Tracking Extension',
                description: 'Performed thorough end-to-end testing of a habit tracking Chrome extension with payment integration, validating user flows, data persistence, payment gateway functionality, and cross-browser compatibility to ensure a seamless user experience.',
                tech: ['E2E Testing', 'Payment Testing', 'Extension Testing', 'User Flow Validation', 'Browser Compatibility'],
                link: 'https://daysfold.com/'
              },
              {
                title: 'ERP System Testing',
                description: 'Executed comprehensive testing of Enterprise Resource Planning systems across multiple modules, performing functional, regression, and integration testing to ensure business processes, data flow, and system integrations met quality standards.',
                tech: ['ERP Testing', 'Regression Testing', 'Integration Testing', 'Test Case Design', 'Bug Documentation'],
                link: null
              }
            ].map((project, idx) => (
              <div key={idx} className="group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold group-hover:text-gray-700 transition-colors">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl w-full">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12">Education</h2>
          <div className="space-y-8">
            {[
              {
                degree: 'Bachelors Of Computer Applications (BCA)',
                institution: 'Jagan Institute of Management Studies, Rohini, Delhi, Affiliated to GGSIPU',
                period: '2022 - 2025',
                description: 'GPA: 8.99 | Rank holder: 3rd Sem. Focused on core practical coding subjects with emphasis on data structures. Relevant Coursework: Data Structures, Web Development, Database Management. Key Skills: Mathematics, Java, C++, DSA.'
              },
              {
                degree: 'Senior Secondary Education',
                institution: 'Sanatan Dharam Public School',
                period: '2019 - 2022',
                description: 'Developed strong analytical and critical thinking skills through comprehensive study of Science, Computer Science and Logical Reasoning. 10th: 95.75% | 12th: 91% | Subject: Science (PCM + CS). Key Skills: Mathematics, Physics, Computer Science, Python.'
              }
            ].map((edu, idx) => (
              <div key={idx} className="border-l-2 border-gray-300 pl-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-xl font-semibold">{edu.degree}</h3>
                  <span className="text-sm text-gray-500 mt-1 md:mt-0">{edu.period}</span>
                </div>
                <p className="text-gray-700 font-medium mb-3">{edu.institution}</p>
                <p className="text-gray-600 leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20 bg-white">
        <div className="max-w-4xl w-full">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Get In Touch</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl">
            I'm always open to new opportunities and interesting projects.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-gray-700 hover:text-gray-600 transition-colors">
              <Mail size={24} />
              <a href="mailto:sanchitas1607@gmail.com" className="text-lg">sanchitas1607@gmail.com</a>
            </div>
            <div className="flex items-center gap-4 text-gray-700 hover:text-gray-600 transition-colors">
              <Linkedin size={24} />
              <a href="https://www.linkedin.com/in/sanchitasharda/" target="_blank" rel="noopener noreferrer" className="text-lg">
                linkedin.com/in/sanchita-sharda
              </a>
            </div>
            <div className="flex items-center gap-4 text-gray-700 hover:text-gray-600 transition-colors">
              <Github size={24} />
              <a href="https://github.com/Sanchitasharda" target="_blank" rel="noopener noreferrer" className="text-lg">
                github.com/Sanchitasharda
              </a>
            </div>
            <div className="flex items-center gap-4 text-gray-700 hover:text-gray-600 transition-colors">
              <X size={24} />
              <a href="https://x.com/growwithsanch" target="_blank" rel="noopener noreferrer" className="text-lg">
                x.com/growwithsanch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-300 py-8 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2026 Sanchita Sharda. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}