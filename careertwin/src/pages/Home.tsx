import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'motion/react';
import { ArrowRight, Code2, FileText, Video, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Mouse interaction
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { damping: 40, stiffness: 150, mass: 0.5 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);
  
  // Subtle rotation
  const rotateX = useTransform(mouseYSpring, [0, 1], [4, -4]);
  const rotateY = useTransform(mouseXSpring, [0, 1], [-4, 4]);

  // Glare effect
  const glareX = useTransform(mouseXSpring, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [0, 1], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.08) 0%, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  // Scroll animations
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  const editorScale = useTransform(scrollYProgress, [0.1, 0.3], [1, 0.6]);
  const editorY = useTransform(scrollYProgress, [0.1, 0.3], [0, -50]);

  const cardsOpacity = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]);
  const cardScale = useTransform(scrollYProgress, [0.15, 0.35], [0.8, 1]);

  const card1X = useTransform(scrollYProgress, [0.15, 0.35], [0, -420]);
  const card1Y = useTransform(scrollYProgress, [0.15, 0.35], [0, -80]);
  const card1Rotate = useTransform(scrollYProgress, [0.15, 0.35], [0, -4]);

  const card2X = useTransform(scrollYProgress, [0.15, 0.35], [0, 420]);
  const card2Y = useTransform(scrollYProgress, [0.15, 0.35], [0, -80]);
  const card2Rotate = useTransform(scrollYProgress, [0.15, 0.35], [0, 4]);

  const card3X = useTransform(scrollYProgress, [0.15, 0.35], [0, 0]);
  const card3Y = useTransform(scrollYProgress, [0.15, 0.35], [0, 280]);

  const ctaOpacity = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.4, 0.5], [50, 0]);

  return (
    <div ref={containerRef} className="h-[300vh] bg-black relative selection:bg-[#0055FF] selection:text-white">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center"
        onMouseMove={handleMouseMove}
      >
        {/* Grid Background with Parallax */}
        <motion.div 
          style={{ 
            x: useTransform(mouseXSpring, [0, 1], [-20, 20]),
            y: useTransform(mouseYSpring, [0, 1], [-20, 20])
          }}
          className="absolute inset-[-50px] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] z-0 pointer-events-none" 
        />

        {/* Subtle Particles */}
        <Particles />

        {/* Hero Text */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute top-[15%] flex flex-col items-center text-center z-20 px-6 pointer-events-none"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111] border border-[#333] text-sm text-white mb-8">
            <span className="w-2 h-2 rounded-full bg-[#0055FF]" />
            CareerTwin 1.0
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white leading-tight">
            Your AI Mirror for <br />
            Career Preparation
          </h1>
        </motion.div>

        {/* Central Interactive Editor */}
        <div className="absolute inset-0 flex items-center justify-center z-10 perspective-[2000px]">
          {/* Feature Cards */}
          <motion.div style={{ x: card1X, y: card1Y, opacity: cardsOpacity, scale: cardScale, rotate: card1Rotate }} className="absolute">
            <FeatureCard
              icon={<Code2 size={24} />}
              title="Online Assessments"
              description="Practice with real-world coding challenges in a futuristic, distraction-free environment."
            />
          </motion.div>
          <motion.div style={{ x: card2X, y: card2Y, opacity: cardsOpacity, scale: cardScale, rotate: card2Rotate }} className="absolute">
            <FeatureCard
              icon={<Video size={24} />}
              title="AI Interviewer"
              description="Face a 3D avatar that asks dynamic questions and evaluates your responses in real-time."
            />
          </motion.div>
          <motion.div style={{ x: card3X, y: card3Y, opacity: cardsOpacity, scale: cardScale }} className="absolute">
            <FeatureCard
              icon={<FileText size={24} />}
              title="Resume Intelligence"
              description="Build, render, and analyze your resume against industry ATS standards instantly."
            />
          </motion.div>

          {/* The Editor */}
          <motion.div
            style={{
              rotateX,
              rotateY,
              scale: editorScale,
              y: editorY,
              transformStyle: "preserve-3d"
            }}
            className="relative w-[800px] h-[500px] max-w-[90vw]"
          >
            <div className="absolute inset-0 bg-[#050505] border border-[#333] rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ transform: "translateZ(0px)" }}>
              {/* Glare Effect */}
              <motion.div className="absolute inset-0 pointer-events-none z-10" style={{ background: glareBackground }} />
              
              {/* Mac-like Header */}
              <div className="h-12 border-b border-[#222] flex items-center px-4 gap-2 bg-[#0a0a0a] relative z-20">
                <div className="w-3 h-3 rounded-full bg-[#333]" />
                <div className="w-3 h-3 rounded-full bg-[#333]" />
                <div className="w-3 h-3 rounded-full bg-[#333]" />
                <div className="mx-auto text-[#666] text-xs font-mono flex items-center gap-2">
                  <Terminal size={12} />
                  career_twin.ts
                </div>
              </div>
              {/* Code Body */}
              <div className="p-8 text-sm md:text-base font-mono text-[#888] flex-1 text-left leading-relaxed overflow-hidden relative z-20">
                <p><span className="text-[#0055FF]">import</span> {'{'} Readiness, DigitalTwin {'}'} <span className="text-[#0055FF]">from</span> '@careertwin/core';</p>
                <br/>
                <p><span className="text-[#0055FF]">const</span> user = <span className="text-[#0055FF]">new</span> DigitalTwin();</p>
                <p>user.analyzeResume();</p>
                <p>user.startInterview();</p>
                <br/>
                <p><span className="text-[#0055FF]">if</span> (user.isReady) {'{'}</p>
                <p className="pl-8 text-white">user.applyForJobs();</p>
                <p>{'}'}</p>
                <br/>
                <p className="text-[#444]">// System status: Optimal</p>
                <p className="text-[#444]">// Readiness score: 98%</p>
              </div>
            </div>

            {/* Floating Elements for Parallax */}
            <motion.div
              style={{ 
                transform: "translateZ(60px)",
                x: useTransform(mouseXSpring, [0, 1], [-10, 10]),
                y: useTransform(mouseYSpring, [0, 1], [-10, 10])
              }}
              className="absolute top-24 -left-12 bg-[#111] border border-[#333] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-[#0055FF] animate-pulse" />
              <span className="text-xs font-mono text-white">Analyzing skills...</span>
            </motion.div>

            <motion.div
              style={{ 
                transform: "translateZ(100px)",
                x: useTransform(mouseXSpring, [0, 1], [15, -15]),
                y: useTransform(mouseYSpring, [0, 1], [15, -15])
              }}
              className="absolute bottom-24 -right-12 bg-[#111] border border-[#333] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3"
            >
              <span className="text-xs font-mono text-white">ATS Score:</span>
              <span className="text-xs font-mono text-[#0055FF]">92/100</span>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute bottom-[10%] flex flex-col items-center z-20"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 text-center">
            Ready to meet your twin?
          </h2>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0055FF] text-white font-medium rounded-lg hover:bg-[#0044CC] transition-colors"
          >
            Create Your Account <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="w-[320px] bg-[#0a0a0a] border border-[#222] p-8 rounded-2xl flex flex-col items-start shadow-2xl">
      <div className="w-12 h-12 bg-[#111] border border-[#333] rounded-xl flex items-center justify-center mb-6 text-white">
        {icon}
      </div>
      <h3 className="text-white font-display font-semibold text-xl mb-3">{title}</h3>
      <p className="text-[#888] text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function Particles() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-white/10 rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

