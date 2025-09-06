// Login Modal Toggle
const loginToggle = document.getElementById('login-toggle');
const loginModal = document.getElementById('login-modal');
const closeBtn = document.querySelector('.close-btn');

loginToggle.addEventListener('click', () => {
    const isExpanded = loginToggle.getAttribute('aria-expanded') === 'true';
    loginToggle.setAttribute('aria-expanded', !isExpanded);
    loginModal.setAttribute('aria-hidden', isExpanded);
});

closeBtn.addEventListener('click', () => {
    loginToggle.setAttribute('aria-expanded', 'false');
    loginModal.setAttribute('aria-hidden', 'true');
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginToggle.setAttribute('aria-expanded', 'false');
        loginModal.setAttribute('aria-hidden', 'true');
    }
});

// Course View Toggle
const gridViewBtn = document.querySelector('.view-options button:first-child');
const listViewBtn = document.querySelector('.view-options button:last-child');
const courseGrid = document.querySelector('.course-grid');

gridViewBtn.addEventListener('click', () => {
    gridViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    courseGrid.classList.remove('list-view');
});

listViewBtn.addEventListener('click', () => {
    listViewBtn.classList.add('active');
    gridViewBtn.classList.remove('active');
    courseGrid.classList.add('list-view');
});

// Form Submission
const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // In a real application, you would validate and send to server
    console.log('Login attempted with:', { email, password });
    
    // For demo purposes, just update the username
    const username = email.split('@')[0];
    document.getElementById('username').textContent = username;
    
    // Close modal
    loginToggle.setAttribute('aria-expanded', 'false');
    loginModal.setAttribute('aria-hidden', 'true');
    
    // Reset form
    loginForm.reset();
    
    // Show welcome message (in a real app, you'd redirect or update UI)
    alert(`Welcome back, ${username}!`);
});

// Accessibility enhancements
document.addEventListener('keydown', (e) => {
    // Close modal on ESC
    if (e.key === 'Escape' && loginModal.getAttribute('aria-hidden') === 'false') {
        loginToggle.setAttribute('aria-expanded', 'false');
        loginModal.setAttribute('aria-hidden', 'true');
    }
});