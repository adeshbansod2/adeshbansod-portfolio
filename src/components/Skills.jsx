import SkillCard from './SkillCard';

const Skills = ({ theme }) => {
  const tools = [
    { name: 'Git', level: 0 },
    { name: 'GitHub', level: 0 },
    { name: 'VS Code', level: 0 },
  ];

  const frontend = [
    { name: 'HTML5', level: 0 },
    { name: 'CSS3', level: 0 },
  ];

  return (
    <section id="skills" className="min-h-screen py-32 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto w-full">
        {/* Heading */}
        <div className="text-center mb-20">
          <div
            className={`inline-block px-4 py-1 rounded-full text-sm mb-6 ${
              theme === 'dark'
                ? 'bg-black/30 border border-white/10'
                : 'bg-white/30 border border-black/10'
            }`}
          >
            Tech Stack
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Tools I use to{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              ship fast
            </span>
            .
          </h2>

          <p
            className={`mt-6 max-w-3xl mx-auto text-lg ${
              theme === 'dark' ? 'text-white/60' : 'text-black/60'
            }`}
          >
            A modern, battle-tested stack for building scalable products
            end-to-end.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          <SkillCard title="Tools" skills={tools} theme={theme} />
          <SkillCard title="Frontend" skills={frontend} theme={theme} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
