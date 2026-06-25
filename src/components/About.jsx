import profileImage from './assets/portfolio_profile.png';

const About = ({ theme }) => {
  return (
    <section id="about" className="min-h-screen py-32 px-6 lg:px-12">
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
            About
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
            Building{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Software
            </span>{' '}
            That Solves <br />
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Business Problems.
            </span>
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="flex justify-center lg:-mt-72">
            <div
              className={`relative w-full max-w-[420px] h-[420px] rounded-[32px] backdrop-blur-sm transition-all duration-500 ${
                theme === 'dark'
                  ? 'bg-white/5 border border-white/10'
                  : 'bg-white/40 border border-black/10'
              }`}
            >
              {/* Profile Image */}
              <div className="w-full h-full flex items-center justify-center p-8">
                <img
                  src={profileImage}
                  alt="Adesh"
                  className="w-80 h-80 rounded-[32px] object-contain"
                />
              </div>

              {/* Status Badge */}
              <div
                className={`absolute bottom-5 -right-14 px-5 py-3 rounded-2xl shadow-lg ${
                  theme === 'dark'
                    ? 'bg-black/90 border border-white/10'
                    : 'bg-white/90 border border-black/10'
                }`}
              >
                <p className="text-xs opacity-60 mb-1">Currently</p>

                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium">
                    Available - Remote
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <p
              className={`leading-relaxed ${
                theme === 'dark' ? 'text-white/70' : 'text-black/60'
              }`}
            >
              I’m a freelance software developer focused on building modern,
              reliable, and user-friendly digital solutions. I enjoy turning
              ideas into real, working products that help businesses and
              individuals solve practical problems and grow online.
            </p>

            <p
              className={`leading-relaxed ${
                theme === 'dark' ? 'text-white/70' : 'text-black/60'
              }`}
            >
              My passion lies in creating real-world applications that are
              simple, efficient, and easy to use. Whether it’s a business
              platform, a startup MVP, or a custom solution, I focus on
              understanding the goal behind the product and delivering something
              that truly fits the need.
            </p>

            <p
              className={`leading-relaxed ${
                theme === 'dark' ? 'text-white/70' : 'text-black/60'
              }`}
            >
              I care deeply about clean design, smooth performance, and great
              user experience. Every project I work on is built with attention
              to detail, ensuring it works well across devices and feels
              effortless to use.
            </p>

            <p
              className={`leading-relaxed ${
                theme === 'dark' ? 'text-white/70' : 'text-black/60'
              }`}
            >
              I’ve collaborated with startups, small businesses, and individual
              clients to help them bring their ideas to life and strengthen
              their digital presence.
            </p>

            <p
              className={`leading-relaxed ${
                theme === 'dark' ? 'text-white/70' : 'text-black/60'
              }`}
            >
              If you’re looking for someone who can transform your idea into a
              well-built software solution, let’s connect and build something
              impactful together.
            </p>
            {/* Tech Pills */}
            <div className="flex flex-wrap gap-3 pt-2">
              {['HTML', 'CSS', 'JavaScript'].map((tech) => (
                <span
                  key={tech}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-500 ${
                    theme === 'dark'
                      ? 'bg-black/40 border border-white/10 text-white/70'
                      : 'bg-white/40 border border-black/10 text-black/60'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              {[
                ['0', 'YEARS EXPERIENCE'],
                ['0', 'PROJECTS COMPLETED'],
                ['0', 'HAPPY CLIENTS'],
                ['0', 'CODING HOURS'],
              ].map(([number, label]) => (
                <div
                  key={label}
                  className={`rounded-3xl p-6 text-center transition-all duration-500 ${
                    theme === 'dark'
                      ? 'bg-black/40 border border-white/10'
                      : 'bg-white/40 border border-black/10'
                  }`}
                >
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                    {number}
                  </h3>

                  <p
                    className={`text-xs mt-3 leading-relaxed ${
                      theme === 'dark' ? 'text-white/50' : 'text-black/50'
                    }`}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
