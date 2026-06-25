const Footer = ({ theme }) => {
  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <footer className="px-6 lg:px-12 pt-20 pb-10">
      <div className="max-w-6xl mx-auto">
        {/* Gradient Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500 to-via-purple-700 mb-12 opacity-70"></div>

        {/* Main Footer */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
              AB
            </div>

            <p
              className={`text-sm ${
                theme === 'dark' ? 'text-white/70' : 'text-black/55'
              }`}
            >
              Adesh Bansod · Software Developer
            </p>
          </div>

          {/* Right Links */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`text-sm transition-all duration-300 hover:text-blue-500 ${
                  theme === 'dark' ? 'text-white/60' : 'text-black/50'
                }`}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 text-center">
          <p
            className={`text-xs ${
              theme === 'dark' ? 'text-white/40' : 'text-black/40'
            }`}
          >
            © 2026 Adesh Bansod. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
