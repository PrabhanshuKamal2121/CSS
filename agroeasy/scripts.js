// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Loading Screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // Field Grid Generation
    const fieldGrid = document.querySelector('.field-grid');
    if (fieldGrid) {
        const colors = ['#FFC107', '#4CAF50', '#E0E0E0']; // ready, planted, empty
        for (let i = 0; i < 20; i++) {
            const cell = document.createElement('div');
            cell.classList.add('field-cell');
            // Random color for demonstration
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            cell.style.backgroundColor = randomColor;
            fieldGrid.appendChild(cell);
        }
    }

    // Gauge Chart Animation
    const gaugeFill = document.querySelector('.gauge-fill');
    if (gaugeFill) {
        setTimeout(() => {
            gaugeFill.style.transform = 'rotate(135deg)'; // 75% fill
        }, 500);
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.1)';
            }
        });
    }

    // Auth Modal
    const loginBtn = document.getElementById('login-btn');
    const authModal = document.getElementById('auth-modal');
    const closeBtn = document.querySelector('.close-btn');
    const loginToggle = document.getElementById('login-toggle');
    const signupToggle = document.getElementById('signup-toggle');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const getStartedBtn = document.getElementById('get-started-btn');
    const exploreBtn = document.getElementById('explore-btn');
    
    // Function to open modal
    function openModal() {
        authModal.classList.add('active');
    }
    
    // Function to close modal
    function closeModal() {
        authModal.classList.remove('active');
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', openModal);
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', openModal);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === authModal) {
            closeModal();
        }
    });
    
    // Toggle between login and signup forms
    if (loginToggle && signupToggle) {
        loginToggle.addEventListener('click', function() {
            loginToggle.classList.add('active');
            signupToggle.classList.remove('active');
            loginForm.classList.remove('hidden');
            signupForm.classList.add('hidden');
        });
        
        signupToggle.addEventListener('click', function() {
            signupToggle.classList.add('active');
            loginToggle.classList.remove('active');
            signupForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
        });
    }
    
    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Simple validation
            if (email && password) {
                // Simulate successful login
                closeModal();
                
                // Hide login button, show user profile
                if (loginBtn) loginBtn.classList.add('hidden');
                const userProfile = document.getElementById('user-profile');
                if (userProfile) {
                    userProfile.classList.remove('hidden');
                    const username = document.querySelector('.username');
                    username.textContent = email.split('@')[0];
                }
                
                // Show success message
                showNotification('Login successful!', 'success');
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        });
    }
    
    // Handle signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('signup-confirm-password').value;
            
            // Simple validation
            if (name && email && password) {
                if (password !== confirmPassword) {
                    showNotification('Passwords do not match', 'error');
                    return;
                }
                
                // Simulate successful signup
                closeModal();
                
                // Hide login button, show user profile
                if (loginBtn) loginBtn.classList.add('hidden');
                const userProfile = document.getElementById('user-profile');
                if (userProfile) {
                    userProfile.classList.remove('hidden');
                    const username = document.querySelector('.username');
                    username.textContent = name;
                }
                
                // Show success message
                showNotification('Account created successfully!', 'success');
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        });
    }
    
    // Handle logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Hide user profile, show login button
            const userProfile = document.getElementById('user-profile');
            if (userProfile) userProfile.classList.add('hidden');
            if (loginBtn) loginBtn.classList.remove('hidden');
            
            // Show success message
            showNotification('Logged out successfully!', 'success');
        });
    }
    
    // Smooth scroll to solutions section
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const solutionsSection = document.getElementById('solutions');
            if (solutionsSection) {
                solutionsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Chatbot functionality
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbot = document.getElementById('chatbot');
    const minimizeBtn = document.querySelector('.minimize-btn');
    const chatCloseBtn = document.querySelector('.chatbot-header .close-btn');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.querySelector('.chat-messages');
    const optionBtns = document.querySelectorAll('.option-btn');
    
    // Toggle chatbot visibility
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', function() {
            if (chatbot.style.display === 'block') {
                chatbot.style.display = 'none';
            } else {
                chatbot.style.display = 'block';
            }
        });
    }
    
    // Minimize chatbot
    if (minimizeBtn) {
        minimizeBtn.addEventListener('click', function() {
            chatbot.style.display = 'none';
        });
    }
    
    // Close chatbot
    if (chatCloseBtn) {
        chatCloseBtn.addEventListener('click', function() {
            chatbot.style.display = 'none';
        });
    }
    
    // Send message function
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Simulate bot response after a delay
            setTimeout(() => {
                let botResponse = "I'm analyzing your query. Please select one of the options below for AI-powered assistance.";
                addMessage(botResponse, 'bot');
            }, 1000);
        }
    }
    
    // Add message to chat
    function addMessage(message, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);
        
        const messageContent = document.createElement('div');
        messageContent.classList.add('message-content');
        messageContent.innerHTML = `<p>${message}</p>`;
        
        messageElement.appendChild(messageContent);
        chatMessages.appendChild(messageElement);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Send message on button click
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    // Send message on Enter key
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Handle option button clicks
    if (optionBtns) {
        optionBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const option = this.dataset.option;
                let message = '';
                let response = '';
                
                switch (option) {
                    case 'crop-monitoring':
                        message = 'I need help with AI Crop Monitoring';
                        response = 'Our AI Crop Monitoring system can analyze your crops using satellite imagery, drone footage, or uploaded images. Would you like to proceed with crop analysis?';
                        break;
                    case 'climate-prediction':
                        message = 'I need help with AI Climate Prediction';
                        response = 'Our AI Climate Prediction system provides weather forecasting and field action reports. Would you like to check the weather forecast for your crops?';
                        break;
                    case 'market-prediction':
                        message = 'I need help with AI Market Prediction';
                        response = 'Our AI Market Prediction system analyzes market trends and provides price forecasting. Would you like to see current market trends for your crops?';
                        break;
                }
                
                addMessage(message, 'user');
                
                setTimeout(() => {
                    addMessage(response, 'bot');
                }, 1000);
            });
        });
    }

    // Notification system
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.classList.add('notification', type);
        notification.innerHTML = `
            <div class="notification-content">
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
        
        // Close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
    }
    
    // Add notification styles
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: var(--border-radius);
            background-color: white;
            box-shadow: var(--box-shadow);
            display: flex;
            align-items: center;
            justify-content: space-between;
            transform: translateX(120%);
            transition: transform 0.3s ease;
            z-index: 1000;
            max-width: 350px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.success {
            border-left: 4px solid var(--success);
        }
        
        .notification.error {
            border-left: 4px solid var(--danger);
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 20px;
            cursor: pointer;
            margin-left: 10px;
        }
    `;
    document.head.appendChild(notificationStyles);
});