// assets/views/FAQView.js

const faqs = [
  {
    q: "What is Creatitfy?",
    a: "Creatitfy is a suite of AI tools for image and video generation, retouch, and creative workflows. It’s designed to be fast, consistent, and beginner-friendly."
  },
  {
    q: "Do I need credits (Cretits) to use the tools?",
    a: "Yes. Each render consumes Cretits depending on settings. You can test at lower settings and batch variations to spend efficiently."
  },
  {
    q: "Can I use the results commercially?",
    a: "Yes—unless a specific model or asset states restrictions. Always review the license notes of any model you import or fine-tune."
  },
  {
    q: "Why did my render look different from the preview?",
    a: "Seed, sampler and guidance values affect consistency. Save seeds you like, keep guidance reasonable, and prefer model snapshots for repeatability."
  },
  {
    q: "Do you support high-res upscaling and retouch?",
    a: "Absolutely. Use our Upscale and Retouch flows after generation to enhance detail, lighting, and texture while keeping a natural look."
  },
  {
    q: "Where can I learn faster?",
    a: "Check the Tutorials section for quick videos, and the Blogs for deeper guides, case studies, and prompt recipes."
  }
];

function row(item, i){
  const id = `faq-q-${i+1}`;
  const panel = `faq-a-${i+1}`;
  return `
  <article class="faq-item">
    <h3 class="faq-h3">
      <button
        id="${id}"
        class="faq-q"
        aria-expanded="false"
        aria-controls="${panel}"
      >
        <span class="faq-q-text">${item.q}</span>
        <span class="faq-icon" aria-hidden="true"></span>
      </button>
    </h3>
    <div
      id="${panel}"
      class="faq-a"
      role="region"
      aria-labelledby="${id}"
      hidden
    >
      <div class="faq-a-inner">${item.a}</div>
    </div>
  </article>`;
}

const FAQView = {
  render(){
    return `
<section id="faq" class="content-section">
  <div class="faq-wrap">
    <header class="faq-head">
      <h2 class="faq-title">Frequently Asked Questions</h2>
      <p class="faq-sub">Quick answers about Creatitfy, Cretits, and best practices.</p>
    </header>

    <div class="faq-grid">
      ${faqs.map(row).join("")}
    </div>

    <footer class="faq-cta">
      <a href="#tutorial" class="btn-primary faq-btn">Watch Tutorials</a>
      <a href="#pricing" class="btn-secondary faq-btn">View Pricing</a>
    </footer>
  </div>
</section>`;
  }
};

export default FAQView;
