const app = {
    init: () => {
        window.addEventListener('hashchange', app.handleRouting);
        app.handleRouting();
        app.setupMobileMenu();
    },

    handleRouting: () => {
        const hash = window.location.hash || '#home';
        const pageId = hash.substring(1);
        const appContent = document.getElementById('app-content');
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', `#${link.dataset.page}` === hash);
        });

        // Clear existing interval animations if any
        appContent.innerHTML = '';

        if (pageId === 'home') {
            app.renderHomePage();
        } else if (pageId === 'jobs') {
            appContent.innerHTML = UI.renderJobs(window.appData.jobs);
        } else if (pageId === 'prep') {
            appContent.innerHTML = UI.renderPrep(window.appData.prep);
        } else if (pageId === 'companies') {
            appContent.innerHTML = UI.renderCompanies(window.appData.companies);
        } else if (pageId === 'dsa') {
            appContent.innerHTML = UI.renderDSASheet(window.appData.dsaSheet);
        } else if (pageId.startsWith('prep-')) {
            const category = pageId.split('-')[1];
            app.showPrepCategory(category);
        }
        
        window.scrollTo(0, 0);
    },

    renderHomePage: () => {
        // Since home is static in terms of structure but injected for route handling consistency
        const appContent = document.getElementById('app-content');
        appContent.innerHTML = `
            <section id="home" class="page-section active">
                <div class="hero">
                    <div class="hero-content">
                        <h1 class="hero-title animate-up">Your Career Journey <span class="gradient-text">Starts Here.</span></h1>
                        <p class="hero-subtitle animate-up delay-1">Find top-tier jobs and master the skills needed to land your dream offer. All-in-one preparation for land, prep, and succeed.</p>
                        <div class="hero-btns animate-up delay-2">
                            <button class="btn btn-large btn-primary" onclick="window.location.hash='jobs'">Browse Jobs</button>
                            <button class="btn btn-large btn-outline" onclick="window.location.hash='prep'">Start Prep</button>
                        </div>
                    </div>
                    <div class="hero-visual animate-fade-in delay-1">
                        <img src="assets/hero.png" alt="HirePrep Visual" style="width: 100%; height: auto; border-radius: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); border: 1px solid var(--border-color);">
                        <div class="visual-card floating float-1"></div>
                        <div class="visual-card floating float-2"></div>
                    </div>
                </div>

                <section class="features-grid">
                    <div class="feature-card" onclick="window.location.hash='jobs'">
                        <div class="feature-icon" style="background: linear-gradient(135deg, #3b82f6, #6366f1);"></div>
                        <h3>Curated Jobs</h3>
                        <p>Access high-growth opportunities from top tech companies and startups.</p>
                    </div>
                    <div class="feature-card" onclick="window.location.hash='prep'">
                        <div class="feature-icon" style="background: linear-gradient(135deg, #10b981, #3b82f6);"></div>
                        <h3>Prep Material</h3>
                        <p>Aptitude, Technical, and HR preparation notes with practice problems.</p>
                    </div>
                    <div class="feature-card" onclick="window.location.hash='companies'">
                        <div class="feature-icon" style="background: linear-gradient(135deg, #f59e0b, #ef4444);"></div>
                        <h3>Hiring Insights</h3>
                        <p>Understand interview patterns and eligibility for 100+ top companies.</p>
                    </div>
                    <div class="feature-card" onclick="window.location.hash='dsa'">
                        <div class="feature-icon" style="background: linear-gradient(135deg, #8b5cf6, #ec4899);"></div>
                        <h3>DSA Mastery</h3>
                        <p>Topic-wise curated DSA sheets with direct links to practice problems.</p>
                    </div>
                </section>
            </section>
        `;
    },

    showPrepCategory: (category) => {
        const data = window.appData.prep[category];
        if (data) {
            const appContent = document.getElementById('app-content');
            appContent.innerHTML = UI.renderPrepCategory(data.title, data.topics);
            window.location.hash = `prep-${category}`;
        }
    },

    setupMobileMenu: () => {
        const btn = document.getElementById('mobile-menu-btn');
        const links = document.querySelector('.nav-links');
        
        if (btn) {
            btn.addEventListener('click', () => {
                links.classList.toggle('mobile-active');
                btn.classList.toggle('close');
            });
        }
    }
};

// Start the app when data and UI are loaded
document.addEventListener('DOMContentLoaded', app.init);
