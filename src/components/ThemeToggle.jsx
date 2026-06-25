import { FiMoon, FiSun } from 'react-icons/fi';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className={`hidden md:flex p-2.5 rounded-full border transition ${
        theme === 'dark'
          ? 'bg-black text-white border-gray-400/40 hover:bg-black/80'
          : 'bg-white text-black border-gray-400/40 hover:bg-white/80'
      }`}
    >
      {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
    </button>
  );
};

export default ThemeToggle;
