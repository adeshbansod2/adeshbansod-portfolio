const DesktopNav = ({ sections, active, theme, handleNavigation }) => {
  return (
    <ul className="hidden lg:flex items-center gap-2 text-sm font-medium">
      {sections.map((section, index) => (
        <li key={index}>
          <a
            href={`#${section}`}
            onClick={(e) => {
              e.preventDefault();
              handleNavigation(section);
            }}
            className={`capitalize px-3 py-2 rounded-full transition-all duration-300 ${
              active === section
                ? theme === 'dark'
                  ? 'bg-white/10 text-white'
                  : 'bg-black/5 text-black'
                : theme === 'dark'
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-black'
            }`}
          >
            {section}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default DesktopNav;
