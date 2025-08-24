// Initialize Google Map
function initMap() {
    // Default location (Bangalore, India)
    const defaultLocation = { lat: 12.9716, lng: 77.5946 };
    
    // Create map
    const map = new google.maps.Map(document.getElementById('emergency-map'), {
        zoom: 13,
        center: defaultLocation,
    });
    
    // User marker
    let userMarker = new google.maps.Marker({
        position: defaultLocation,
        map: map,
        icon: {
            url: 'images/user-marker.svg',
            scaledSize: new google.maps.Size(40, 40)
        },
        title: 'Your Location'
    });
    
    // Responder markers (simulated)
    const responders = [
        { lat: 12.9516, lng: 77.5932, id: 'R001', name: 'John Smith', type: 'Pest Control' },
        { lat: 12.9816, lng: 77.6046, id: 'R002', name: 'Maria Rodriguez', type: 'Plant Pathologist' },
        { lat: 12.9616, lng: 77.5746, id: 'R003', name: 'David Chen', type: 'Equipment Technician' },
        { lat: 12.9916, lng: 77.5846, id: 'R004', name: 'Sarah Johnson', type: 'Weather Expert' }
    ];
    
    // Add responder markers
    const responderMarkers = responders.map(responder => {
        return new google.maps.Marker({
            position: { lat: responder.lat, lng: responder.lng },
            map: map,
            icon: {
                url: 'images/responder-marker.svg',
                scaledSize: new google.maps.Size(40, 40)
            },
            title: responder.name,
            visible: false // Initially hidden
        });
    });
    
    // Get location button
    const getLocationBtn = document.getElementById('get-location-btn');
    const locationStatus = document.getElementById('location-status');
    
    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
            this.disabled = true;
            
            // Check if geolocation is available
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    // Success callback
                    function(position) {
                        const userLocation = {
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        };
                        
                        // Update map and marker
                        map.setCenter(userLocation);
                        userMarker.setPosition(userLocation);
                        
                        // Update location status
                        locationStatus.classList.add('detected');
                        locationStatus.querySelector('.status-text').textContent = 'Location detected';
                        locationStatus.querySelector('.status-icon i').className = 'fas fa-check-circle';
                        
                        // Reset button
                        getLocationBtn.innerHTML = '<i class="fas fa-check"></i> Location Detected';
                        getLocationBtn.classList.add('btn-success');
                    },
                    // Error callback
                    function(error) {
                        console.error('Error getting location:', error);
                        
                        // Reset button
                        getLocationBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Get My Location';
                        getLocationBtn.disabled = false;
                        
                        // Show error notification
                        showNotification('Could not detect your location. Please try again or enter manually.', 'error');
                    }
                );
            } else {
                // Geolocation not supported
                getLocationBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Get My Location';
                getLocationBtn.disabled = false;
                
                showNotification('Geolocation is not supported by your browser.', 'error');
            }
        });
    }
    
    // Emergency form submission
    const emergencyForm = document.getElementById('emergency-form');
    const emergencyStatus = document.getElementById('emergency-status');
    
    if (emergencyForm) {
        emergencyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Check if location is detected
            if (!locationStatus.classList.contains('detected')) {
                showNotification('Please detect your location first.', 'error');
                return;
            }
            
            // Get form values
            const emergencyType = document.getElementById('emergency-type').value;
            const description = document.getElementById('emergency-description').value;
            const phone = document.getElementById('emergency-phone').value;
            
            // Validate form
            if (!emergencyType || !description || !phone) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = emergencyForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Show responder markers
                responderMarkers.forEach(marker => {
                    marker.setVisible(true);
                });
                
                // Show emergency status
                if (emergencyStatus) {
                    emerg