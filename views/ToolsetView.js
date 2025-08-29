const ToolsetView = {
  render: () => {
    return `
      <section id="toolset" class="content-section toolset-section">
        <div class="container mx-auto text-center">
          <div>
            <h2 class="text-4xl md:text-5xl font-bold mb-4">Complete AI Toolset</h2>
            <p class="text-lg md:text-xl max-w-3xl mx-auto hero-paragraph mb-16">
              Unleash your creativity with our full suite of AI-powered tools. Everything you need to create stunning digital art is right here.
            </p>
          </div>

          <div class="toolset-grid">
            <div class="toolset-card hover-parent">
              <div class="card-inner hover-lift">
                <i class="ri-user-smile-line icon"></i>
                <h3>AI Avatar</h3>
                <p>Generate unique, high-quality avatars from your photos. Perfect for profiles and digital personas.</p>
              </div>
            </div>

            <div class="toolset-card hover-parent">
              <div class="card-inner hover-lift">
                <i class="ri-image-edit-line icon"></i>
                <h3>Text to Image</h3>
                <p>Turn your words into breathtaking images. Describe anything you can imagine and watch it come to life.</p>
              </div>
            </div>

            <div class="toolset-card hover-parent">
              <div class="card-inner hover-lift">
                <i class="ri-film-line icon"></i>
                <h3>Image to Video</h3>
                <p>Animate your static images, adding dynamic motion and life to your favorite creations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
export default ToolsetView;
