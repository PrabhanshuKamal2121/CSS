// JavaScript for Hospitals page

// Declare google variable
let google;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize hospitals page components
    initHospitalCards();
    initHospitalSearch();
    initModals();
});

// Function to initialize hospital cards
function initHospitalCards() {
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
    const bookAppointmentButtons = document.querySelectorAll('.book-appointment-btn');
    
    // Hospital data (simulated database)
    const hospitals = {
        'city-general': {
            name: 'City General Hospital',
            address: '123 Main Street, Downtown',
            phone: '(555) 123-4567',
            website: 'https://citygeneral.example.com',
            departments: [
                'Emergency', 'Cardiology', 'Neurology', 'Orthopedics', 
                'Internal Medicine', 'Pediatrics', 'Obstetrics & Gynecology'
            ],
            waitTimes: {
                'Emergency': '25 min',
                'Cardiology': '45 min',
                'Neurology': '60 min',
                'Orthopedics': '30 min'
            },
            location: { lat: 40.7128, lng: -74.0060 }
        },
        'riverside': {
            name: 'Riverside Medical Center',
            address: '456 River Road, Westside',
            phone: '(555) 987-6543',
            website: 'https://riverside.example.com',
            departments: [
                'Pediatrics', 'Orthopedics', 'Oncology', 'Dermatology',
                'Psychiatry', 'Urology', 'Radiology'
            ],
            waitTimes: {
                'Pediatrics': '15 min',
                'Orthopedics': '40 min',
                'Oncology': '30 min',
                'Dermatology': '50 min'
            },
            location: { lat: 40.7282, lng: -73.9942 }
        },
        'sunshine': {
            name: 'Sunshine Health Institute',
            address: '789 Sunny Avenue, Eastside',
            phone: '(555) 456-7890',
            website: 'https://sunshine.example.com',
            departments: [
                'Maternity', 'Surgery', 'Dermatology', 'Cardiology',
                'Neurology', 'Gastroenterology', 'Endocrinology'
            ],
            waitTimes: {
                'Maternity': '40 min',
                'Surgery': '90 min',
                'Dermatology': '35 min',
                'Cardiology': '55 min'
            },
            location: { lat: 40.7549, lng: -73.9840 }
        },
        'northern': {
            name: 'Northern Heights Medical',
            address: '321 Heights Blvd, Northside',
            phone: '(555) 234-5678',
            website: 'https://northernheights.example.com',
            departments: [
                'Urgent Care', 'Family Medicine', 'Psychiatry', 'Pediatrics',
                'Internal Medicine', 'Physical Therapy', 'Nutrition'
            ],
            waitTimes: {
                'Urgent Care': '10 min',
                'Family Medicine': '25 min',
                'Psychiatry': '45 min',
                'Pediatrics': '20 min'
            },
            location: { lat: 40.7831, lng: -73.9712 }
        }
    };
    
    // View details button click handler
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const hospitalId = this.getAttribute('data-hospital');
            const hospital = hospitals[hospitalId];
            
            if (hospital) {
                openHospitalDetailsModal(hospital);
            }
        });
    });
    
    // Book appointment button click handler
    bookAppointmentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const hospitalId = this.getAttribute('data-hospital');
            const hospital = hospitals[hospitalId];
            
            if (hospital) {
                openBookingModal(hospital);
            }
        });
    });
}

// Function to initialize hospital search
function initHospitalSearch() {
    const searchInput = document.getElementById('hospital-search');
    const searchBtn = document.getElementById('search-btn');
    const hospitalCards = document.querySelectorAll('.hospital-card');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        hospitalCards.forEach(card => {
            const hospitalName = card.querySelector('h3').textContent.toLowerCase();
            const hospitalAddress = card.querySelector('.hospital-address').textContent.toLowerCase();
            const hospitalSpecialties = Array.from(card.querySelectorAll('.specialty'))
                .map(specialty => specialty.textContent.toLowerCase());
            
            const matchesSearch = 
                hospitalName.includes(searchTerm) || 
                hospitalAddress.includes(searchTerm) ||
                hospitalSpecialties.some(specialty => specialty.includes(searchTerm));
            
            card.style.display = matchesSearch ? 'flex' : 'none';
        });
    }
}

// Function to initialize modals
function initModals() {
    const hospitalDetailsModal = document.getElementById('hospital-details-modal');
    const bookingModal = document.getElementById('booking-modal');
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
    
    // Booking modal buttons
    const cancelBookingBtn = document.getElementById('cancel-booking');
    const confirmBookingBtn = document.getElementById('confirm-booking');
    
    if (cancelBookingBtn) {
        cancelBookingBtn.addEventListener('click', function() {
            if (bookingModal) {
                bookingModal.style.display = 'none';
            }
        });
    }
    
    if (confirmBookingBtn) {
        confirmBookingBtn.addEventListener('click', function() {
            const bookingForm = document.getElementById('booking-form');
            
            // Validate form
            const department = document.getElementById('booking-department').value;
            const doctor = document.getElementById('booking-doctor').value;
            const date = document.getElementById('booking-date').value;
            const time = document.getElementById('booking-time').value;
            const reason = document.getElementById('booking-reason').value;
            
            if (!department || !doctor || !date || !time || !reason) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate API call to book appointment
            confirmBookingBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            confirmBookingBtn.disabled = true;
            
            setTimeout(function() {
                // Hide modal
                bookingModal.style.display = 'none';
                
                // Reset button
                confirmBookingBtn.innerHTML = 'Confirm Booking';
                confirmBookingBtn.disabled = false;
                
                // Show success notification
                showNotification('Appointment booked successfully! Check your email for details.', 'success');
                
                // Reset form
                bookingForm.reset();
                
                // Redirect to appointments page after a delay
                setTimeout(function() {
                    window.location.href = 'appointment.html';
                }, 2000);
            }, 1500);
        });
    }
}

// Function to open hospital details modal
function openHospitalDetailsModal(hospital) {
    const modal = document.getElementById('hospital-details-modal');
    
    if (modal && hospital) {
        // Set hospital details
        document.getElementById('modal-hospital-name').textContent = hospital.name;
        document.getElementById('modal-address').textContent = hospital.address;
        document.getElementById('modal-phone').textContent = hospital.phone;
        document.getElementById('modal-website').textContent = 'Visit Website';
        document.getElementById('modal-website').href = hospital.website;
        
        // Set departments
        const departmentsList = document.getElementById('modal-departments');
        departmentsList.innerHTML = '';
        
        hospital.departments.forEach(department => {
            const li = document.createElement('li');
            li.textContent = department;
            departmentsList.appendChild(li);
        });
        
        // Set wait times
        const waitTimesList = document.getElementById('modal-wait-times');
        waitTimesList.innerHTML = '';
        
        for (const [department, time] of Object.entries(hospital.waitTimes)) {
            const waitTimeItem = document.createElement('div');
            waitTimeItem.classList.add('wait-time-item');
            waitTimeItem.innerHTML = `
                <span class="department">${department}:</span>
                <span class="time">${time}</span>
            `;
            waitTimesList.appendChild(waitTimeItem);
        }
        
        // Initialize map
        initHospitalMap(hospital.location, hospital.name);
        
        // Show modal
        modal.style.display = 'flex';
    }
}

// Function to initialize hospital map
function initHospitalMap(location, hospitalName) {
    const mapElement = document.getElementById('hospital-map');
    
    if (mapElement && location) {
        // Create map centered at hospital location
        const map = new google.maps.Map(mapElement, {
            center: location,
            zoom: 15
        });
        
        // Add marker for hospital location
        const marker = new google.maps.Marker({
            position: location,
            map: map,
            title: hospitalName
        });
    }
}

// Function to open booking modal
function openBookingModal(hospital) {
    const modal = document.getElementById('booking-modal');
    
    if (modal && hospital) {
        // Set hospital name
        document.getElementById('booking-hospital').value = hospital.name;
        
        // Set departments
        const departmentSelect = document.getElementById('booking-department');
        departmentSelect.innerHTML = '<option value="">Select Department</option>';
        
        hospital.departments.forEach(department => {
            const option = document.createElement('option');
            option.value = department.toLowerCase().replace(/\s+/g, '-');
            option.textContent = department;
            departmentSelect.appendChild(option);
        });
        
        // Set doctors (simulated)
        const doctorSelect = document.getElementById('booking-doctor');
        doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        
        // Department change handler
        departmentSelect.addEventListener('change', function() {
            const selectedDepartment = this.value;
            
            // Clear current options
            doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
            
            if (selectedDepartment) {
                // Simulate doctors for the selected department
                const doctors = getDoctorsForDepartment(selectedDepartment);
                
                doctors.forEach(doctor => {
                    const option = document.createElement('option');
                    option.value = doctor.id;
                    option.textContent = doctor.name;
                    doctorSelect.appendChild(option);
                });
            }
        });
        
        // Set available dates (next 30 days)
        const dateInput = document.getElementById('booking-date');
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
            const selectedDepartment = departmentSelect.value;
            const selectedDoctor = doctorSelect.value;
            
            // Update available time slots
            updateTimeSlots(selectedDate, selectedDepartment, selectedDoctor);
        });
        
        // Show modal
        modal.style.display = 'flex';
    }
}

// Function to get doctors for a department (simulated)
function getDoctorsForDepartment(department) {
    // Simulated doctor data
    const doctorsByDepartment = {
        'emergency': [
            { id: 'doc1', name: 'Dr. John Smith' },
            { id: 'doc2', name: 'Dr. Emily Johnson' }
        ],
        'cardiology': [
            { id: 'doc3', name: 'Dr. Michael Chen' },
            { id: 'doc4', name: 'Dr. Sarah Williams' }
        ],
        'neurology': [
            { id: 'doc5', name: 'Dr. David Kim' },
            { id: 'doc6', name: 'Dr. Lisa Rodriguez' }
        ],
        'orthopedics': [
            { id: 'doc7', name: 'Dr. Robert Taylor' },
            { id: 'doc8', name: 'Dr. Jennifer Lee' }
        ],
        'pediatrics': [
            { id: 'doc9', name: 'Dr. James Wilson' },
            { id: 'doc10', name: 'Dr. Maria Garcia' }
        ],
        'oncology': [
            { id: 'doc11', name: 'Dr. Thomas Brown' },
            { id: 'doc12', name: 'Dr. Patricia Martinez' }
        ],
        'dermatology': [
            { id: 'doc13', name: 'Dr. Christopher Davis' },
            { id: 'doc14', name: 'Dr. Elizabeth Anderson' }
        ],
        'maternity': [
            { id: 'doc15', name: 'Dr. Daniel White' },
            { id: 'doc16', name: 'Dr. Michelle Thompson' }
        ],
        'surgery': [
            { id: 'doc17', name: 'Dr. Richard Harris' },
            { id: 'doc18', name: 'Dr. Karen Lewis' }
        ],
        'urgent-care': [
            { id: 'doc19', name: 'Dr. Joseph Clark' },
            { id: 'doc20', name: 'Dr. Nancy Walker' }
        ],
        'family-medicine': [
            { id: 'doc21', name: 'Dr. Kevin Young' },
            { id: 'doc22', name: 'Dr. Susan Allen' }
        ],
        'psychiatry': [
            { id: 'doc23', name: 'Dr. Brian Scott' },
            { id: 'doc24', name: 'Dr. Laura King' }
        ]
    };
    
    return doctorsByDepartment[department] || [];
}

// Function to update time slots (simulated)
function updateTimeSlots(date, department, doctor) {
    const timeSelect = document.getElementById('booking-time');
    
    // Clear current options
    timeSelect.innerHTML = '<option value="">Select Time</option>';
    
    if (date && department && doctor) {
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