// Team credentials (change these to your desired email/password)
const TEAM_EMAIL = 'team@thinktankovate.com';
const TEAM_PASSWORD = 'innovate2024';

// DOM Elements
const loginScreen = document.getElementById('loginScreen');
const mainApp = document.getElementById('mainApp');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');
const ideaForm = document.getElementById('ideaForm');
const ideasContainer = document.getElementById('ideasContainer');
const companyFeedbackForm = document.getElementById('companyFeedbackForm');
const companyFeedbackContainer = document.getElementById('companyFeedbackContainer');
const categoryFilter = document.getElementById('categoryFilter');
const typeFilter = document.getElementById('typeFilter');

// Initialize app
function init() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showMainApp();
    } else {
        showLoginScreen();
    }
}

// Login handling
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    const password = document.getElementById('passwordInput').value;

    if (email === TEAM_EMAIL && password === TEAM_PASSWORD) {
        localStorage.setItem('isLoggedIn', 'true');
        showMainApp();
        loginError.textContent = '';
    } else {
        loginError.textContent = 'Invalid email or password';
    }
});

// Logout handling
logoutBtn.addEventListener('click', () => {
    localStorage.setItem('isLoggedIn', 'false');
    showLoginScreen();
    loginForm.reset();
});

// Show/hide screens
function showLoginScreen() {
    loginScreen.classList.remove('hidden');
    mainApp.classList.add('hidden');
}

function showMainApp() {
    loginScreen.classList.add('hidden');
    mainApp.classList.remove('hidden');
    loadIdeas();
}

// Idea submission
ideaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('ideaTitle').value;
    const description = document.getElementById('ideaDescription').value;
    const author = document.getElementById('authorName').value;

    const idea = {
        id: Date.now(),
        title,
        description,
        author,
        date: new Date().toLocaleDateString(),
        feedbacks: []
    };

    saveIdea(idea);
    ideaForm.reset();
    loadIdeas();
});

// Save idea to localStorage
function saveIdea(idea) {
    const ideas = getIdeas();
    ideas.unshift(idea);
    localStorage.setItem('ideas', JSON.stringify(ideas));
}

// Get all ideas from localStorage
function getIdeas() {
    const ideas = localStorage.getItem('ideas');
    return ideas ? JSON.parse(ideas) : [];
}

// Load and display ideas
function loadIdeas() {
    const ideas = getIdeas();
    ideasContainer.innerHTML = '';

    if (ideas.length === 0) {
        ideasContainer.innerHTML = '<p class="no-ideas">No ideas yet. Be the first to share!</p>';
        return;
    }

    ideas.forEach(idea => {
        const ideaCard = createIdeaCard(idea);
        ideasContainer.appendChild(ideaCard);
    });
}

// Create idea card element
function createIdeaCard(idea) {
    const card = document.createElement('div');
    card.className = 'idea-card';
    
    card.innerHTML = `
        <div class="idea-header">
            <div>
                <h3 class="idea-title">${idea.title}</h3>
                <p class="idea-meta">By ${idea.author} • ${idea.date}</p>
            </div>
            <button class="delete-btn" onclick="deleteIdea(${idea.id})">Delete</button>
        </div>
        <p class="idea-description">${idea.description}</p>
        
        <div class="feedback-section">
            <h3>💬 Feedback</h3>
            <div class="feedback-form">
                <input type="text" placeholder="Your name" id="feedbackName-${idea.id}">
                <textarea placeholder="Share your feedback..." id="feedbackText-${idea.id}"></textarea>
                <button onclick="addFeedback(${idea.id})">Send</button>
            </div>
            <div class="feedback-list" id="feedbackList-${idea.id}">
                ${renderFeedbacks(idea.feedbacks)}
            </div>
        </div>
    `;
    
    return card;
}

// Render feedbacks
function renderFeedbacks(feedbacks) {
    if (feedbacks.length === 0) {
        return '<p style="color: #888; font-style: italic;">No feedback yet</p>';
    }
    
    return feedbacks.map(feedback => `
        <div class="feedback-item">
            <div class="feedback-author">${feedback.author}</div>
            <div class="feedback-text">${feedback.text}</div>
            <div class="feedback-date">${feedback.date}</div>
        </div>
    `).join('');
}

// Add feedback to idea
function addFeedback(ideaId) {
    const nameInput = document.getElementById(`feedbackName-${ideaId}`);
    const textInput = document.getElementById(`feedbackText-${ideaId}`);
    
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    
    if (!name || !text) {
        alert('Please fill in both name and feedback');
        return;
    }
    
    const ideas = getIdeas();
    const ideaIndex = ideas.findIndex(i => i.id === ideaId);
    
    if (ideaIndex !== -1) {
        const feedback = {
            author: name,
            text: text,
            date: new Date().toLocaleDateString()
        };
        
        ideas[ideaIndex].feedbacks.push(feedback);
        localStorage.setItem('ideas', JSON.stringify(ideas));
        
        nameInput.value = '';
        textInput.value = '';
        loadIdeas();
    }
}

// Delete idea
function deleteIdea(ideaId) {
    if (confirm('Are you sure you want to delete this idea?')) {
        const ideas = getIdeas();
        const filteredIdeas = ideas.filter(i => i.id !== ideaId);
        localStorage.setItem('ideas', JSON.stringify(filteredIdeas));
        loadIdeas();
    }
}

// Tab switching
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;
        
        // Update active tab button
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update active content
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        if (tabName === 'innovations') {
            document.getElementById('innovationsTab').classList.add('active');
        } else if (tabName === 'feedback') {
            document.getElementById('feedbackTab').classList.add('active');
            loadCompanyFeedback();
        }
    });
});

// Company Feedback submission
companyFeedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const author = document.getElementById('feedbackAuthor').value;
    const category = document.getElementById('feedbackCategory').value;
    const subject = document.getElementById('feedbackSubject').value;
    const message = document.getElementById('feedbackMessage').value;
    const type = document.querySelector('input[name="feedbackType"]:checked').value;

    const feedback = {
        id: Date.now(),
        author,
        category,
        subject,
        message,
        type,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    };

    saveCompanyFeedback(feedback);
    companyFeedbackForm.reset();
    loadCompanyFeedback();
    
    // Show success message
    alert('Thank you! Your feedback has been submitted successfully.');
});

// Save company feedback to localStorage
function saveCompanyFeedback(feedback) {
    const feedbacks = getCompanyFeedbacks();
    feedbacks.unshift(feedback);
    localStorage.setItem('companyFeedbacks', JSON.stringify(feedbacks));
}

// Get all company feedbacks from localStorage
function getCompanyFeedbacks() {
    const feedbacks = localStorage.getItem('companyFeedbacks');
    return feedbacks ? JSON.parse(feedbacks) : [];
}

// Load and display company feedbacks
function loadCompanyFeedback() {
    const feedbacks = getCompanyFeedbacks();
    const categoryFilterValue = categoryFilter.value;
    const typeFilterValue = typeFilter.value;
    
    // Filter feedbacks
    let filteredFeedbacks = feedbacks;
    if (categoryFilterValue !== 'all') {
        filteredFeedbacks = filteredFeedbacks.filter(f => f.category === categoryFilterValue);
    }
    if (typeFilterValue !== 'all') {
        filteredFeedbacks = filteredFeedbacks.filter(f => f.type === typeFilterValue);
    }
    
    companyFeedbackContainer.innerHTML = '';

    if (filteredFeedbacks.length === 0) {
        companyFeedbackContainer.innerHTML = '<div class="no-feedback">No feedback found. Be the first to share your thoughts!</div>';
        return;
    }

    filteredFeedbacks.forEach(feedback => {
        const feedbackCard = createCompanyFeedbackCard(feedback);
        companyFeedbackContainer.appendChild(feedbackCard);
    });
}

// Create company feedback card element
function createCompanyFeedbackCard(feedback) {
    const card = document.createElement('div');
    card.className = 'company-feedback-card';
    
    const categoryLabels = {
        workplace: 'Workplace Environment',
        management: 'Management & Leadership',
        processes: 'Processes & Procedures',
        culture: 'Company Culture',
        benefits: 'Benefits & Compensation',
        tools: 'Tools & Resources',
        communication: 'Communication',
        other: 'Other'
    };
    
    const typeIcons = {
        suggestion: '💡',
        concern: '⚠️',
        appreciation: '👏',
        complaint: '🚨'
    };
    
    card.innerHTML = `
        <div class="feedback-card-header">
            <div class="feedback-card-info">
                <h3 class="feedback-card-subject">${feedback.subject}</h3>
                <div class="feedback-card-meta">
                    <span class="meta-item">
                        <span class="feedback-type-badge ${feedback.type}">
                            ${typeIcons[feedback.type]} ${feedback.type.charAt(0).toUpperCase() + feedback.type.slice(1)}
                        </span>
                    </span>
                    <span class="meta-item">
                        <span class="feedback-category-badge">
                            ${categoryLabels[feedback.category]}
                        </span>
                    </span>
                </div>
            </div>
            <button class="delete-btn" onclick="deleteCompanyFeedback(${feedback.id})">Delete</button>
        </div>
        <p class="feedback-card-message">${feedback.message}</p>
        <div class="feedback-card-footer">
            <div class="feedback-author-info">
                Submitted by <span class="feedback-author-name">${feedback.author}</span>
            </div>
            <div class="feedback-author-info">
                ${feedback.date} at ${feedback.time}
            </div>
        </div>
    `;
    
    return card;
}

// Delete company feedback
function deleteCompanyFeedback(feedbackId) {
    if (confirm('Are you sure you want to delete this feedback?')) {
        const feedbacks = getCompanyFeedbacks();
        const filteredFeedbacks = feedbacks.filter(f => f.id !== feedbackId);
        localStorage.setItem('companyFeedbacks', JSON.stringify(filteredFeedbacks));
        loadCompanyFeedback();
    }
}

// Filter event listeners
categoryFilter.addEventListener('change', loadCompanyFeedback);
typeFilter.addEventListener('change', loadCompanyFeedback);

// Initialize on page load
init();
