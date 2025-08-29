const PricingView = {
  render: () => {
    return `
      <section id="pricing" class="content-section pricing-section">
        <div class="container mx-auto text-center">
          <div>
            <h2 class="text-4xl md:text-5xl font-bold mb-4">Unleash Your Full Potential</h2>
            <p class="text-lg md:text-xl max-w-3xl mx-auto hero-paragraph mb-16">
              Fair, transparent pricing — start free, then scale when you’re ready.
            </p>
          </div>

          <div class="pricing-grid">
            <!-- FREE -->
            <div class="pricing-card hover-parent">
              <div class="card-inner hover-lift">
                <h3 class="plan-name">Free</h3>
                <div class="price"><span class="price-currency">$</span><span class="price-main">0</span></div>
                <p class="description">Kickstart your creativity. No credit card required.</p>
                <ul class="features">
                  <li><i class="ri-fire-fill"></i> 30 Cretits</li>
                  <li><i class="ri-checkbox-circle-fill"></i> Standard Quality</li>
                  <li><i class="ri-close-circle-fill"></i> Watermark on outputs</li>
                  <li><i class="ri-timer-fill"></i> Fair-use rate limits</li>
                </ul>
                <button class="btn-secondary font-bold py-3 px-8 rounded-xl w-full mt-auto">Start Free</button>
              </div>
            </div>

            <!-- CREATOR -->
            <div class="pricing-card hover-parent">
              <div class="card-inner hover-lift">
                <h3 class="plan-name">Creator</h3>
                <div class="price"><span class="price-currency">$</span><span class="price-main">9</span><span class="price-cents">.99</span></div>
                <p class="description">For regular use — great balance of power and value.</p>
                <ul class="features">
                  <li><i class="ri-fire-fill"></i> 200 Cretits</li>
                  <li><i class="ri-checkbox-circle-fill"></i> High Quality Images</li>
                  <li><i class="ri-checkbox-circle-fill"></i> No Watermarks</li>
                  <li><i class="ri-checkbox-circle-fill"></i> Personal Use License</li>
                </ul>
                <button class="btn-secondary font-bold py-3 px-8 rounded-xl w-full mt-auto">Choose Creator</button>
              </div>
            </div>

            <!-- PRO (BEST VALUE) -->
            <div class="pricing-card highlighted hover-parent">
              <div class="popular-badge">BEST VALUE</div>
              <div class="card-inner hover-lift">
                <h3 class="plan-name">Pro</h3>
                <div class="price"><span class="price-currency">$</span><span class="price-main">24</span><span class="price-cents">.99</span></div>
                <p class="description">Power features for serious creators and side hustles.</p>
                <ul class="features">
                  <li><i class="ri-fire-fill"></i> 600 Cretits</li>
                  <li><i class="ri-checkbox-circle-fill"></i> 4K & Video Generation</li>
                  <li><i class="ri-checkbox-circle-fill"></i> No Watermarks</li>
                  <li><i class="ri-checkbox-circle-fill"></i> Commercial License</li>
                </ul>
                <button class="btn-primary text-white font-bold py-3 px-8 rounded-xl w-full mt-auto">Go Pro</button>
              </div>
            </div>

            <!-- PREMIUM -->
            <div class="pricing-card hover-parent">
              <div class="card-inner hover-lift">
                <h3 class="plan-name">Premium</h3>
                <div class="price"><span class="price-currency">$</span><span class="price-main">39</span><span class="price-cents">.99</span></div>
                <p class="description">For heavy users and teams who need everything.</p>
                <ul class="features">
                  <li><i class="ri-fire-fill"></i> 1200 Cretits</li>
                  <li><i class="ri-checkbox-circle-fill"></i> All Pro Features</li>
                  <li><i class="ri-rocket-2-fill"></i> Priority Queue</li>
                  <li><i class="ri-vip-crown-2-fill"></i> Early Access & Priority Support</li>
                </ul>
                <button class="btn-secondary font-bold py-3 px-8 rounded-xl w-full mt-auto">Go Premium</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
export default PricingView;
