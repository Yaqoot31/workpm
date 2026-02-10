import { useEffect, useRef, useState } from 'react';
import './App.css';
import { 
  Menu, X, ChevronRight, Briefcase, Code, Bug, Settings, 
  MessageSquare, Linkedin, Mail, Phone, ArrowRight, 
  CheckCircle, Terminal
} from 'lucide-react';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Work', id: 'hero' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Tools', id: 'tools' },
    { label: 'AI & Problem Solving', id: 'ai' },
    { label: 'Interview Prep', id: 'interview' },
    { label: 'Linux', id: 'linux' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#F4F4F2]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          <button onClick={() => scrollToSection('hero')} className="font-display font-bold text-lg tracking-tight text-[#111111]">
            YAQOOT NAWAB
          </button>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#D13B3B] transition-colors"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hidden sm:block px-4 py-2 bg-[#111111] text-white text-sm font-medium hover:bg-[#D13B3B] transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu */}
      <div className={`fixed inset-0 z-[100] bg-[#111111] transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="w-full h-full flex flex-col">
          <div className="flex items-center justify-between px-6 lg:px-12 py-4">
            <span className="font-display font-bold text-lg text-white">YAQOOT NAWAB</span>
            <button onClick={() => setMenuOpen(false)} className="text-white hover:text-[#D13B3B] transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center px-6 lg:px-24">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-white text-3xl lg:text-5xl font-display font-bold py-4 hover:text-[#D13B3B] transition-colors border-b border-white/10"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// Hero Section
function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen bg-[#F4F4F2] overflow-hidden">
      {/* Red corner block */}
      <div className="absolute top-0 right-0 w-[18vw] h-[22vh] red-block animate-slide-down" />
      
      <div className="w-full min-h-screen flex flex-col lg:flex-row">
        {/* Left Photo Panel */}
        <div className="relative w-full lg:w-[52vw] h-[50vh] lg:h-screen">
          <img 
            src="/images/hero_portrait.jpg" 
            alt="Yaqoot Nawab" 
            className="w-full h-full object-cover img-monochrome"
          />
          {/* Red overlay block */}
          <div className="absolute left-[6vw] top-[18vh] w-[22vw] h-[18vh] red-block hidden lg:block animate-scale-in delay-200" />
        </div>
        
        {/* Right Content Panel */}
        <div className="relative w-full lg:w-[48vw] flex flex-col justify-center px-6 lg:px-12 py-12 lg:py-0">
          <div className="max-w-xl">
            <h1 className="font-display font-black text-4xl lg:text-6xl xl:text-7xl text-[#111111] uppercase leading-[0.92] tracking-tight animate-fade-in-up">
              YAQOOT<br />NAWAB
            </h1>
            
            <p className="mt-6 text-lg lg:text-xl text-[#6F6F6F] font-medium animate-fade-in-up delay-200">
              IT Project Manager · Frontend · QA · Team Leadership
            </p>
            
            <p className="mt-4 text-xl lg:text-2xl text-[#D13B3B] font-semibold animate-fade-in-up delay-300">
              "People judge you by your skills, not by degrees."
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
              <button 
                onClick={() => scrollToSection('skills')}
                className="btn-primary flex items-center justify-center gap-2"
              >
                Explore Work
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="btn-outline flex items-center justify-center gap-2"
              >
                Start a Project
              </button>
            </div>
            
            <p className="mt-12 font-mono text-xs text-[#6F6F6F] uppercase tracking-[0.14em] animate-fade-in-up delay-500">
              Based in Pakistan · Available Worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Philosophy Section
function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-[#F4F4F2] flex items-center py-20">
      {/* Top red band */}
      <div className="absolute top-0 left-0 right-0 h-[10vh] red-block" />
      
      {/* Right red block */}
      <div className={`absolute right-0 top-[56vh] w-[18vw] h-[30vh] red-block transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`} />
      
      <div className="w-full px-6 lg:px-24">
        <h2 className={`font-display font-black text-3xl lg:text-5xl xl:text-6xl text-[#111111] uppercase leading-[1.0] max-w-5xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
          People judge you by your skills, problem-solving, and execution not by degrees or certifications.
        </h2>
        
        <p className={`mt-12 text-lg lg:text-xl text-[#6F6F6F] max-w-2xl transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          I lead cross-functional teams, ship quality software, and keep communication clearso projects finish on time without burning people out.
        </p>
        
        <button 
          onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })}
          className={`mt-10 inline-flex items-center gap-2 text-[#D13B3B] font-semibold hover:gap-4 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          See how I work
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

// Skills Section
function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      title: 'Project Management',
      icon: Briefcase,
      items: ['Agile & Scrum fundamentals', 'Sprint planning & backlog grooming', 'Stakeholder communication', 'Risk & scope control', 'Cross-functional team leadership']
    },
    {
      title: 'Frontend Development',
      icon: Code,
      items: ['HTML, CSS, JavaScript', 'Responsive design principles', 'Performance optimization', 'UI/UX collaboration', 'Browser compatibility']
    },
    {
      title: 'SQA & Testing',
      icon: Bug,
      items: ['Manual testing expertise', 'Test cases & scenarios', 'Regression & UAT coordination', 'Bug tracking & reporting', 'Acceptance criteria definition']
    },
    {
      title: 'Automation & Tools',
      icon: Settings,
      items: ['Automation testing strategy', 'Logical test design', 'CI/CD awareness', 'Tool-agnostic approach', 'Quality process implementation']
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 bg-[#F4F4F2]">
      <div className="w-full px-6 lg:px-24">
        {/* Header */}
        <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111111] uppercase">
            Skills & Expertise
          </h2>
          <p className="mt-4 text-lg text-[#6F6F6F] max-w-xl">
            A practical mix of delivery, development, and quality built across real projects, not just courses.
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={skill.title}
              className={`skill-card bg-white/60 backdrop-blur-sm transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <skill.icon className="w-6 h-6 text-[#D13B3B]" />
                <h3 className="font-display font-bold text-xl text-[#111111] uppercase">{skill.title}</h3>
              </div>
              <ul className="space-y-3">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#6F6F6F]">
                    <span className="w-1.5 h-1.5 bg-[#D13B3B] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom red band */}
      <div className="absolute bottom-0 left-0 right-0 h-[10vh] red-block" />
    </section>
  );
}

// Experience Section
function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      period: '2021 – PRESENT',
      role: 'IT Project Manager / Frontend Lead',
      description: 'Delivered 12+ products; reduced regression rate by 40% through structured QA processes and clear communication.'
    },
    {
      period: '2018 – 2021',
      role: 'Software QA & Automation',
      description: 'Built comprehensive test suites; cut release-cycle defects by ~30% with systematic testing approaches.'
    },
    {
      period: '2016 – 2018',
      role: 'Support & Networking',
      description: 'Managed environments, deployments, and access control; developed strong foundation in system infrastructure.'
    }
  ];

  const metrics = [
    { value: '12+', label: 'Products Delivered' },
    { value: '40%', label: 'Regression Reduction' },
    { value: '8+', label: 'Technologies' }
  ];

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 bg-[#F4F4F2]">
      {/* Right red block */}
      <div className={`absolute right-0 top-[8vh] w-[18vw] h-[28vh] red-block transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`} />
      
      <div className="w-full px-6 lg:px-24">
        <h2 className={`font-display font-black text-4xl lg:text-5xl text-[#111111] uppercase mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Experience
        </h2>
        
        {/* Timeline */}
        <div className="relative max-w-3xl">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className={`timeline-item transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              <span className="font-mono text-sm text-[#D13B3B] tracking-wider">{exp.period}</span>
              <h3 className="font-display font-bold text-xl text-[#111111] mt-2">{exp.role}</h3>
              <p className="text-[#6F6F6F] mt-2 max-w-lg">{exp.description}</p>
            </div>
          ))}
        </div>
        
        {/* Metrics */}
        <div className={`mt-20 grid grid-cols-3 gap-8 max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '800ms' }}>
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="font-display font-black text-4xl lg:text-5xl text-[#111111]">{metric.value}</div>
              <div className="mt-2 text-sm text-[#6F6F6F] uppercase tracking-wider">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tools Section
function ToolsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const tools = [
    {
      name: 'JIRA',
      description: 'Projects · Backlog · Sprints · Bug tracking',
      details: [
        'Create and configure projects with proper workflows',
        'Manage backlog with prioritization and estimation',
        'Plan and execute sprints with clear timelines',
        'Track bugs from discovery to resolution'
      ]
    },
    {
      name: 'Azure DevOps',
      description: 'Boards · Repos · Pipelines · Releases',
      details: [
        'Boards overview for work item tracking',
        'Repository management and version control',
        'Pipeline configuration for CI/CD',
        'Release flow and deployment management'
      ]
    },
    {
      name: 'Other Tools',
      description: 'Trello · ClickUp · Notion · Slack',
      details: [
        'Trello for simple project visualization',
        'ClickUp for all-in-one team management',
        'Notion for documentation and knowledge base',
        'Slack for real-time team communication'
      ]
    }
  ];

  const methods = [
    { title: 'Requirement Clarification', desc: 'Turn vague asks into acceptance criteria.' },
    { title: 'Sprint Planning', desc: 'Scope, owners, risks, and a realistic Definition of Done.' },
    { title: 'Risk & Blocker Management', desc: 'Early flags, clear escalations, and mitigation plans.' },
    { title: 'UAT & Release Coordination', desc: 'Checklists, sign-offs, and smooth handoffs.' }
  ];

  return (
    <section id="tools" ref={sectionRef} className="relative py-24 bg-[#F4F4F2]">
      {/* Top red band */}
      <div className="absolute top-0 left-0 right-0 h-[10vh] red-block" />
      
      <div className="w-full px-6 lg:px-24">
        <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111111] uppercase">
            Tools & Methods
          </h2>
          <p className="mt-4 text-lg text-[#6F6F6F] max-w-xl">
            Step-by-step guides and the stack I use to keep delivery predictable.
          </p>
        </div>
        
        {/* Tool Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tools.map((tool, index) => (
            <div 
              key={tool.name}
              className={`bg-white/60 backdrop-blur-sm p-6 border-t-2 border-[#111111]/20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <h3 className="font-display font-bold text-xl text-[#111111] uppercase mb-2">{tool.name}</h3>
              <p className="text-sm text-[#6F6F6F] mb-4">{tool.description}</p>
              <ul className="space-y-2">
                {tool.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#6F6F6F]">
                    <ChevronRight className="w-4 h-4 text-[#D13B3B] flex-shrink-0 mt-0.5" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Methods */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: '600ms' }}>
          {methods.map((method, index) => (
            <div key={index} className="p-4 border-l-2 border-[#D13B3B]">
              <h4 className="font-display font-bold text-lg text-[#111111]">{method.title}</h4>
              <p className="mt-2 text-sm text-[#6F6F6F]">{method.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// AI Section
function AISection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const aiPoints = [
    'Requirement clarification with AI assistance',
    'Risk analysis and decision support',
    'Test case generation and review',
    'Clean, maintainable implementation'
  ];

  return (
    <section id="ai" ref={sectionRef} className="relative py-24 bg-[#F4F4F2]">
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Photo Panel */}
        <div className={`relative w-full lg:w-[44vw] h-[50vh] lg:min-h-[600px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <img 
            src="/images/workspace_tech.jpg" 
            alt="Workspace" 
            className="w-full h-full object-cover img-monochrome"
          />
          {/* Red overlay block */}
          <div className="absolute left-[6vw] top-[18vh] w-[18vw] h-[22vh] red-block hidden lg:block" />
        </div>
        
        {/* Right Content Panel */}
        <div className="w-full lg:w-[56vw] flex flex-col justify-center px-6 lg:px-16 py-12 lg:py-0">
          <h2 className={`font-display font-black text-4xl lg:text-5xl text-[#111111] uppercase mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
            AI & Problem Solving
          </h2>
          
          <p className={`text-lg text-[#6F6F6F] mb-8 max-w-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '300ms' }}>
            I use AI to speed up thinking, not to replace it. The real value is in asking better questions, breaking problems into steps, and validating before building.
          </p>
          
          <ul className="space-y-4 mb-10">
            {aiPoints.map((point, index) => (
              <li 
                key={index}
                className={`flex items-center gap-3 text-[#111111] transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${(index + 4) * 100}ms` }}
              >
                <CheckCircle className="w-5 h-5 text-[#D13B3B]" />
                {point}
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className={`inline-flex items-center gap-2 text-[#D13B3B] font-semibold hover:gap-4 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '800ms' }}
          >
            Ask me anything
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Interview Section
function InterviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    'Project Management',
    'Frontend Development',
    'SQA & Testing',
    'Automation & QA',
    'Communication'
  ];

  const questions = [
    // Project Management
    [
      { q: 'How do you handle scope creep mid-sprint?', a: 'Document the change, assess impact, propose options, and get a clear go/no-go decision.' },
      { q: 'What is your approach to risk management?', a: 'Identify early, categorize by impact/probability, create mitigation plans, and communicate proactively.' },
      { q: 'How do you keep stakeholders informed?', a: 'Regular updates, transparent dashboards, and clear escalation paths for blockers.' },
      { q: 'How do you handle team conflicts?', a: 'Address privately first, understand both perspectives, find common ground, and document agreements.' },
      { q: 'What makes a sprint successful?', a: 'Clear goals, realistic commitments, daily alignment, and a working demo at the end.' }
    ],
    // Frontend Development
    [
      { q: 'How do you ensure responsive design?', a: 'Mobile-first approach, flexible grids, thorough testing across devices and breakpoints.' },
      { q: 'What is your approach to performance optimization?', a: 'Measure first, optimize critical rendering path, lazy load non-essential resources.' },
      { q: 'How do you handle browser compatibility?', a: 'Feature detection, progressive enhancement, and targeted testing on key browsers.' },
      { q: 'What is your collaboration process with designers?', a: 'Early involvement, design system adherence, and regular feedback loops.' },
      { q: 'How do you maintain code quality?', a: 'Consistent patterns, code reviews, automated testing, and documentation.' }
    ],
    // SQA & Testing
    [
      { q: 'What is your testing process?', a: 'Understand requirements, create test cases, execute systematically, report clearly.' },
      { q: 'How do you prioritize test cases?', a: 'Risk-based approach: critical paths first, then edge cases and regression suites.' },
      { q: 'What makes a good bug report?', a: 'Clear steps, expected vs actual behavior, environment details, and severity assessment.' },
      { q: 'How do you handle UAT coordination?', a: 'Prepare test scenarios, guide users, collect feedback, and track issues to resolution.' },
      { q: 'What is regression testing strategy?', a: 'Automate critical paths, maintain test suites, execute before each release.' }
    ],
    // Automation & QA
    [
      { q: 'When should you automate tests?', a: 'Stable features, repetitive tasks, critical paths never flaky or frequently changing areas.' },
      { q: 'What is your automation approach?', a: 'Start with smoke tests, expand to regression, maintain clean, readable test code.' },
      { q: 'How do you handle test maintenance?', a: 'Regular reviews, update selectors, refactor for clarity, remove obsolete tests.' },
      { q: 'What metrics do you track?', a: 'Coverage, pass/fail rates, execution time, and defect detection effectiveness.' },
      { q: 'How do you integrate automation in CI/CD?', a: 'Trigger on commits, parallel execution, clear reporting, and failure notifications.' }
    ],
    // Communication
    [
      { q: 'How do you communicate delays?', a: 'Early notification, root cause explanation, revised timeline, and mitigation steps.' },
      { q: 'How do you manage client expectations?', a: 'Clear scope definition, regular updates, and transparent about constraints.' },
      { q: 'What is your escalation process?', a: 'Attempt resolution first, document attempts, escalate with context and options.' },
      { q: 'How do you run effective meetings?', a: 'Clear agenda, time-bound discussion, action items, and follow-up documentation.' },
      { q: 'How do you handle difficult conversations?', a: 'Stay factual, focus on issues not people, propose solutions, and document outcomes.' }
    ]
  ];

  return (
    <section id="interview" ref={sectionRef} className="relative py-24 bg-[#F4F4F2]">
      {/* Right red block */}
      <div className={`absolute right-0 top-[10vh] w-[18vw] h-[28vh] red-block transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`} />
      
      <div className="w-full px-6 lg:px-24">
        <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111111] uppercase">
            Interview Prep
          </h2>
          <p className="mt-4 text-lg text-[#6F6F6F] max-w-xl">
            Five strong questions per area and how I approach them.
          </p>
        </div>
        
        {/* Tabs */}
        <div className={`flex flex-wrap gap-2 mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
          {categories.map((cat, index) => (
            <button
              key={cat}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-2 text-sm font-medium transition-all ${activeTab === index ? 'tab-active' : 'tab-inactive border border-[#111111]/30'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {/* Q&A List */}
        <div className="space-y-6">
          {questions[activeTab].map((qa, index) => (
            <div 
              key={index}
              className={`p-6 bg-white/60 backdrop-blur-sm border-l-4 border-[#D13B3B] transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <h4 className="font-display font-bold text-lg text-[#111111] mb-2">Q: {qa.q}</h4>
              <p className="text-[#6F6F6F]">A: {qa.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Linux Section
function LinuxSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const linuxBenefits = [
    { title: 'Complete Control', desc: 'Full access to system processes, configurations, and underlying mechanics.' },
    { title: 'Better Understanding', desc: 'Learn how operating systems actually work processes, permissions, file systems.' },
    { title: 'Development-Friendly', desc: 'Native support for most development tools, containers, and server environments.' },
    { title: 'Performance', desc: 'Lightweight, efficient resource usage, and optimized for development workflows.' },
    { title: 'Security', desc: 'Granular permission system, open-source transparency, and strong community patches.' },
    { title: 'Industry Standard', desc: 'Most servers run Linux understanding it is essential for modern IT professionals.' }
  ];

  return (
    <section id="linux" ref={sectionRef} className="relative py-24 bg-[#F4F4F2]">
      <div className="w-full px-6 lg:px-24">
        <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111111] uppercase">
            Why Linux
          </h2>
          <p className="mt-4 text-lg text-[#6F6F6F] max-w-2xl">
            Linux is best for practice and real learning. Here's why professionals prefer it.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {linuxBenefits.map((benefit, index) => (
            <div 
              key={index}
              className={`p-6 bg-white/60 backdrop-blur-sm border-t-2 border-[#111111]/20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <Terminal className="w-6 h-6 text-[#D13B3B] mb-4" />
              <h3 className="font-display font-bold text-lg text-[#111111] mb-2">{benefit.title}</h3>
              <p className="text-[#6F6F6F] text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
        
        <div className={`mt-12 p-6 bg-[#111111] text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '700ms' }}>
          <p className="text-lg">
            <span className="text-[#D13B3B] font-bold">Note:</span> This is not about which OS is "better." Windows and macOS are excellent for their use cases. 
            Linux simply offers a unique environment for understanding systems at a deeper level something every IT professional benefits from.
          </p>
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hi Yaqoot, I found your website and want to connect.');
    window.open(`https://wa.me/923126406045?text=${message}`, '_blank');
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 bg-[#111111] text-white">
      {/* Top red band */}
      <div className="absolute top-0 left-0 right-0 h-[10vh] red-block" />
      
      <div className="w-full px-6 lg:px-24">
        <h2 className={`font-display font-black text-4xl lg:text-5xl xl:text-6xl uppercase mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Let's Build Something That Ships.
        </h2>
        
        <p className={`text-lg text-[#6F6F6F] mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
          Tell me what you're building. I'll reply within 24 hours.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '300ms' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input bg-transparent border-2 border-white/30 text-white placeholder:text-white/50 focus:border-[#D13B3B]"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input bg-transparent border-2 border-white/30 text-white placeholder:text-white/50 focus:border-[#D13B3B]"
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="Message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-input bg-transparent border-2 border-white/30 text-white placeholder:text-white/50 focus:border-[#D13B3B] resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-[#D13B3B] text-white font-medium hover:bg-[#b83232] transition-colors"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
            <div>
              <h3 className="font-display font-bold text-xl uppercase mb-4">Direct Contact</h3>
              <button
                onClick={openWhatsApp}
                className="flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white font-medium hover:bg-[#128C7E] transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-xl uppercase mb-4">Social</h3>
              <div className="space-y-3">
                <a 
                  href="https://linkedin.com/in/yaqootnawab" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/80 hover:text-[#D13B3B] transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn: Yaqoot Nawab
                </a>
                <a 
                  href="mailto:yaqoot.nawab@example.com"
                  className="flex items-center gap-3 text-white/80 hover:text-[#D13B3B] transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  coders31official@gmail.com
                </a>
                <div className="flex items-center gap-3 text-white/80">
                  <Phone className="w-5 h-5" />
                  +92 312 6406045
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-xl uppercase mb-4">Availability</h3>
              <p className="text-white/60">
                Based in Pakistan · Available for remote work worldwide<br />
                Response time: Within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// WhatsApp Float Button
function WhatsAppFloat() {
  const openWhatsApp = () => {
    const message = encodeURIComponent('Hi Yaqoot, I found your website and want to connect.');
    window.open(`https://wa.me/923126406045?text=${message}`, '_blank');
  };

  return (
    <button onClick={openWhatsApp} className="whatsapp-float">
      <MessageSquare className="w-7 h-7 text-white" />
    </button>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#111111] text-white py-8 border-t border-white/10">
      <div className="w-full px-6 lg:px-24 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} Yaqoot Nawab. All rights reserved.
        </p>
        <p className="font-mono text-xs text-white/40 uppercase tracking-wider">
          Skills over degrees
        </p>
      </div>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <PhilosophySection />
        <SkillsSection />
        <ExperienceSection />
        <ToolsSection />
        <AISection />
        <InterviewSection />
        <LinuxSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* WhatsApp Float */}
      <WhatsAppFloat />
    </div>
  );
}

export default App;
