const MobileNav = ({ menuOpen, sections, active, theme, handleNavigation }) => {
  if (!menuOpen) return null;

  return (
    <div
      className={`lg:hidden relative z-[999] mx-4 mb-4 mt-3 rounded-2xl px-6 py-5 shadow-2xl border ${
        theme === 'dark'
          ? 'bg-white text-black border-gray-200'
          : 'bg-black text-white border-gray-800'
      }`}
    >
      <ul className="flex flex-col gap-4">
        {sections.map((section, index) => (
          <li key={index}>
            <a
              href={`#${section}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavigation(section, true);
              }}
              className={`capitalize block px-3 py-2 rounded-lg transition-all duration-300 ${
                active === section
                  ? theme === 'dark'
                    ? 'bg-black/10 text-black'
                    : 'bg-white/10 text-white'
                  : theme === 'dark'
                    ? 'text-black hover:bg-black/5'
                    : 'text-white hover:bg-white/10'
              }`}
            >
              {section}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MobileNav;
