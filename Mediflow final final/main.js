// Main JavaScript file for MediFlow

document.addEventListener('DOMContentLoaded', function() {
    // Initialize any components that need to be set up
    initializeNavigation();
    
    // Check if user is logged in
    checkLoginStatus();
    
    // Add event listeners for specific pages
    addPageSpecificListeners();
});

// Function to initialize navigation
function initializeNavigation() {
    // Mobile navigation toggle (for responsive design)
    const mobileNavToggle = document.createElement('button');
    mobileNavToggle.classList.add('mobile-nav-toggle');
    mobileNavToggle.innerHTML = '<i class="fas fa-bars"></i>';
    
    const header = document.querySelector('header .container');
    const nav = document.querySelector('header nav');
    
    if (header && nav) {
        header.insertBefore(mobileNavToggle, nav);
        
        mobileNavToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.innerHTML = nav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
}

// Function to check login status
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('mediflow_logged_in');
    
    // If user is not logged in and trying to access protected pages, redirect to login
    const protectedPages = ['appointment.html', 'chat.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!isLoggedIn && protectedPages.includes(currentPage)) {
        // Store the page they were trying to access
        localStorage.setItem('mediflow_redirect_after_login', currentPage);
        window.location.href = 'login.html';
    }
}

// Function to add page-specific event listeners
function addPageSpecificListeners() {
    // Home page
    if (document.querySelector('.hero')) {
        const getStartedBtn = document.querySelector('.hero-buttons .primary-btn');
        if (getStartedBtn) {
            getStartedBtn.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'login.html';
            });
        }
        
        const learnMoreBtn = document.querySelector('.hero-buttons .secondary-btn');
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'about.html';
            });
        }
    }
    
    // Hospital preview section
    const hospitalCards = document.querySelectorAll('.hospital-card');
    hospitalCards.forEach(card => {
        const viewDetailsBtn = card.querySelector('.btn');
        if (viewDetailsBtn) {
            viewDetailsBtn.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'hospitals.html';
            });
        }
    });
    
    // AI Chat preview section
    const chatWithClaraBtn = document.querySelector('.ai-chat-content .btn');
    if (chatWithClaraBtn) {
        chatWithClaraBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'chat.html';
        });
    }
}

// Function to show a notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.classList.add('notification', type);
    notification.innerHTML = `
        <div class="notification-content">
            <p>${message}</p>
        </div>
        <button class="close-notification"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(notification);
    
    // Show the notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Add event listener to close button
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}