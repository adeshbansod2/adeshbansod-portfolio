const SkillCard = ({ title, skills, theme }) => {
  return (
    <div
      className={`rounded-[32px] p-6 backdrop-blur-sm transition-all duration-500 ${
        theme === 'dark'
          ? 'bg-white/5 border border-white/10'
          : 'bg-white/40 border border-black/10'
      }`}
    >
      <h3 className="text-2xl font-bold mb-8">{title}</h3>

      <div className="space-y-6">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-2">
              <span className="font-medium">{skill.name}</span>
              <span
                className={`text-sm ${
                  theme === 'dark' ? 'text-white/60' : 'text-black/60'
                }`}
              >
                {skill.level}%
              </span>
            </div>

            <div
              className={`h-2 rounded-full overflow-hidden ${
                theme === 'dark' ? 'bg-white/5' : 'bg-black/5'
              }`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
