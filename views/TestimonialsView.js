// views/TestimonialsView.js
const TestimonialsView = {
  render: () => {
    const items = [
      {
        quote: "Creatitfy helped me launch my brand visuals in a weekend.",
        name: "Jem Aquino",
        role: "Indie Designer",
        avatar: "https://placehold.co/80x80/1E53A8/FFF?text=J"
      },
      {
        quote: "Yung image-to-video sobrang linis. Clients loved the reels.",
        name: "Marco D.",
        role: "Freelance Editor",
        avatar: "https://placehold.co/80x80/2D3748/FFF?text=M"
      },
      {
        quote: "Ang bilis gumawa ng concepts. Tipid oras, tipid gastos.",
        name: "Aira S.",
        role: "Marketing Lead",
        avatar: "https://placehold.co/80x80/0A0A0A/FFF?text=A"
      }
    ];

    const cards = items.map(t => `
      <div class="testimonial-card">
        <div class="t-card-body">
          <div class="t-head">
            <img class="t-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy" decoding="async" />
            <div>
              <div class="t-name">${t.name}</div>
              <div class="t-role">${t.role}</div>
            </div>
          </div>
          <p class="t-quote">“${t.quote}”</p>
        </div>
      </div>
    `).join('');

    return `
      <section id="testimonials" class="content-section testimonials-section">
        <div class="container mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-4xl md:text-5xl font-bold mb-4">What Users Say</h2>
            <p class="text-lg md:text-xl max-w-3xl mx-auto hero-paragraph">
              Real feedback from creators powered by Creatitfy.
            </p>
          </div>
          <div class="testimonials-grid">
            ${cards}
          </div>
        </div>
      </section>
    `;
  }
};
export default TestimonialsView;
