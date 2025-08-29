// views/HeroView.js
const HeroView = {
  render: () => {
    return `
      <section id="home" class="content-section min-h-screen flex items-center justify-center text-center relative">
        <div class="z-10 p-4">
          <h1 class="hero-title font-black uppercase leading-none" aria-label="CREATITFY">
            <span class="text-clip-animated">CREAT</span>
            <span class="hero-logo">
              <img src="assets/images/brand-logo-b.png" alt="Creatify AI Model" class="hero-model-image">
            </span>
            <span class="text-clip-animated">TFY</span>
          </h1>

          <div class="max-w-3xl mx-auto">
            <p class="hero-paragraph text-lg md:text-xl">
              Craft your perfect digital avatar. From fantasy portraits to stunning models,
              bring your imagination to life in breathtaking detail.
            </p>

            <!-- add marker class for spacing control -->
            <div class="hero-cta mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button class="btn-primary text-white font-bold py-3 px-8 rounded-xl shadow-lg w-full sm:w-auto">
                Create for Free
              </button>
              <a href="#toolset" class="btn-secondary font-bold py-3 px-8 rounded-xl transition-transform hover:scale-105 w-full sm:w-auto">
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
export default HeroView;
