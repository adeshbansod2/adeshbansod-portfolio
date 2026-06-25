import { useState } from 'react';
import ProjectCard from './ProjectCards';

const Projects = ({ theme }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      category: 'Tech Stack (Eg. Frontend)',
      title: 'Project Title',
      description: 'Project Description.',
      tech: ['Technology', 'Technology', 'Technology'],
      gradient: 'from-blue-500 to-purple-600',
      showComingSoon: true,
      liveDemoLink: null,
      sourceLink: null,
    },
    {
      category: 'Tech Stack (Eg. AI)',
      title: 'Project Title',
      description: 'Project Description.',
      tech: ['Technology', 'Technology', 'Technology'],
      gradient: 'from-cyan-500 to-blue-600',
      showComingSoon: true,
      liveDemoLink: null,
      sourceLink: null,
    },
    {
      category: 'Tech Stack(eg. SaaS)',
      title: 'Project Title',
      description: 'Project Description.',
      tech: ['Technology', 'Technology', 'Technology'],
      gradient: 'from-purple-500 to-pink-500',
      showComingSoon: true,
      liveDemoLink: null,
      sourceLink: null,
    },
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="min-h-screen py-32 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto w-full">
        {/* Heading */}
        <div className="text-center mb-12">
          <div
            className={`inline-block px-4 py-1 rounded-full text-sm mb-6 ${
              theme === 'dark'
                ? 'bg-black/30 border border-white/10'
                : 'bg-white/30 border border-black/10'
            }`}
          >
            Featured Work
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Projects that{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              ship & scale
            </span>
            .
          </h2>

          <p
            className={`mt-6 text-lg ${
              theme === 'dark' ? 'text-white/60' : 'text-black/60'
            }`}
          >
            A selection of products and platforms I've designed, built, and
            shipped.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {['All', 'Frontend', 'Backend', 'Full Stack'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-6 py-2 rounded-full text-sm transition-all duration-300 ${
                activeFilter === tab
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : theme === 'dark'
                    ? 'bg-white/5 border border-white/10'
                    : 'bg-white/40 border border-black/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={index}
              theme={theme}
              category={project.category}
              title={project.title}
              description={project.description}
              tech={project.tech}
              gradient={project.gradient}
              showComingSoon={project.showComingSoon}
              liveDemoLink={project.liveDemoLink}
              sourceLink={project.sourceLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
