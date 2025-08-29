// views/BlogsView.js
const posts = [
  { tag:"Guide",     title:"Prompts",        date:"Aug 10, 2025", lead:"How to Craft Strong Prompts for Better Images", desc:"Quick techniques to get consistently stunning results with fewer retries." },
  { tag:"Tips",      title:"Image to Video", date:"Aug 04, 2025", lead:"Turning Still Images into Captivating Clips",   desc:"Motion styles that work best for portraits, fashion and product shots." },
  { tag:"Pricing",   title:"Cretits",        date:"Jul 27, 2025", lead:"Cretits 101: Spending Smart Without Compromising Quality", desc:"When to use higher settings and how to batch test for the best value." },
  { tag:"Workflow",  title:"Retouch",        date:"Jul 20, 2025", lead:"Retouch Like a Pro with AI", desc:"Skin, lighting and texture tweaks that keep results natural-looking." },
  { tag:"Workflow",  title:"Batch",          date:"Jun 18, 2025", lead:"Batch Variations: Find the Look in Minutes", desc:"Explore style space fast without wasting Cretits." },
  { tag:"Case Study",title:"Moodboard",      date:"Jun 11, 2025", lead:"Building a Cohesive Visual Direction", desc:"References that steer the model where you want." }
];

function Card(p, extra=""){
  return `
    <article class="blog-card ${extra}">
      <div class="p-4 md:p-5">
        <span class="badge">${p.tag}</span>
        <h3 class="text-4xl md:text-5xl font-extrabold mt-3">${p.title}</h3>
      </div>
      <div class="p-4 md:p-6 bg-black/20 dark:bg-black/20">
        <p class="meta">${p.date}</p>
        <h4 class="text-lg font-bold mt-1">${p.lead}</h4>
        <p class="mt-1 text-base text-white/70">${p.desc}</p>
        <a href="#" class="readmore mt-3">Read more <span>→</span></a>
      </div>
    </article>
  `;
}

const BlogsView = {
  render: () => {
    // desktop alternating grid
    const grid = posts.map((p,i)=>Card(p, i%2===0 ? "left" : "right")).join("");

    // mobile swiper slides
    const slides = posts.map((p)=>`<div class="swiper-slide">${Card(p)}</div>`).join("");

    return `
    <section id="blogs" class="content-section relative">
      <div class="container mx-auto">

        <!-- SECTION TITLE & SUBTITLE -->
        <div class="blogs-head text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-bold">Creator Journal</h2>
          <p class="blogs-sub text-lg mt-2 text-white/70">Guides, tips, and behind-the-scenes workflows from the Creatify team.</p>
        </div>

        <!-- DESKTOP GRID + TIMELINE -->
        <div class="blogs-grid hidden md:flex relative">
          <div class="timeline-rail"><div class="timeline-fill"></div></div>
          ${grid}
        </div>

        <!-- MOBILE CAROUSEL -->
        <div class="blogs-carousel md:hidden">
          <div class="swiper blogs-swiper">
            <div class="swiper-wrapper">
              ${slides}
            </div>
            <div class="swiper-pagination"></div>
          </div>
        </div>

      </div>
    </section>
    `;
  }
};

export default BlogsView;
