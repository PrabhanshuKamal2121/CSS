document.addEventListener('DOMContentLoaded', function() {
    // Tab Functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const tabId = this.dataset.tab;
            document.getElementById(tabId).classList.add('active');
            
            // Check if URL has a hash and scroll to that section
            if (window.location.hash) {
                const targetId = window.location.hash.substring(1);
                if (targetId === tabId) {
                    document.getElementById(tabId).scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Check if URL has a hash and activate corresponding tab
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetBtn = document.querySelector(`.tab-btn[data-tab="${targetId}"]`);
        if (targetBtn) {
            targetBtn.click();
        }
    }
    
    // Range Input Value Display
    const rangeInputs = document.querySelectorAll('input[type="range"]');
    rangeInputs.forEach(input => {
        const valueDisplay = input.nextElementSibling;
        
        // Set initial value
        if (valueDisplay && valueDisplay.classList.contains('range-value')) {
            if (input.id === 'ph') {
                valueDisplay.textContent = input.value;
            } else if (input.id === 'temperature') {
                valueDisplay.textContent = `${input.value}°C`;
            } else if (input.id === 'humidity') {
                valueDisplay.textContent = `${input.value}%`;
            } else if (input.id === 'rainfall') {
                valueDisplay.textContent = `${input.value}mm`;
            }
        }
        
        // Update value on input change
        input.addEventListener('input', function() {
            if (valueDisplay && valueDisplay.classList.contains('range-value')) {
                if (input.id === 'ph') {
                    valueDisplay.textContent = input.value;
                } else if (input.id === 'temperature') {
                    valueDisplay.textContent = `${input.value}°C`;
                } else if (input.id === 'humidity') {
                    valueDisplay.textContent = `${input.value}%`;
                } else if (input.id === 'rainfall') {
                    valueDisplay.textContent = `${input.value}mm`;
                }
            }
        });
    });
    
    // AI Crop Selection - Analyze Button
    const analyzeBtn = document.getElementById('analyze-btn');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
            this.disabled = true;
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Reset button
                this.innerHTML = 'Analyze & Recommend Crops';
                this.disabled = false;
                
                // Show results
                const cropResults = document.getElementById('crop-results');
                if (cropResults) {
                    cropResults.classList.remove('hidden');
                    
                    // Generate crop cards
                    const cropCards = document.querySelector('.crop-cards');
                    cropCards.innerHTML = ''; // Clear existing cards
                    
                    // Sample crop data
                    const crops = [
                        {
                            name: 'Rice',
                            image: 'images/rice.jpg',
                            description: 'Ideal for your soil conditions with high humidity and rainfall.',
                            stats: ['90% Match', 'High Yield', 'Medium Water']
                        },
                        {
                            name: 'Wheat',
                            image: 'images/wheat.jpg',
                            description: 'Good option with moderate water requirements and temperature tolerance.',
                            stats: ['75% Match', 'Medium Yield', 'Low Water']
                        },
                        {
                            name: 'Corn',
                            image: 'images/corn.jpg',
                            description: 'Suitable for your temperature range with good market value.',
                            stats: ['82% Match', 'High Yield', 'Medium Water']
                        },
                        {
                            name: 'Soybean',
                            image: 'images/soybean.jpg',
                            description: 'Excellent nitrogen fixer that improves soil health.',
                            stats: ['78% Match', 'Medium Yield', 'Low Water']
                        }
                    ];
                    
                    // Create crop cards
                    crops.forEach(crop => {
                        const card = document.createElement('div');
                        card.classList.add('crop-card');
                        
                        const statsHTML = crop.stats.map(stat => `<span class="crop-stat">${stat}</span>`).join('');
                        
                        card.innerHTML = `
                            <div class="crop-image" style="background-image: url('${crop.image}')"></div>
                            <div class="crop-info">
                                <h4>${crop.name}</h4>
                                <p>${crop.description}</p>
                                <div class="crop-stats">
                                    ${statsHTML}
                                </div>
                            </div>
                        `;
                        
                        cropCards.appendChild(card);
                    });
                    
                    // Scroll to results
                    cropResults.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2000);
        });
    }
    
    // Location Button
    const locationBtn = document.getElementById('location-btn');
    if (locationBtn) {
        locationBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting Location...';
            this.disabled = true;
            
            // Simulate geolocation
            setTimeout(() => {
                // Reset button
                this.innerHTML = '<i class="fas fa-check"></i> Location Detected';
                this.classList.add('btn-success');
                
                // Simulate analyzing
                setTimeout(() => {
                    // Trigger analyze button click
                    const analyzeBtn = document.getElementById('analyze-btn');
                    if (analyzeBtn) {
                        analyzeBtn.click();
                    }
                }, 1000);
            }, 2000);
        });
    }
    
    // AI Crop Monitoring - Upload Area
    const uploadArea = document.getElementById('upload-area');
    const imageUpload = document.getElementById('image-upload');
    
    if (uploadArea && imageUpload) {
        uploadArea.addEventListener('click', function() {
            imageUpload.click();
        });
        
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = var(--primary);
            this.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.backgroundColor = '';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.backgroundColor = '';
            
            if (e.dataTransfer.files.length) {
                imageUpload.files = e.dataTransfer.files;
                handleImageUpload(e.dataTransfer.files);
            }
        });
        
        imageUpload.addEventListener('change', function() {
            if (this.files.length) {
                handleImageUpload(this.files);
            }
        });
        
        function handleImageUpload(files) {
            // Show loading state
            uploadArea.innerHTML = '<i class="fas fa-spinner fa-spin"></i><p>Analyzing images...</p>';
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Reset upload area
                uploadArea.innerHTML = '<i class="fas fa-check-circle"></i><p>Upload successful!</p>';
                
                // Show results
                const monitoringResults = document.getElementById('monitoring-results');
                if (monitoringResults) {
                    monitoringResults.classList.remove('hidden');
                    
                    // Generate analysis results
                    const analysisResults = document.querySelector('.analysis-results');
                    analysisResults.innerHTML = ''; // Clear existing results
                    
                    // Sample analysis data
                    const analyses = [
                        {
                            image: 'images/crop-analysis-1.jpg',
                            health: 85,
                            crop: 'Wheat Field (North)',
                            issues: [
                                {
                                    name: 'Minor Nutrient Deficiency',
                                    description: 'Slight nitrogen deficiency detected in some areas.'
                                }
                            ]
                        },
                        {
                            image: 'images/crop-analysis-2.jpg',
                            health: 65,
                            crop: 'Wheat Field (South)',
                            issues: [
                                {
                                    name: 'Water Stress',
                                    description: 'Signs of water stress detected. Increase irrigation.'
                                },
                                {
                                    name: 'Early Pest Activity',
                                    description: 'Early signs of aphid infestation detected.'
                                }
                            ]
                        }
                    ];
                    
                    // Create analysis cards
                    analyses.forEach(analysis => {
                        const card = document.createElement('div');
                        card.classList.add('analysis-card');
                        
                        let healthClass = 'health-good';
                        if (analysis.health < 70) {
                            healthClass = 'health-medium';
                        } else if (analysis.health < 50) {
                            healthClass = 'health-poor';
                        }
                        
                        let issuesHTML = '';
                        if (analysis.issues.length) {
                            issuesHTML = '<div class="issue-list">';
                            analysis.issues.forEach(issue => {
                                issuesHTML += `
                                    <div class="issue-item">
                                        <div class="issue-icon">
                                            <i class="fas fa-exclamation-triangle"></i>
                                        </div>
                                        <div class="issue-text">
                                            <h5>${issue.name}</h5>
                                            <p>${issue.description}</p>
                                        </div>
                                    </div>
                                `;
                            });
                            issuesHTML += '</div>';
                        }
                        
                        card.innerHTML = `
                            <div class="analysis-image" style="background-image: url('${analysis.image}')">
                                <div class="analysis-overlay">
                                    <div class="health-indicator ${healthClass}">${analysis.health}%</div>
                                </div>
                            </div>
                            <div class="analysis-details">
                                <h4>${analysis.crop}</h4>
                                <p>Health Score: <strong>${analysis.health}%</strong></p>
                                ${issuesHTML}
                            </div>
                        `;
                        
                        analysisResults.appendChild(card);
                    });
                    
                    // Scroll to results
                    monitoringResults.scrollIntoView({ behavior: 'smooth' });
                }
            }, 3000);
        }
    }
    
    // AI Climate Prediction - Weather Location Button
    const weatherLocationBtn = document.getElementById('weather-location-btn');
    if (weatherLocationBtn) {
        weatherLocationBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting Location...';
            this.disabled = true;
            
            // Simulate geolocation
            setTimeout(() => {
                // Reset button
                this.innerHTML = '<i class="fas fa-check"></i> Location Detected';
                this.classList.add('btn-success');
                
                // Show weather forecast
                const weatherForecast = document.getElementById('weather-forecast');
                if (weatherForecast) {
                    weatherForecast.classList.remove('hidden');
                    
                    // Generate forecast days
                    const forecastDays = document.querySelector('.forecast-days');
                    forecastDays.innerHTML = ''; // Clear existing forecast
                    
                    // Sample forecast data
                    const forecast = [
                        {
                            day: 'Tomorrow',
                            icon: 'fa-cloud-sun',
                            temp: '26°C',
                            condition: 'Partly Cloudy'
                        },
                        {
                            day: 'Wednesday',
                            icon: 'fa-sun',
                            temp: '29°C',
                            condition: 'Sunny'
                        },
                        {
                            day: 'Thursday',
                            icon: 'fa-cloud-sun-rain',
                            temp: '24°C',
                            condition: 'Light Rain'
                        },
                        {
                            day: 'Friday',
                            icon: 'fa-cloud',
                            temp: '25°C',
                            condition: 'Cloudy'
                        },
                        {
                            day: 'Saturday',
                            icon: 'fa-sun',
                            temp: '28°C',
                            condition: 'Sunny'
                        }
                    ];
                    
                    // Create forecast day cards
                    forecast.forEach(day => {
                        const dayCard = document.createElement('div');
                        dayCard.classList.add('forecast-day');
                        
                        dayCard.innerHTML = `
                            <h4>${day.day}</h4>
                            <div class="forecast-icon">
                                <i class="fas ${day.icon}"></i>
                            </div>
                            <div class="forecast-temp">${day.temp}</div>
                            <div class="forecast-condition">${day.condition}</div>
                        `;
                        
                        forecastDays.appendChild(dayCard);
                    });
                    
                    // Scroll to forecast
                    weatherForecast.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2000);
        });
    }
    
    // AI Climate Prediction - Risk Assessment Button
    const riskAssessmentBtn = document.getElementById('risk-assessment-btn');
    if (riskAssessmentBtn) {
        riskAssessmentBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Assessment...';
            this.disabled = true;
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Reset button
                this.innerHTML = 'Generate Risk Assessment';
                this.disabled = false;
                
                // Show risk results
                const riskResults = document.getElementById('risk-results');
                if (riskResults) {
                    riskResults.classList.remove('hidden');
                    
                    // Generate risk details
                    const riskDetails = document.querySelector('.risk-details');
                    riskDetails.innerHTML = ''; // Clear existing details
                    
                    // Sample risk data
                    const risks = [
                        {
                            title: 'Drought Risk',
                            icon: 'fa-sun',
                            description: 'Moderate risk of drought in the next 2 weeks. Consider adjusting irrigation schedule.'
                        },
                        {
                            title: 'Pest Outbreak',
                            icon: 'fa-bug',
                            description: 'Low risk of pest outbreak due to current temperature patterns.'
                        },
                        {
                            title: 'Heavy Rain',
                            icon: 'fa-cloud-rain',
                            description: 'Medium risk of heavy rainfall in 10-14 days. Prepare drainage systems.'
                        },
                        {
                            title: 'Frost Risk',
                            icon: 'fa-snowflake',
                            description: 'No risk of frost in the forecast period.'
                        }
                    ];
                    
                    // Create risk cards
                    risks.forEach(risk => {
                        const riskCard = document.createElement('div');
                        riskCard.classList.add('risk-card');
                        
                        riskCard.innerHTML = `
                            <h4><i class="fas ${risk.icon}"></i> ${risk.title}</h4>
                            <p>${risk.description}</p>
                        `;
                        
                        riskDetails.appendChild(riskCard);
                    });
                    
                    // Scroll to results
                    riskResults.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2500);
        });
    }
    
    // AI Climate Prediction - Action Report Button
    const actionReportBtn = document.getElementById('action-report-btn');
    if (actionReportBtn) {
        actionReportBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Report...';
            this.disabled = true;
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Reset button
                this.innerHTML = 'Generate Action Report';
                this.disabled = false;
                
                // Show notification
                showNotification('Action report generated and sent to your email!', 'success');
            }, 2000);
        });
    }
    
    // AI Market Prediction - Analyze Market Button
    const analyzeMarketBtn = document.getElementById('analyze-market-btn');
    if (analyzeMarketBtn) {
        analyzeMarketBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
            this.disabled = true;
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Reset button
                this.innerHTML = 'Analyze Market';
                this.disabled = false;
                
                // Show market results
                const marketResults = document.getElementById('market-results');
                if (marketResults) {
                    marketResults.classList.remove('hidden');
                    
                    // Get selected crop
                    const cropSelect = document.getElementById('market-crop');
                    const selectedCrop = cropSelect ? cropSelect.value : 'rice';
                    
                    // Generate price chart
                    const ctx = document.getElementById('price-chart-canvas').getContext('2d');
                    
                    // Sample data
                    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                    const prices = [42, 43, 45, 44, 46, 48, 50, 52, 54, 53, 55, 58];
                    const forecast = [null, null, null, null, null, null, null, null, null, 53, 55, 58];
                    
                    // Create chart
                    new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: months,
                            datasets: [
                                {
                                    label: 'Historical Price',
                                    data: prices.slice(0, 9),
                                    borderColor: '#2E7D32',
                                    backgroundColor: 'rgba(46, 125, 50, 0.1)',
                                    tension: 0.3,
                                    fill: true
                                },
                                {
                                    label: 'Forecast Price',
                                    data: forecast,
                                    borderColor: '#FFC107',
                                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                                    borderDash: [5, 5],
                                    tension: 0.3,
                                    fill: true
                                }
                            ]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                title: {
                                    display: true,
                                    text: `${selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)} Price Trend & Forecast`,
                                    font: {
                                        size: 16,
                                        weight: 'bold'
                                    }
                                },
                                tooltip: {
                                    mode: 'index',
                                    intersect: false
                                }
                            },
                            scales: {
                                y: {
                                    title: {
                                        display: true,
                                        text: 'Price ($/unit)'
                                    },
                                    beginAtZero: false
                                }
                            }
                        }
                    });
                    
                    // Generate market insights
                    const insightsList = document.querySelector('.insights-list');
                    insightsList.innerHTML = ''; // Clear existing insights
                    
                    // Sample insights
                    const insights = [
                        'Prices are expected to rise by 5-8% in the next quarter due to increased demand.',
                        'Current supply is 15% lower than the same period last year.',
                        'International markets show strong buying interest for premium quality crops.',
                        'Government subsidies for this crop are expected to remain stable this year.'
                    ];
                    
                    // Create insight items
                    insights.forEach(insight => {
                        const li = document.createElement('li');
                        li.innerHTML = `<i class="fas fa-chart-line"></i> <span>${insight}</span>`;
                        insightsList.appendChild(li);
                    });
                    
                    // Scroll to results
                    marketResults.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2000);
        });
    }
    
    // AI Market Prediction - Selling Strategy Button
    const sellingStrategyBtn = document.getElementById('selling-strategy-btn');
    if (sellingStrategyBtn) {
        sellingStrategyBtn.addEventListener('click', function() {
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Strategy...';
            this.disabled = true;
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Reset button
                this.innerHTML = 'Generate Selling Strategy';
                this.disabled = false;
                
                // Show strategy results
                const strategyResults = document.getElementById('strategy-results');
                if (strategyResults) {
                    strategyResults.classList.remove('hidden');
                    
                    // Generate strategy details
                    const strategyDetails = document.querySelector('.strategy-details');
                    strategyDetails.innerHTML = ''; // Clear existing details
                    
                    // Sample strategy data
                    const strategies = [
                        {
                            title: 'Optimal Timing',
                            icon: 'fa-clock',
                            description: 'Sell 60% of your crop in November and 40% in December to maximize profits based on price forecasts.'
                        },
                        {
                            title: 'Market Selection',
                            icon: 'fa-store',
                            description: 'Target wholesale markets in urban centers where demand is highest. Consider export opportunities for premium quality produce.'
                        },
                        {
                            title: 'Price Negotiation',
                            icon: 'fa-handshake',
                            description: 'Current market conditions support a minimum price of $52/unit. Aim for $54-56/unit for premium quality.'
                        },
                        {
                            title: 'Storage Recommendation',
                            icon: 'fa-warehouse',
                            description: 'If storage facilities are available, holding 30% of your crop until December could increase returns by 5-8%.'
                        }
                    ];
                    
                    // Create strategy cards
                    strategies.forEach(strategy => {
                        const strategyCard = document.createElement('div');
                        strategyCard.classList.add('strategy-card');
                        
                        strategyCard.innerHTML = `
                            <h4><i class="fas ${strategy.icon}"></i> ${strategy.title}</h4>
                            <p>${strategy.description}</p>
                        `;
                        
                        strategyDetails.appendChild(strategyCard);
                    });
                    
                    // Scroll to results
                    strategyResults.scrollIntoView({ behavior: 'smooth' });
                }
            }, 2500);
        });
    }
    
    // Notification function (reused from scripts.js)
    function showNotification(message, type) {
        // Create notification element if it doesn't exist
        if (!document.querySelector('.notification')) {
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
    }
});