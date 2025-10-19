// ========================================
// COURSE DATA
// ========================================
const courses = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        shortDescription: "Master HTML, CSS, and JavaScript to build modern, responsive websites from scratch.",
        description: "Learn the core technologies that power the modern web. This comprehensive course covers HTML5 for structure, CSS3 for styling, and JavaScript for interactivity. Build real projects and develop a strong foundation in web development.",
        image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80",
        duration: "8 weeks",
        level: "Beginner",
        lessons: [
            { id: 1, title: "Introduction to HTML5", duration: "45 min" },
            { id: 2, title: "CSS Fundamentals and Flexbox", duration: "60 min" },
            { id: 3, title: "Responsive Design with CSS Grid", duration: "55 min" },
            { id: 4, title: "JavaScript Basics and DOM Manipulation", duration: "70 min" },
            { id: 5, title: "ES6+ Modern JavaScript Features", duration: "65 min" },
            { id: 6, title: "Building Your First Interactive Website", duration: "90 min" },
        ]
    },
    {
        id: 2,
        title: "Data Science Basics",
        shortDescription: "Explore data analysis, visualization, and machine learning fundamentals with Python.",
        description: "Dive into the world of data science with Python. Learn statistical analysis, data visualization with popular libraries, and get introduced to machine learning concepts. Perfect for beginners looking to enter the field of data science.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
        duration: "10 weeks",
        level: "Intermediate",
        lessons: [
            { id: 1, title: "Python for Data Science", duration: "50 min" },
            { id: 2, title: "NumPy and Pandas Essentials", duration: "75 min" },
            { id: 3, title: "Data Visualization with Matplotlib", duration: "60 min" },
            { id: 4, title: "Statistical Analysis Fundamentals", duration: "70 min" },
            { id: 5, title: "Introduction to Machine Learning", duration: "80 min" },
            { id: 6, title: "Real-World Data Science Project", duration: "120 min" },
        ]
    },
    {
        id: 3,
        title: "Digital Marketing Essentials",
        shortDescription: "Learn proven strategies for social media, SEO, content marketing, and analytics.",
        description: "Master the essential digital marketing skills needed in today's connected world. From SEO and content marketing to social media strategies and analytics, this course provides practical knowledge you can apply immediately.",
        image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80", 
        level: "Beginner",
        lessons: [
            { id: 1, title: "Digital Marketing Landscape", duration: "40 min" },
            { id: 2, title: "SEO Best Practices", duration: "65 min" },
            { id: 3, title: "Content Marketing Strategy", duration: "55 min" },
            { id: 4, title: "Social Media Marketing", duration: "60 min" },
            { id: 5, title: "Email Marketing Fundamentals", duration: "50 min" },
            { id: 6, title: "Analytics and Performance Tracking", duration: "70 min" },
        ]
    },
    {
        id: 4,
        title: "UI/UX Design Principles",
        shortDescription: "Create beautiful, user-centered designs with modern design thinking and tools.",
        description: "Learn the principles of great user interface and user experience design. Understand design thinking, user research, prototyping, and best practices for creating intuitive, accessible digital experiences.",
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        duration: "7 weeks",
        level: "Beginner",
        lessons: [
            { id: 1, title: "Introduction to Design Thinking", duration: "45 min" },
            { id: 2, title: "User Research and Personas", duration: "60 min" },
            { id: 3, title: "Wireframing and Prototyping", duration: "75 min" },
            { id: 4, title: "Visual Design Principles", duration: "65 min" },
            { id: 5, title: "Interaction Design Patterns", duration: "70 min" },
            { id: 6, title: "Accessibility and Inclusive Design", duration: "55 min" },
        ]
    },
];

// ========================================
// STATE MANAGEMENT
// ========================================
let completedCourses = JSON.parse(localStorage.getItem('completedCourses')) || [];

// ========================================
// DOM ELEMENTS
// ========================================
const homePage = document.getElementById('home-page');
const courseDetailPage = document.getElementById('course-detail-page');
const coursesGrid = document.getElementById('courses-grid');
const courseDetailContent = document.getElementById('course-detail-content');
const backButton = document.querySelector('.back-button');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Chatbot elements
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotForm = document.querySelector('.chatbot-input-form');

// ========================================
// INITIALIZE APP
// ========================================
function init() {
    renderCourses();
    setupEventListeners();
    setupChatbot();
    
    // Announce page load for screen readers
    announceToScreenReader('VibeLearn e-learning platform loaded. Browse courses or use navigation to explore.');
}

// ========================================
// RENDER COURSES
// ========================================
function renderCourses() {
    coursesGrid.innerHTML = courses.map(course => `
        <article class="course-card" role="listitem" data-course-id="${course.id}" tabindex="0">
            <img 
                src="${course.image}" 
                alt="${course.title} course banner" 
                class="course-image"
                loading="lazy"
            >
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.shortDescription}</p>
                <div class="course-meta">
                    <span aria-label="Duration">
                        ⏱️ ${course.duration}
                    </span>
                    <span aria-label="Level">
                        📊 ${course.level}
                    </span>
                </div>
            </div>
        </article>
    `).join('');
    
    // Add click and keyboard event listeners to course cards
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => openCourseDetail(card.dataset.courseId));
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openCourseDetail(card.dataset.courseId);
            }
        });
    });
}

// ========================================
// OPEN COURSE DETAIL
// ========================================
function openCourseDetail(courseId) {
    const course = courses.find(c => c.id === parseInt(courseId));
    if (!course) return;
    
    const isCompleted = completedCourses.includes(course.id);
    
    courseDetailContent.innerHTML = `
        <img 
            src="${course.image}" 
            alt="${course.title} detailed banner" 
            class="detail-banner"
        >
        <div class="detail-content">
            <div class="course-badges">
                <span class="badge badge-primary" aria-label="Level: ${course.level}">
                    📊 ${course.level}
                </span>
                <span class="badge badge-muted" aria-label="Duration: ${course.duration}">
                    ⏱️ ${course.duration}
                </span>
                ${isCompleted ? '<span class="badge badge-success" aria-label="Course completed">✓ Completed</span>' : ''}
            </div>
            
            <h1>${course.title}</h1>
            <p class="detail-description">${course.description}</p>
            
            <section class="curriculum-section" aria-labelledby="curriculum-heading">
                <h2 id="curriculum-heading">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                    </svg>
                    Course Curriculum
                </h2>
                
                <ul class="lessons-list" role="list" aria-label="Course lessons">
                    ${course.lessons.map((lesson, index) => `
                        <li class="lesson-item">
                            <div class="lesson-info">
                                <span class="lesson-number" aria-label="Lesson ${index + 1}">${index + 1}</span>
                                <span>${lesson.title}</span>
                            </div>
                            <span class="lesson-duration">${lesson.duration}</span>
                        </li>
                    `).join('')}
                </ul>
            </section>
            
            <button 
                class="btn ${isCompleted ? 'btn-success' : 'btn-primary'}" 
                id="complete-btn"
                aria-pressed="${isCompleted}"
            >
                ${isCompleted ? '✓ Completed' : 'Mark as Completed'}
            </button>
        </div>
    `;
    
    // Setup complete button
    const completeBtn = document.getElementById('complete-btn');
    completeBtn.addEventListener('click', () => toggleCourseCompletion(course.id));
    
    // Switch pages
    homePage.classList.remove('active');
    courseDetailPage.classList.add('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Announce to screen readers
    announceToScreenReader(`Viewing ${course.title} course details`);
}

// ========================================
// TOGGLE COURSE COMPLETION
// ========================================
function toggleCourseCompletion(courseId) {
    const index = completedCourses.indexOf(courseId);
    
    if (index === -1) {
        // Mark as completed
        completedCourses.push(courseId);
        showNotification('Course marked as completed! 🎉 Great job!', 'success');
        announceToScreenReader('Course marked as completed');
    } else {
        // Unmark
        completedCourses.splice(index, 1);
        showNotification('Course unmarked from completed list', 'info');
        announceToScreenReader('Course removed from completed list');
    }
    
    // Save to localStorage
    localStorage.setItem('completedCourses', JSON.stringify(completedCourses));
    
    // Re-render detail page
    const course = courses.find(c => c.id === courseId);
    if (course) {
        openCourseDetail(courseId);
    }
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#6BA368' : '#4A6FA5'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.12);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// EVENT LISTENERS
// ========================================
function setupEventListeners() {
    // Back button
    backButton.addEventListener('click', () => {
        homePage.classList.add('active');
        courseDetailPage.classList.remove('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        announceToScreenReader('Returned to courses list');
    });
    
    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isExpanded = navLinks.classList.contains('active');
        mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
        announceToScreenReader(isExpanded ? 'Menu opened' : 'Menu closed');
    });
    
    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ========================================
// AI CHATBOT
// ========================================
function setupChatbot() {
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.add('active');
        chatbotWindow.setAttribute('aria-hidden', 'false');
        chatbotInput.focus();
        announceToScreenReader('Chatbot opened');
    });
    
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
        chatbotWindow.setAttribute('aria-hidden', 'true');
        announceToScreenReader('Chatbot closed');
    });
    
    chatbotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = chatbotInput.value.trim();
        if (!message) return;
        
        // Add user message
        addChatMessage(message, 'user');
        chatbotInput.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const response = getAIResponse(message);
            addChatMessage(response, 'bot');
        }, 500);
    });
}

function addChatMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    messageDiv.innerHTML = `<p>${text}</p>`;
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    
    announceToScreenReader(`${sender === 'user' ? 'You said' : 'Bot replied'}: ${text}`);
}

// Simple AI response logic
function getAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Course recommendations
    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('which course')) {
        return "I'd recommend starting with our Web Development Fundamentals course if you're new to coding! It covers HTML, CSS, and JavaScript - the building blocks of the web. 🚀";
    }
    
    // About courses
    if (lowerMessage.includes('data science')) {
        return "Our Data Science Basics course is perfect for beginners! You'll learn Python, data analysis, visualization, and get introduced to machine learning. It takes about 10 weeks to complete. 📊";
    }
    
    if (lowerMessage.includes('marketing') || lowerMessage.includes('seo')) {
        return "Digital Marketing Essentials covers SEO, social media, content strategy, and analytics. It's a 6-week beginner-friendly course that teaches practical skills you can use right away! 📱";
    }
    
    if (lowerMessage.includes('design') || lowerMessage.includes('ui') || lowerMessage.includes('ux')) {
        return "UI/UX Design Principles teaches you how to create beautiful, user-friendly designs. You'll learn design thinking, prototyping, and accessibility in 7 weeks! 🎨";
    }
    
    // Study tips
    if (lowerMessage.includes('study') || lowerMessage.includes('learn') || lowerMessage.includes('tip')) {
        return "Here's a study tip: Break your learning into focused 25-minute sessions with 5-minute breaks (Pomodoro technique). Stay consistent, take notes, and practice what you learn! 📚✨";
    }
    
    // Progress tracking
    if (lowerMessage.includes('progress') || lowerMessage.includes('completed')) {
        const completedCount = completedCourses.length;
        return completedCount > 0 
            ? `You've completed ${completedCount} course${completedCount > 1 ? 's' : ''}! Great progress! 🎉` 
            : "You haven't completed any courses yet. Browse our courses and mark them complete as you finish! 💪";
    }
    
    // Greetings
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! 👋 I'm here to help you with course recommendations, study tips, and answering questions about VibeLearn. How can I assist you today?";
    }
    
    // Thank you
    if (lowerMessage.includes('thank')) {
        return "You're welcome! Happy learning! If you have more questions, I'm always here to help. 😊";
    }
    
    // Default response
    return "I can help you with course recommendations, study tips, and information about our learning platform. Try asking me about specific courses, or for study advice! 🤔";
}

// ========================================
// ACCESSIBILITY HELPERS
// ========================================
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.className = 'sr-only';
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Log for debugging
console.log('VibeLearn initialized successfully! 🎓');
console.log('Completed courses:', completedCourses);