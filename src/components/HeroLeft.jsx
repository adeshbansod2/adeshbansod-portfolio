const HeroLeft = ({ theme }) => {
  return (
    <div>
      {/* Badge */}
      <div
        className={`inline-flex items-center gap-3 px-5 py-1 rounded-full shadow-sm mt-10 mb-8 ${
          theme === 'dark'
            ? 'bg-black/30 border border-white/10'
            : 'bg-white/30 border border-black/10'
        }`}
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
        </span>

        <span
          className={`text-sm font-medium ${
            theme === 'dark' ? 'text-gray-200' : 'text-gray-700'
          }`}
        >
          Available for Freelance Projects
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-5xl md:text-7xl font-bold leading-tight">
        Hi, I&apos;m{' '}
        <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
          Adesh
        </span>
        <br />
        <span className="bg-gradient-to-r from-indigo-700 to-purple-600 bg-clip-text text-transparent">
          Bansod
        </span>
        <br />
        Software
        <br />
        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Developer
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 text-lg opacity-70 max-w-2xl leading-relaxed">
        I create digital experiences that combine creativity, technology, and
        innovation to help businesses stand out and grow.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">
        <button
          onClick={() => {
            window.history.pushState(null, '', '#projects');

            document.getElementById('projects')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
          className="px-7 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-105 transition"
        >
          View Projects
        </button>

        <button
          onClick={() => {
            window.history.pushState(null, '', '#contact');

            document.getElementById('contact')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
          className="px-7 py-3 rounded-full border border-gray-400/40 hover:scale-105 transition"
        >
          Hire Me
        </button>
      </div>
      <div>
        {/* Stats */}
        <div className="mt-16 flex items-center gap-8 md:gap-12">
          <div>
            <h3 className="text-4xl font-bold">0</h3>
            <p className="opacity-60">Months</p>
          </div>

          <div className="w-px h-12 bg-gray-500/30"></div>

          <div>
            <h3 className="text-4xl font-bold">0</h3>
            <p className="opacity-60">Projects</p>
          </div>

          <div className="w-px h-12 bg-gray-500/30"></div>

          <div>
            <h3 className="text-4xl font-bold">0</h3>
            <p className="opacity-60">Clients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroLeft;
