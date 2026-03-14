const UI = {
    renderJobs: (jobs) => {
        return `
            <div class="section-container">
                <div class="section-header">
                    <h1 class="section-title">Job Opportunities</h1>
                    <p class="text-muted">Find your next career move</p>
                </div>
                <div class="filters-bar">
                    <input type="text" placeholder="Search jobs, companies or keywords" class="input-box" id="job-search">
                    <button class="btn btn-outline">Filter</button>
                    <button class="btn btn-primary">Advanced Search</button>
                </div>
                <div class="cards-list">
                    ${jobs.map(job => `
                        <div class="job-card animate-up">
                            <div class="card-header">
                                <div>
                                    <h3>${job.title}</h3>
                                    <p class="text-muted">${job.company}</p>
                                </div>
                                <div class="company-logo-placeholder"></div>
                            </div>
                            <div class="job-tags">
                                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                            </div>
                            <div class="card-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                                <div>
                                    <span style="font-size: 0.9rem; font-weight: 600;">${job.salary}</span>
                                    <p class="text-muted" style="font-size: 0.8rem;">${job.location} • ${job.posted}</p>
                                </div>
                                <button class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.85rem;">View Details</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderPrep: (prep) => {
        return `
            <div class="section-container">
                <div class="section-header">
                    <h1 class="section-title">Preparation Hub</h1>
                    <p class="text-muted">Structured learning for your interviews</p>
                </div>
                <div class="prep-grid">
                    ${Object.entries(prep).map(([key, data]) => `
                        <div class="prep-topic-card" onclick="app.showPrepCategory('${key}')">
                            <div class="feature-icon" style="margin: 0 auto 1.5rem;"></div>
                            <h3>${data.title}</h3>
                            <p class="text-muted" style="margin-top: 0.5rem; font-size: 0.9rem;">${data.description}</p>
                            <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                                <span class="tag">${data.topics.length} Modules</span>
                                <span class="tag">Notes</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderPrepCategory: (title, topics) => {
        return `
            <div class="section-container">
                <div class="section-header" style="display: flex; align-items: center; gap: 1rem;">
                    <button class="btn btn-outline" onclick="window.location.hash='prep'" style="padding: 0.5rem;">←</button>
                    <div>
                        <h1 class="section-title">${title}</h1>
                    </div>
                </div>
                <div class="cards-list" style="grid-template-columns: 1fr;">
                    ${topics.map(topic => `
                        <div class="job-card" style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <h3 style="margin-bottom: 0.25rem;">${topic.name}</h3>
                                <p class="text-muted">${topic.notes}</p>
                            </div>
                            <div style="display: flex; gap: 1rem; align-items: center;">
                                <span class="tag">${topic.problems} Problems</span>
                                <button class="btn btn-primary">Start Learning</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderCompanies: (companies) => {
        return `
            <div class="section-container">
                <div class="section-header">
                    <h1 class="section-title">Company Insights</h1>
                    <p class="text-muted">Crack the code of top tech recruiters</p>
                </div>
                <div class="cards-list">
                    ${companies.map(company => `
                        <div class="company-card">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                                <h3 style="font-size: 1.5rem;">${company.name}</h3>
                                <span class="tag" style="background: rgba(14, 165, 233, 0.2); color: #0ea5e9;">${company.difficulty}</span>
                            </div>
                            <div style="margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                                <h4 style="font-size: 0.9rem; color: var(--primary-light); margin-bottom: 0.5rem; text-transform: uppercase;">Exam Pattern</h4>
                                <p style="font-size: 0.95rem;">${company.pattern}</p>
                            </div>
                            <div style="margin-bottom: 1rem;">
                                <h4 style="font-size: 0.9rem; color: var(--primary-light); margin-bottom: 0.5rem; text-transform: uppercase;">Syllabus</h4>
                                <p style="font-size: 0.95rem;">${company.syllabus}</p>
                            </div>
                            <div>
                                <h4 style="font-size: 0.9rem; color: var(--primary-light); margin-bottom: 0.5rem; text-transform: uppercase;">Eligibility</h4>
                                <p style="font-size: 0.95rem;">${company.eligibility}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderDSASheet: (sheet) => {
        return `
            <div class="section-container">
                <div class="section-header">
                    <h1 class="section-title">DSA Mastery Sheet</h1>
                    <p class="text-muted">Master data structures one topic at a time</p>
                </div>
                ${sheet.map(section => `
                    <div style="margin-bottom: 3rem;">
                        <h2 style="margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--primary); display: inline-block;">${section.topic}</h2>
                        <div class="cards-list">
                            ${section.problems.map(problem => `
                                <div class="job-card" style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem;">
                                    <h3>${problem.name}</h3>
                                    <div style="display: flex; gap: 1rem; align-items: center;">
                                        <span class="tag" style="color: ${problem.difficulty === 'Easy' ? '#10b981' : (problem.difficulty === 'Medium' ? '#f59e0b' : '#ef4444')}">${problem.difficulty}</span>
                                        <a href="${problem.link}" class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.85rem;" target="_blank">Practice</a>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
};
