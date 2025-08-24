// JavaScript for Emergency page

// Declare google variable
let google;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize emergency page components
    initEmergencyForm();
    initChatModal();
});

// Function to initialize emergency form
function initEmergencyForm() {
    const emergencyForm = document.getElementById('emergency-request-form');
    const enableLocationBtn = document.getElementById('enable-location');
    const locationStatus = document.getElementById('location-status');
    const ambulanceTracking = document.getElementById('ambulance-tracking');
    
    // Location coordinates
    let userLocation = null;
    
    // Enable location button click handler
    if (enableLocationBtn) {
        enableLocationBtn.addEventListener('click', function() {
            if (navigator.geolocation) {
                locationStatus.textContent = 'Requesting location access...';
                locationStatus.style.color = '#f59e0b'; // Amber color
                
                navigator.geolocation.getCurrentPosition(
                    // Success callback
                    function(position) {
                        userLocation = {
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        };
                        
                        locationStatus.textContent = 'Location services enabled';
                        locationStatus.style.color = '#10b981'; // Green color
                        enableLocationBtn.textContent = 'Location Enabled';
                        enableLocationBtn.disabled = true;
                    },
                    // Error callback
                    function(error) {
                        console.error('Error getting location:', error);
                        locationStatus.textContent = 'Failed to get location. Please try again.';
                        locationStatus.style.color = '#ef4444'; // Red color
                    }
                );
            } else {
                locationStatus.textContent = 'Geolocation is not supported by your browser';
                locationStatus.style.color = '#ef4444'; // Red color
            }
        });
    }
    
    // Form submission handler
    if (emergencyForm) {
        emergencyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const phoneNumber = document.getElementById('phone').value;
            
            // Validate form
            if (!phoneNumber) {
                showNotification('Please enter your phone number', 'error');
                return;
            }
            
            if (!userLocation) {
                showNotification('Please enable location services', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = emergencyForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Requesting...';
            submitBtn.disabled = true;
            
            // Simulate API call to request ambulance
            setTimeout(function() {
                // Hide form and show tracking
                document.querySelector('.emergency-form').style.display = 'none';
                ambulanceTracking.classList.remove('hidden');
                
                // Initialize map
                initMap(userLocation);
                
                // Show success notification
                showNotification('Ambulance dispatched! ETA: 8 minutes', 'success');
            }, 2000);
        });
    }
}

// Function to initialize map
function initMap(userLocation) {
    const mapElement = document.getElementById('map');
    
    if (mapElement && userLocation) {
        // Create map centered at user location
        const map = new google.maps.Map(mapElement, {
            center: userLocation,
            zoom: 14
        });
        
        // Add marker for user location
        const userMarker = new google.maps.Marker({
            position: userLocation,
            map: map,
            title: 'Your Location',
            icon: {
                url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
            }
        });
        
        // Add marker for ambulance location (simulated)
        const ambulanceLocation = {
            lat: userLocation.lat + 0.01,
            lng: userLocation.lng - 0.01
        };
        
        const ambulanceMarker = new google.maps.Marker({
            position: ambulanceLocation,
            map: map,
            title: 'Ambulance',
            icon: {
                url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
            }
        });
        
        // Simulate ambulance movement
        simulateAmbulanceMovement(map, ambulanceMarker, userLocation);
    }
}

// Function to simulate ambulance movement
function simulateAmbulanceMovement(map, ambulanceMarker, userLocation) {
    const steps = 20;
    let step = 0;
    
    const initialPosition = ambulanceMarker.getPosition();
    const latDiff = (userLocation.lat - initialPosition.lat()) / steps;
    const lngDiff = (userLocation.lng - initialPosition.lng()) / steps;
    
    const interval = setInterval(function() {
        step++;
        
        if (step <= steps) {
            const newPosition = new google.maps.LatLng(
                initialPosition.lat() + latDiff * step,
                initialPosition.lng() + lngDiff * step
            );
            
            ambulanceMarker.setPosition(newPosition);
            
            // Update ETA
            const remainingMinutes = Math.ceil(8 * (steps - step) / steps);
            document.getElementById('eta').textContent = remainingMinutes + ' minutes';
        } else {
            clearInterval(interval);
            document.getElementById('eta').textContent = 'Arrived';
            showNotification('Ambulance has arrived at your location', 'success');
        }
    }, 1000);
}

// Function to initialize chat modal
function initChatModal() {
    const openChatBtn = document.getElementById('open-chat');
    const chatModal = document.getElementById('chat-modal');
    const closeChatBtn = document.getElementById('close-chat');
    const sendMessageBtn = document.getElementById('send-message');
    const userMessageInput = document.getElementById('user-message');
    const chatMessages = document.getElementById('chat-messages');
    
    // Emergency responses for the chatbot
    const emergencyResponses = [
        "Stay calm and take deep breaths. Help is on the way.",
        "Make sure the patient is in a comfortable position. If they're conscious, keep them calm.",
        "If the patient is unconscious but breathing, place them in the recovery position (on their side).",
        "Don't give the patient anything to eat or drink while waiting for the ambulance.",
        "If there's bleeding, apply direct pressure to the wound with a clean cloth or bandage.",
        "The ambulance is equipped with advanced life support equipment and trained paramedics.",
        "Please stay on the line. I'm here to help until the ambulance arrives.",
        "Is the patient responsive? Can you describe their current condition?",
        "Are there any changes in the patient's condition that I should know about?",
        "The ambulance is getting closer. They'll be with you very soon."
    ];
    
    // Open chat modal
    if (openChatBtn) {
        openChatBtn.addEventListener('click', function() {
            if (chatModal) {
                chatModal.style.display = 'block';
            }
        });
    }
    
    // Close chat modal
    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', function() {
            if (chatModal) {
                chatModal.style.display = 'none';
            }
        });
    }
    
    // Send message
    if (sendMessageBtn && userMessageInput && chatMessages) {
        sendMessageBtn.addEventListener('click', sendMessage);
        userMessageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    function sendMessage() {
        const message = userMessageInput.value.trim();
        
        if (message) {
            // Add user message to chat
            addMessageToChat(message, 'user');
            
            // Clear input
            userMessageInput.value = '';
            
            // Simulate bot response
            setTimeout(function() {
                // Get random response from emergency responses
                const randomIndex = Math.floor(Math.random() * emergencyResponses.length);
                const botResponse = emergencyResponses[randomIndex];
                
                addMessageToChat(botResponse, 'bot');
            }, 1000);
        }
    }
    
    function addMessageToChat(message, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);
        
        if (sender === 'bot') {
            messageElement.innerHTML = `
                <div class="message-avatar">
                    <img src="images/clara-avatar.jpg" alt="Clara">
                </div>
                <div class="message-content">
                    <p>${message}</p>
                </div>
            `;
        } else {
            messageElement.innerHTML = `
                <div class="message-content">
                    <p>${message}</p>
                </div>
                <div class="message-avatar">
                    <img src="images/user-avatar.jpg" alt="You">
                </div>
            `;
        }
        
        chatMessages.appendChild(messageElement);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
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