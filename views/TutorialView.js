// assets/views/TutorialView.js

const tutorials = [
  {
    id: "t1",
    ytId: "dQw4w9WgXcQ", // sample embeddable
    title: "Creatitfy in 7 Minutes (Quick Start)",
    category: "Getting Started",
    level: "Beginner",
    duration: "07:02"
  },
  {
    id: "t2",
    ytId: "3GwjfUFyY6M", // sample embeddable
    title: "Text-to-Image Basics: From Prompt to Picture",
    category: "Image",
    level: "Beginner",
    duration: "10:41"
  },
  {
    id: "t3",
    ytId: "rUWxSEwctFU",
    title: "Image-to-Video: Motion Styles that Pop",
    category: "Video",
    level: "Intermediate",
    duration: "12:18"
  },
  {
    id: "t4",
    ytId: "f02mOEt11OQ",
    title: "Retouching with AI (Skin, Light & Detail)",
    category: "Retouch",
    level: "Intermediate",
    duration: "09:55"
  },
  {
    id: "t5",
    ytId: "lTTajzrSkCw",
    title: "Credits (Cretits) 101: Spend Smart",
    category: "Pricing",
    level: "All Levels",
    duration: "06:20"
  },
  {
    id: "t6",
    ytId: "e-ORhEE9VVg",
    title: "Advanced Prompt Craft: Control & Consistency",
    category: "Image",
    level: "Advanced",
    duration: "13:47"
  }
];

function Card(item) {
  return `
    <article class="tut-card hover-lift" data-cat="${item.category}">
      <button class="tut-thumb" data-yt="${item.ytId}" aria-label="Play ${item.title}">
        <div class="tut-thumb-gradient"></div>
        <div class="tut-play"><i class="ri-play-fill"></i></div>
        <span class="tut-duration">${item.duration}</span>
      </button>
      <div class="tut-body">
        <div class="tut-meta">
          <span class="tut-badge">${item.category}</span>
          <span class="tut-dot">•</span>
          <span class="tut-level">${item.level}</span>
        </div>
        <h3 class="tut-title">${item.title}</h3>
      </div>
    </article>
  `;
}

const TutorialsView = {
  render() {
    const featured = tutorials[0];

    return `
<section id="tutorial" class="content-section tutorials">
  <div class="container">
    <header class="tut-head">
      <h2 class="tut-h2">Tutorials</h2>
      <p class="tut-sub">Short, practical videos to help you go from idea to output — faster.</p>
    </header>

    <!-- Featured -->
    <div class="tut-feature">
      <button class="tut-feature-media" data-yt="${featured.ytId}" aria-label="Play ${featured.title}">
        <div class="tut-feature-gradient"></div>
        <div class="tut-feature-play"><i class="ri-play-fill"></i></div>
      </button>
      <div class="tut-feature-body">
        <span class="tut-badge">${featured.category}</span>
        <h3 class="tut-feature-title">${featured.title}</h3>
        <p class="tut-feature-desc">Perfect if you’re new — learn the core flow and best practices in under 10 minutes.</p>
        <div class="tut-feature-actions">
          <button class="btn-primary tut-feature-btn" data-yt="${featured.ytId}">Watch now</button>
          <a href="#faq" class="btn-secondary tut-feature-btn">Read FAQs</a>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="tut-filters" role="tablist" aria-label="Tutorial categories">
      <button class="tut-chip is-active" data-filter="all" role="tab">All</button>
      <button class="tut-chip" data-filter="Getting Started" role="tab">Getting Started</button>
      <button class="tut-chip" data-filter="Image" role="tab">Image</button>
      <button class="tut-chip" data-filter="Video" role="tab">Video</button>
      <button class="tut-chip" data-filter="Retouch" role="tab">Retouch</button>
      <button class="tut-chip" data-filter="Pricing" role="tab">Pricing</button>
    </div>

    <!-- Grid -->
    <div class="tut-grid">
      ${tutorials.map(Card).join("")}
    </div>
  </div>

  <!-- Modal -->
  <div id="video-modal" class="video-modal" aria-hidden="true">
    <div class="video-backdrop" data-close="1"></div>
    <div class="video-dialog" role="dialog" aria-modal="true" aria-label="Tutorial Video">
      <button class="video-close" data-close="1" aria-label="Close video">
        <i class="ri-close-line"></i>
      </button>
      <div class="video-frame-wrap"></div>
    </div>
  </div>
</section>`;
  }
};

export default TutorialsView;
