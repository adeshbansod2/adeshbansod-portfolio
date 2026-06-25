import { motion } from 'framer-motion';
import profileImg from './assets/avatar.png';

const HeroCard = ({ theme }) => {
  const badgeBase =
    'px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-colors duration-500';

  const badgeTheme =
    theme === 'dark'
      ? 'bg-black/40 border border-white/10 text-white'
      : 'bg-white/50 border border-black/10 text-black';

  const cardClass =
    theme === 'dark'
      ? 'border border-white/10 bg-white/5'
      : 'border border-black/10 bg-white/30';

  return (
    <div className="flex justify-center lg:justify-end lg:-mt-16">
      <div
        className={`relative w-full max-w-[450px] rounded-[32px] backdrop-blur-sm p-6 shadow-2xl transition-all duration-500 ${cardClass}`}
      >
        {/* Top Left Badge */}
        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute top-20 left-5 ${badgeBase} ${badgeTheme}`}
        >
          <span>Working</span>
        </motion.div>

        {/* Top Right Badge */}
        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute top-12 right-5 ${badgeBase} ${badgeTheme}`}
        >
          <span className="w-3 h-3 rounded-full bg-cyan-500"></span>
          <span>Live Coding</span>
        </motion.div>

        {/* Avatar */}
        <div className="flex justify-center mt-14">
          <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 shadow-[0_0_30px_rgba(59,130,246,0.35)]">
            <div
              className={`w-full h-full rounded-full overflow-hidden ${
                theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
              }`}
            >
              <img
                src={profileImg}
                alt="Adesh Bansod"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="text-center mt-5">
          <h3 className="text-xl font-bold">Adesh Bansod</h3>
          <p className="opacity-60 mt-1">Software Developer · Pune, MH, IN</p>
        </div>

        {/* Bottom badges */}
        <div className="relative mt-16 h-20">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute bottom-10 left-6 ${badgeBase} ${badgeTheme}`}
          >
            const dev = "AB";
          </motion.div>

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-20 right-2 w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl shadow-xl"
          >
            {'</>'}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
