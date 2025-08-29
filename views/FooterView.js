const FooterView = {
    render: () => {
        return `
        <footer class="site-footer">
            <div class="footer-grid">
                <div class="footer-column">
                    <h4 class="text-2xl font-bold mb-4">CREATITFY</h4>
                    <p>Craft your perfect digital muse with the power of AI.</p>
                </div>
                <div class="footer-column">
                    <h4>Products</h4>
                    <nav class="footer-links">
                        <a href="#app-avatar">AI Avatar</a>
                        <a href="#app-text-to-image">Text to Image</a>
                        <a href="#app-image-to-video">Image to Video</a>
                    </nav>
                </div>
                <div class="footer-column">
                    <h4>Resources</h4>
                    <nav class="footer-links">
                        <a href="#blogs">Blogs</a>
                        <a href="#tutorial">Tutorials</a>
                        <a href="#faq">FAQ</a>
                    </nav>
                </div>
                <div class="footer-column">
                    <h4>Company</h4>
                    <nav class="footer-links">
                        <a href="#">About Us</a>
                        <a href="#">Contact</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </nav>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} CREATITFY. All rights reserved.</p>
                <div class="footer-socials">
                    <a href="#"><i class="ri-twitter-x-line"></i></a>
                    <a href="#"><i class="ri-instagram-line"></i></a>
                    <a href="#"><i class="ri-discord-line"></i></a>
                </div>
            </div>
        </footer>
        `;
    }
};
export default FooterView;
