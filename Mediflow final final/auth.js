// JavaScript for Authentication pages

document.addEventListener('DOMContentLoaded', function() {
    // Initialize auth page components
    initAuthTabs();
    initAuthForms();
});

// Function to initialize auth tabs
function initAuthTabs() {
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    const switchToRegisterLink = document.getElementById('switch-to-register');
    const switchToLoginLink = document.getElementById('switch-to-login');
    
    // Tab click handler
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and forms
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(form => form.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(tabId + '-form').classList.add('active');
        });
    });
    
    // Switch to register link
    if (switchToRegisterLink) {
        switchToRegisterLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find and click the register tab
            const registerTab = document.querySelector('.auth-tab[data-tab="register"]');
            if (registerTab) {
                registerTab.click();
            }
        });
    }
    
    // Switch to login link
    if (switchToLoginLink) {
        switchToLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find and click the login tab
            const loginTab = document.querySelector('.auth-tab[data-tab="login"]');
            if (loginTab) {
                loginTab.click();
            }
        });
    }
}

// Function to initialize auth forms
function initAuthForms() {
    const loginForm = document.getElementById('login-form-element');
    const registerForm = document.getElementById('register-form-element');
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    
    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Validate form
            if (!email || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate API call to login
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                // Reset button
                submitBtn.innerHTML = 'Login';
                submitBtn.disabled = false;
                
                // Simulate successful login
                localStorage.setItem('mediflow_logged_in', 'true');
                localStorage.setItem('mediflow_user_email', email);
                
                // Show success notification
                showNotification('Login successful! Redirecting...', 'success');
                
                // Redirect to appropriate page
                setTimeout(function() {
                    const redirectPage = localStorage.getItem('mediflow_redirect_after_login') || 'index.html';
                    localStorage.removeItem('mediflow_redirect_after_login');
                    window.location.href = redirectPage;
                }, 1500);
            }, 1500);
        });
    }
    
    // Register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const phone = document.getElementById('register-phone').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            const termsCheckbox = document.getElementById('terms-checkbox').checked;
            
            // Validate form
            if (!name || !email || !phone || !password || !confirmPassword) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            if (!termsCheckbox) {
                showNotification('Please agree to the Terms of Service and Privacy Policy', 'error');
                return;
            }
            
            // Simulate API call to register
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                // Reset button
                submitBtn.innerHTML = 'Register';
                submitBtn.disabled = false;
                
                // Simulate successful registration
                localStorage.setItem('mediflow_logged_in', 'true');
                localStorage.setItem('mediflow_user_email', email);
                localStorage.setItem('mediflow_user_name', name);
                
                // Show success notification
                showNotification('Registration successful! Redirecting...', 'success');
                
                // Redirect to home page
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1500);
        });
    }
    
    // Forgot password link
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            // Simulate API call to send password reset email
            forgotPasswordLink.textContent = 'Sending...';
            forgotPasswordLink.style.pointerEvents = 'none';
            
            setTimeout(function() {
                // Reset link
                forgotPasswordLink.textContent = 'Forgot password?';
                forgotPasswordLink.style.pointerEvents = 'auto';
                
                // Show success notification
                showNotification('Password reset email sent! Please check your inbox.', 'success');
            }, 1500);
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