const ProjectCard = ({
  theme,
  category,
  title,
  description,
  tech,
  gradient,
  showComingSoon = false,
  liveDemoLink,
  sourceLink,
}) => {
  const cardClass =
    theme === 'dark'
      ? 'bg-white/5 border border-white/10 hover:border-blue-500/40'
      : 'bg-white/50 border border-black/10 hover:border-blue-500/30';

  const pillClass =
    theme === 'dark'
      ? 'bg-white/5 border border-white/10'
      : 'bg-white/50 border border-black/10';

  return (
    <div
      className={`rounded-[28px] overflow-hidden backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${cardClass}`}
    >
      {/* Preview Area */}
      <div className={`relative h-[220px] bg-gradient-to-br ${gradient}`}>
        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
          <span className="px-4 py-1 rounded-full text-xs bg-black/40 text-white">
            {category}
          </span>

          {showComingSoon && (
            <span className="px-4 py-1 rounded-full text-xs bg-black/40 text-white">
              Coming Soon
            </span>
          )}
        </div>

        {/* Center */}
        <div className="w-full h-full flex items-center justify-center text-white text-7xl">
          ✦
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-3">{title}</h3>

        <p
          className={`mb-6 ${
            theme === 'dark' ? 'text-white/60' : 'text-black/60'
          }`}
        >
          {description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((item) => (
            <span
              key={item}
              className={`px-3 py-1 rounded-full text-xs ${pillClass}`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex gap-6 pt-5 border-t border-white/10">
          {liveDemoLink && (
            <a
              href={liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-blue-500 transition-colors"
            >
              ↗ Live Demo
            </a>
          )}

          {sourceLink && (
            <a
              href={sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-purple-500 transition-colors"
            >
              &lt;/&gt; Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
