// JavaScript for Appointment page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize appointment page components
    initAppointmentTabs();
    initAppointmentActions();
    initModals();
});

// Function to initialize appointment tabs
function initAppointmentTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId + '-appointments').classList.add('active');
        });
    });
}

// Function to initialize appointment actions
function initAppointmentActions() {
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    const rescheduleButtons = document.querySelectorAll('.reschedule-btn');
    const cancelButtons = document.querySelectorAll('.cancel-btn');
    const bookFollowupButtons = document.querySelectorAll('.book-followup-btn');
    const rebookButtons = document.querySelectorAll('.rebook-btn');
    const scheduleNewButton = document.getElementById('schedule-new');
    
    // View details button click handler
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const appointmentCard = this.closest('.appointment-card');
            const hospital = appointmentCard.querySelector('h3').textContent;
            const doctorInfo = appointmentCard.querySelector('.appointment-doctor').textContent;
            const dateTime = appointmentCard.querySelectorAll('.appointment-details p');
            
            openAppointmentDetailsModal(hospital, doctorInfo, dateTime);
        });
    });
    
    // Reschedule button click handler
    rescheduleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const appointmentCard = this.closest('.appointment-card');
            const hospital = appointmentCard.querySelector('h3').textContent;
            const doctorInfo = appointmentCard.querySelector('.appointment-doctor').textContent;
            
            openRescheduleModal(hospital, doctorInfo);
        });
    });
    
    // Cancel button click handler
    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const appointmentCard = this.closest('.appointment-card');
            const hospital = appointmentCard.querySelector('h3').textContent;
            const doctorInfo = appointmentCard.querySelector('.appointment-doctor').textContent;
            
            if (confirm(`Are you sure you want to cancel your appointment at ${hospital} with ${doctorInfo}?`)) {
                // Simulate API call to cancel appointment
                button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                button.disabled = true;
                
                setTimeout(function() {
                    // Remove appointment card with animation
                    appointmentCard.style.opacity = '0';
                    setTimeout(function() {
                        appointmentCard.remove();
                    }, 300);
                    
                    // Show success notification
                    showNotification('Appointment cancelled successfully', 'success');
                }, 1500);
            }
        });
    });
    
    // Book follow-up button click handler
    bookFollowupButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.location.href = 'hospitals.html';
        });
    });
    
    // Rebook button click handler
    rebookButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.location.href = 'hospitals.html';
        });
    });
    
    // Schedule new button click handler
    if (scheduleNewButton) {
        scheduleNewButton.addEventListener('click', function() {
            window.location.href = 'hospitals.html';
        });
    }
}

// Function to initialize modals
function initModals() {
    const appointmentDetailsModal = document.getElementById('appointment-details-modal');
    const rescheduleModal = document.getElementById('reschedule-modal');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    // Close modal buttons
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Appointment details modal buttons
    const modalBackBtn = document.getElementById('modal-back');
    const modalDirectionsBtn = document.getElementById('modal-directions');
    
    if (modalBackBtn) {
        modalBackBtn.addEventListener('click', function() {
            if (appointmentDetailsModal) {
                appointmentDetailsModal.style.display = 'none';
            }
        });
    }
    
    if (modalDirectionsBtn) {
        modalDirectionsBtn.addEventListener('click', function() {
            // Simulate opening directions in Google Maps
            const hospital = document.getElementById('modal-hospital').textContent;
            window.open(`https://www.google.com/maps/search/${encodeURIComponent(hospital)}`, '_blank');
        });
    }
    
    // Reschedule modal buttons
    const cancelRescheduleBtn = document.getElementById('cancel-reschedule');
    const confirmRescheduleBtn = document.getElementById('confirm-reschedule');
    
    if (cancelRescheduleBtn) {
        cancelRescheduleBtn.addEventListener('click', function() {
            if (rescheduleModal) {
                rescheduleModal.style.display = 'none';
            }
        });
    }
    
    if (confirmRescheduleBtn) {
        confirmRescheduleBtn.addEventListener('click', function() {
            const rescheduleForm = document.getElementById('reschedule-form');
            
            // Validate form
            const date = document.getElementById('reschedule-date').value;
            const time = document.getElementById('reschedule-time').value;
            const reason = document.getElementById('reschedule-reason').value;
            
            if (!date || !time || !reason) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate API call to reschedule appointment
            confirmRescheduleBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            confirmRescheduleBtn.disabled = true;
            
            setTimeout(function() {
                // Hide modal
                rescheduleModal.style.display = 'none';
                
                // Reset button
                confirmRescheduleBtn.innerHTML = 'Confirm Reschedule';
                confirmRescheduleBtn.disabled = false;
                
                // Show success notification
                showNotification('Appointment rescheduled successfully! Check your email for details.', 'success');
                
                // Reset form
                rescheduleForm.reset();
                
                // Reload page after a delay
                setTimeout(function() {
                    location.reload();
                }, 2000);
            }, 1500);
        });
    }
}

// Function to open appointment details modal
function openAppointmentDetailsModal(hospital, doctorInfo, dateTime) {
    const modal = document.getElementById('appointment-details-modal');
    
    if (modal) {
        // Set appointment details
        document.getElementById('modal-hospital').textContent = hospital;
        
        // Parse doctor info (format: "Dr. Name - Department")
        const doctorParts = doctorInfo.split(' - ');
        document.getElementById('modal-doctor').textContent = doctorParts[0];
        document.getElementById('modal-department').textContent = doctorParts[1];
        
        // Parse date and time
        let dateStr = '';
        let timeStr = '';
        
        if (dateTime && dateTime.length >= 2) {
            const dateElement = dateTime[0];
            const timeElement = dateTime[1];
            
            if (dateElement && timeElement) {
                const dateText = dateElement.textContent.trim();
                const timeText = timeElement.textContent.trim();
                
                // Extract date (format: "4/2/2025")
                const dateParts = dateText.match(/\d+\/\d+\/\d+/);
                if (dateParts && dateParts.length > 0) {
                    const date = new Date(dateParts[0]);
                    dateStr = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                }
                
                // Extract time (format: "10:30 AM")
                const timeParts = timeText.match(/\d+:\d+\s*[AP]M/i);
                if (timeParts && timeParts.length > 0) {
                    timeStr = timeParts[0];
                }
            }
        }
        
        document.getElementById('modal-datetime').textContent = `${dateStr} at ${timeStr}`;
        
        // Set reason and notes (simulated)
        document.getElementById('modal-reason').textContent = 'Regular checkup and consultation';
        document.getElementById('modal-notes').textContent = 'Please arrive 15 minutes before your appointment time. Bring your insurance card and any relevant medical records.';
        
        // Show modal
        modal.style.display = 'flex';
    }
}

// Function to open reschedule modal
function openRescheduleModal(hospital, doctorInfo) {
    const modal = document.getElementById('reschedule-modal');
    
    if (modal) {
        // Set hospital and doctor
        document.getElementById('reschedule-hospital').value = hospital;
        document.getElementById('reschedule-doctor').value = doctorInfo;
        
        // Set available dates (next 30 days)
        const dateInput = document.getElementById('reschedule-date');
        const today = new Date();
        const minDate = today.toISOString().split('T')[0];
        
        const maxDate = new Date();
        maxDate.setDate(today.getDate() + 30);
        const maxDateStr = maxDate.toISOString().split('T')[0];
        
        dateInput.min = minDate;
        dateInput.max = maxDateStr;
        
        // Date change handler
        dateInput.addEventListener('change', function() {
            const selectedDate = this.value;
            
            // Update available time slots
            updateTimeSlots(selectedDate);
        });
        
        // Show modal
        modal.style.display = 'flex';
    }
}

// Function to update time slots (simulated)
function updateTimeSlots(date) {
    const timeSelect = document.getElementById('reschedule-time');
    
    // Clear current options
    timeSelect.innerHTML = '<option value="">Select Time</option>';
    
    if (date) {
        // Simulated time slots
        const timeSlots = [
            '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
            '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM',
            '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
            '4:00 PM', '4:30 PM'
        ];
        
        // Randomly remove some time slots to simulate availability
        const availableSlots = timeSlots.filter(() => Math.random() > 0.3);
        
        availableSlots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot;
            option.textContent = slot;
            timeSelect.appendChild(option);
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