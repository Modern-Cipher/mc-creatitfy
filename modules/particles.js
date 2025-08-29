// modules/particles.js
let particlesContainer = null;

const getParticleOptions = (theme) => {
  const isDark = theme === 'dark';
  const particleColor = isDark ? ["#d9d9d9"] : ["#7a8899"];   // softer colors
  const linkColor = isDark ? "#9aa3ad" : "#8a96a6";

  return {
    background: { color: { value: "transparent" } },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
        onClick: { enable: true, mode: "push" },
      },
      modes: {
        grab: { distance: 150, links: { opacity: 0.25 } },   // ↓ link opacity
        push: { quantity: 3 }
      },
    },
    particles: {
      color: { value: particleColor },
      links: {
        color: linkColor,
        distance: 160,
        enable: true,
        opacity: 0.18,   // ↓↓↓ overall link visibility
        width: 1
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "bounce" },
        random: true,
        speed: 0.45,     // slower motion
        straight: false,
      },
      number: { density: { enable: true }, value: 70 }, // fewer particles
      opacity: { value: { min: 0.08, max: 0.28 } },     // ↓ particle opacity
      shape: { type: "circle" },
      size: { value: { min: 1, max: 2.6 } },
    },
    detectRetina: true,
  };
};

export async function initParticles(theme) {
  if (typeof tsParticles === 'undefined') {
    console.error('tsParticles library is not loaded.');
    return;
  }
  const options = getParticleOptions(theme);
  particlesContainer = await tsParticles.load({ id: "tsparticles", options });
}

export async function updateParticlesTheme(theme) {
  if (typeof tsParticles === 'undefined') return;
  try {
    if (particlesContainer && typeof particlesContainer.destroy === 'function') {
      particlesContainer.destroy();
      particlesContainer = null;
    }
  } catch (e) {
    console.warn('Failed to destroy previous particles instance:', e);
  }
  const options = getParticleOptions(theme);
  particlesContainer = await tsParticles.load({ id: "tsparticles", options });
}
