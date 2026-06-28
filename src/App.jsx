import React, { useState } from 'react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const projects = [
    {
      title: 'AI Code Generator',
      description: 'Generate production-ready code with AI. Describe what you want and AI generates clean code with unit tests. Powered by Ollama and Mistral model.',
      tech: ['React', 'Node.js', 'Ollama', 'Mistral', 'Tailwind'],
      links: { demo: '#', github: 'https://github.com/Praveen7805/ai-code-generator' },
      highlights: ['AI-Powered Generation', 'Auto Test Creation', '4-5 Min Generation']
    },
    {
      title: 'Breast Cancer Predictor',
      description: 'ML-powered predictive model using Logistic Regression. Analyzes medical data to predict cancer diagnosis with 85%+ accuracy. Built with Python, scikit-learn, and Streamlit.',
      tech: ['Python', 'scikit-learn', 'Streamlit', 'pandas'],
      links: { demo: 'https://cancerpredictor-shu3cvwpsxpufi2svwvkx8.streamlit.app/', github: '#' },
      highlights: ['85%+ Accuracy', 'Real Medical Data', 'Live Demo']
    },
    {
      title: 'RAG Knowledge Assistant',
      description: 'AI-powered document Q&A system using Retrieval-Augmented Generation. Upload documents and ask intelligent questions. Uses Ollama for local AI inference.',
      tech: ['React', 'Node.js', 'Ollama', 'RAG Pipeline'],
      links: { demo: '#', github: 'https://github.com/Praveen7805/rag-knowledge-assistant' },
      highlights: ['RAG Architecture', 'Free AI', 'Local Inference']
    },
    {
      title: 'Code Snippet Manager',
      description: 'Full-stack CRUD application for managing and organizing code snippets. Search, tag, and categorize your code. Features copy-to-clipboard and persistent storage.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      links: { demo: 'https://snippet-manager-frontend.vercel.app/', github: '#' },
      highlights: ['Full-Stack', 'Database Integration', 'Production Ready']
    },
    {
      title: 'GitHub Analytics Dashboard',
      description: 'Real-time analytics dashboard displaying GitHub profile statistics, language breakdown, and top repositories. Fetches live data from GitHub API.',
      tech: ['React', 'GitHub API', 'Recharts', 'Tailwind'],
      links: { demo: 'https://github-analytics-final-codeof-praveen.vercel.app/', github: '#' },
      highlights: ['Data Visualization', 'API Integration', 'Live Data']
    }
  ];

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">PM</div>

          <div className="hidden md:flex gap-8">
            {['about', 'projects', 'skills', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="capitalize hover:text-blue-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700 p-4 flex flex-col gap-4">
            {['about', 'projects', 'skills', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="capitalize hover:text-blue-400 transition-colors text-left"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="text-center max-w-3xl">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-1">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-4xl font-bold">
                PM
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Praveen Marimuthu</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-8">
            Full-Stack Developer | AI Enthusiast | ML Explorer
          </p>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            Building intelligent applications with modern tech. Experienced in full-stack development, machine learning, and AI integration. IT Graduate from Sri Sairam Engineering College.
          </p>
          <div className="flex gap-4 justify-center mb-12 flex-wrap">
            <a href="https://github.com/Praveen7805" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/praveen-marimuthuu-99b7551b8" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500/10 font-medium transition-colors">
              LinkedIn
            </a>
            <a href="mailto:praveenmarimuthu2005@gmail.com" className="px-8 py-3 border border-purple-500 text-purple-400 rounded-lg hover:bg-purple-500/10 font-medium transition-colors">
              Email
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                I'm an IT graduate passionate about building intelligent systems. With hands-on experience in full-stack development, machine learning, and AI integration, I love creating solutions that solve real problems.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Currently exploring AI/LLM integration and working on projects that combine frontend excellence with backend robustness. Always learning, always building.
              </p>
            </div>
            <div className="bg-slate-900 p-8 rounded-lg border border-slate-700">
              <h3 className="text-xl font-bold mb-4 text-blue-400">Quick Facts</h3>
              <ul className="space-y-3 text-slate-300">
                <li>📍 Chennai, India</li>
                <li>🎓 B.Tech IT (2022-2026) - CGPA: 7.91</li>
                <li>💼 2 Internships Completed</li>
                <li>🔨 Full-Stack Developer</li>
                <li>🧠 ML & AI Enthusiast</li>
                <li>⚡ React, Node.js, Python</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Featured Projects</h2>
          <div className="space-y-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-800 p-8 rounded-lg border border-slate-700 hover:border-blue-500 hover:shadow-lg transition-all">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">{project.title}</h3>
                <p className="text-slate-300 mb-4 text-lg">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mb-6">
                  <p className="text-sm text-slate-400 mb-2">Highlights:</p>
                  <ul className="space-y-2">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="text-slate-300 flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4 flex-wrap">
                  {project.links.demo !== '#' && (
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors">
                      Live Demo →
                    </a>
                  )}
                  {project.links.github !== '#' && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="px-6 py-2 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500/10 font-medium transition-colors">
                      GitHub Code
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Frontend',
                skills: ['React.js', 'Flutter', 'Tailwind CSS', 'JavaScript', 'Responsive Design']
              },
              {
                title: 'Backend',
                skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Firebase']
              },
              {
                title: 'AI & Data',
                skills: ['Python', 'scikit-learn', 'Pandas', 'Streamlit', 'Machine Learning']
              }
            ].map((category, idx) => (
              <div key={idx} className="bg-slate-900 p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold mb-4 text-blue-400">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="text-slate-300 flex items-center">
                      <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Let's Connect</h2>
          <p className="text-xl text-slate-400 mb-12">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="mailto:praveenmarimuthu2005@gmail.com" className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-bold transition-colors">
              📧 Email Me
            </a>
            <a href="https://github.com/Praveen7805" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500/10 font-bold transition-colors">
              💻 GitHub Profile
            </a>
            <a href="https://www.linkedin.com/in/praveen-marimuthuu-99b7551b8" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-purple-500 text-purple-400 rounded-lg hover:bg-purple-500/10 font-bold transition-colors">
              💼 LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-slate-500">
          <p>© 2026 Praveen Marimuthu. Built with React + Tailwind CSS.</p>
          <p className="mt-2 text-sm">Exploring AI • Building Products • Growing Every Day</p>
        </div>
      </footer>
    </div>
  );
}