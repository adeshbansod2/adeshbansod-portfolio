const Background = ({ theme }) => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base Background */}
      <div
        className={`absolute inset-0 transition-all duration-500 ${
          theme === 'dark' ? 'bg-black' : 'bg-slate-50'
        }`}
      />

      {/* Left Blue Glow */}
      <div
        className={`absolute top-0 left-0 w-[250px] h-[250px] rounded-full transition-all duration-500 ${
          theme === 'dark'
            ? 'bg-blue-500/100 blur-[140px]'
            : 'bg-blue-500/100 blur-[120px]'
        }`}
      />

      {/* Center Cyan Glow */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full transition-all duration-500 ${
          theme === 'dark'
            ? 'bg-cyan-400/20 blur-[160px]'
            : 'bg-cyan-400/25 blur-[130px]'
        }`}
      />

      {/* Right Bottom Purple Glow */}
      <div
        className={`absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full transition-all duration-500 ${
          theme === 'dark'
            ? 'bg-purple-500/35 blur-[150px]'
            : 'bg-purple-500/30 blur-[120px]'
        }`}
      />

      {/* Center Visible Grid */}
      <div
        className={`absolute inset-0 bg-[size:60px_60px] ${
          theme === 'dark'
            ? 'bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.06)_1px,transparent_1px)]'
        }`}
        style={{
          maskImage:
            'radial-gradient(circle at center, black 35%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(circle at center, black 35%, transparent 85%)',
        }}
      />
    </div>
  );
};

export default Background;
