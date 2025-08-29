// assets/views/GalleryView.js
const GalleryView = {
  render: () => {
    const images = [
      { src: 'assets/images/g1.jpg', title: 'Portrait A' },
      { src: 'assets/images/g2.png', title: 'Concept B' },
      { src: 'assets/images/g3.jpg', title: 'Model C' },
      { src: 'assets/images/g4.jpg', title: 'Portrait D' },
      { src: 'assets/images/g5.png', title: 'Poster E' },
      { src: 'assets/images/g6.png', title: 'Look F' },
      { src: 'assets/images/g7.png', title: 'Visual G' },
    ];

    // desktop grid
    const grid = images.map((img) => `
      <figure class="gallery-item hover-parent">
        <div class="gi-inner hover-lift">
          <img src="${img.src}" alt="${img.title}" loading="lazy" decoding="async" />
          <figcaption class="gi-caption">
            <i class="ri-sparkling-2-line"></i><span>${img.title}</span>
          </figcaption>
        </div>
      </figure>
    `).join('');

    // mobile swiper (duplicate images to allow looping)
    const slides = [...images, ...images].map(img => `
      <div class="swiper-slide">
        <figure class="slide-figure hover-parent">
          <div class="slide-inner hover-lift">
            <img src="${img.src}" alt="${img.title}" loading="lazy" decoding="async" />
            <figcaption class="gi-caption gi-caption--slide">
              <i class="ri-sparkling-2-line"></i><span>${img.title}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    `).join('');

    return `
      <section id="gallery" class="content-section gallery-section">
        <div class="container mx-auto text-center">
          <div>
            <h2 class="text-4xl md:text-5xl font-bold mb-4">Creation Gallery</h2>
            <p class="text-lg md:text-xl max-w-3xl mx-auto hero-paragraph mb-16">
              Real outputs from our community — images crafted with AI. Get inspired!
            </p>
          </div>

          <!-- Desktop Grid -->
          <div class="gallery-grid">
            ${grid}
          </div>

          <!-- Mobile Carousel -->
          <div class="gallery-carousel">
            <div class="swiper">
              <div class="swiper-wrapper">
                ${slides}
              </div>
              <div class="swiper-pagination"></div>
              <div class="swiper-button-prev"></div>
              <div class="swiper-button-next"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};

export default GalleryView;
