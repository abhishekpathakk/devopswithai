import { useState, useRef } from 'react';
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Mail, Sparkles } from 'lucide-react';

const STARS = [
  { top: '12%', left: '14%', size: 2, delay: 0 },
  { top: '20%', left: '28%', size: 3, delay: 0.6 },
  { top: '10%', left: '48%', size: 2, delay: 1.2 },
  { top: '18%', left: '72%', size: 3, delay: 0.4 },
  { top: '14%', left: '86%', size: 2, delay: 1.5 },
  { top: '34%', left: '10%', size: 2, delay: 0.9 },
  { top: '38%', left: '88%', size: 2, delay: 1.8 },
  { top: '26%', left: '60%', size: 2, delay: 0.3 },
];

const NODES = [
  {
    id: 'about',
    label: 'About',
    posStyle: { top: '12%', left: '13%' },
    path: 'M 380 215 Q 325 135 205 112',
    arrowHead: 'M 218 104 L 202 112 L 216 122',
    delay: 0.35,
  },
  {
    id: 'contact',
    label: 'Contact',
    posStyle: { top: '32%', left: '6%' },
    path: 'M 365 268 Q 280 278 182 216',
    arrowHead: 'M 196 212 L 180 215 L 188 229',
    delay: 0.5,
  },
  {
    id: 'training',
    label: 'Training',
    posStyle: { bottom: '18%', left: '4%' },
    path: 'M 382 378 Q 280 415 152 442',
    arrowHead: 'M 164 432 L 150 442 L 166 449',
    delay: 0.65,
  },
  {
    id: 'projects',
    label: 'Projects',
    posStyle: { top: '12%', right: '11%' },
    path: 'M 540 215 Q 595 135 720 112',
    arrowHead: 'M 707 104 L 723 112 L 709 122',
    delay: 0.42,
  },
  {
    id: 'socials',
    label: 'Socials',
    posStyle: { top: '32%', right: '7%' },
    path: 'M 555 268 Q 645 278 740 216',
    arrowHead: 'M 726 212 L 742 215 L 734 229',
    delay: 0.58,
  },
];

const MascotHero = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [showSocials, setShowSocials] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const mascotX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const mascotY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const bgTextX = useTransform(springX, [-0.5, 0.5], [16, -16]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleNodeClick = (id) => {
    if (id === 'about') {
      document.getElementById('about-bio')?.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'projects') {
      document.getElementById('about-impact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'contact') {
      navigate('/#contact');
    } else if (id === 'training') {
      navigate('/industrial-training');
    } else if (id === 'socials') {
      setShowSocials((prev) => !prev);
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="about-mascot-hero"
    >
      {/* Twinkling Starfield */}
      {STARS.map((star, idx) => (
        <m.span
          key={idx}
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.3, 1] }}
          transition={{ duration: 3 + idx * 0.4, repeat: Infinity, delay: star.delay }}
          style={{
            position: 'absolute',
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            borderRadius: '50%',
            background: '#cfe8ff',
            boxShadow: '0 0 8px rgba(236, 233, 226, 0.6)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}

      {/* Subtle Horizon Glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '-18%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          height: '260px',
          background: 'radial-gradient(ellipse at center, rgba(236, 233, 226, 0.16) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 75%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Giant Translucent Background Text */}
      <m.div className="mascot-bg-text" style={{ x: bgTextX }}>
        ABHISHEK
      </m.div>

      {/* Center Mascot Stage + Hand-Drawn SVG Arrows */}
      <div className="mascot-stage">
        {/* Animated SVG Curved Arrows */}
        <svg
          className="mascot-arrow-svg"
          viewBox="0 0 920 560"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {NODES.map((node) => {
            const isHovered = hoveredId === node.id;
            return (
              <g
                key={node.id}
                filter={isHovered ? 'url(#cyan-glow)' : undefined}
                style={{ transition: 'all 0.25s ease' }}
              >
                <m.path
                  d={node.path}
                  stroke={isHovered ? '#ece9e2' : 'rgba(236, 233, 226, 0.85)'}
                  strokeWidth={isHovered ? 3.5 : 2.6}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: node.delay, ease: 'easeOut' }}
                />
                <m.path
                  d={node.arrowHead}
                  stroke={isHovered ? '#ece9e2' : 'rgba(236, 233, 226, 0.9)'}
                  strokeWidth={isHovered ? 3.5 : 2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: node.delay + 0.65 }}
                />
              </g>
            );
          })}
        </svg>

        {/* Interactive Handwritten Node Labels */}
        {NODES.map((node) => (
          <m.button
            key={node.id}
            type="button"
            className={`mascot-node-btn ${hoveredId === node.id ? 'active' : ''}`}
            style={node.posStyle}
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: node.delay + 0.55 }}
            onMouseEnter={() => setHoveredId(node.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleNodeClick(node.id)}
          >
            {node.label}
          </m.button>
        ))}

        {/* Pulsing Cyan Aura Behind Mascot */}
        <m.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '12%',
            width: 'clamp(220px, 28vw, 320px)',
            height: 'clamp(220px, 28vw, 320px)',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236, 233, 226, 0.28) 0%, rgba(138, 43, 226, 0.14) 50%, transparent 72%)',
            filter: 'blur(32px)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Animated Mascot Portrait */}
        <m.div
          style={{
            x: mascotX,
            y: mascotY,
            position: 'relative',
            zIndex: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
          }}
        >
          <m.div
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.018, 1],
              rotate: [0, 0.6, 0, -0.6, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.04 }}
            style={{
              width: 'clamp(175px, 28vw, 330px)',
              height: 'clamp(220px, 34vw, 390px)',
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              filter: 'drop-shadow(0 0 24px rgba(236, 233, 226, 0.22))',
            }}
          >
            <picture style={{ width: '100%', height: '100%', display: 'block' }}>
              <source
                type="image/webp"
                srcSet="/assets/abhishek-360.webp 360w, /assets/abhishek-636.webp 800w"
                sizes="(max-width: 768px) 220px, 330px"
              />
              <img
                src="/assets/abhishek.png"
                alt="Abhishek Pathak — Founder and Principal DevOps & AI Architect at DevOpsWithAI"
                width="330"
                height="390"
                fetchPriority="high"
                decoding="sync"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  borderRadius: '46% 46% 36% 36% / 42% 42% 28% 28%',
                  filter: 'grayscale(100%) contrast(1.24) brightness(1.04)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 74% 80% at 50% 45%, #000 58%, rgba(0,0,0,0.6) 76%, transparent 98%)',
                  maskImage:
                    'radial-gradient(ellipse 74% 80% at 50% 45%, #000 58%, rgba(0,0,0,0.6) 76%, transparent 98%)',
                }}
              />
            </picture>
          </m.div>
        </m.div>

        {/* Quick Socials Popover when Socials node is clicked */}
        {showSocials && (
          <m.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            style={{
              position: 'absolute',
              bottom: '1.25rem',
              right: '4%',
              zIndex: 10,
              display: 'flex',
              gap: '0.75rem',
              padding: '0.65rem 1rem',
              borderRadius: '100px',
              background: 'rgba(8, 13, 28, 0.9)',
              border: '1px solid rgba(236, 233, 226, 0.45)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
            }}
          >
            <a
              href="https://www.linkedin.com/in/abhishekpathakk9/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}
            >
              <ExternalLink size={16} /> LinkedIn
            </a>
            <a
              href="mailto:mr.abhishekpathak@gmail.com"
              className="nav-link"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}
            >
              <Mail size={16} /> Email
            </a>
          </m.div>
        )}
      </div>

      {/* Mobile Compact Navigation Pills */}
      <div className="mascot-mobile-pills">
        {NODES.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => handleNodeClick(node.id)}
            style={{
              padding: '0.45rem 1rem',
              borderRadius: '100px',
              background: 'rgba(236, 233, 226, 0.1)',
              border: '1px solid rgba(236, 233, 226, 0.35)',
              color: '#f4f7ff',
              fontFamily: "'Caveat', cursive",
              fontSize: '1.25rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <Sparkles size={13} color="#ece9e2" />
            {node.label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default MascotHero;
