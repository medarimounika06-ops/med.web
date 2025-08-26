// Comprehensive Health Issues Data with 3 medicines each and home remedies
const healthIssuesData = {
    fever: {
        name: "Fever",
        image: "assets/fever.jpg",
        medicines: [
            {
                name: "Paracetamol",
                uses: "Reduces fever and relieves mild to moderate pain",
                dosage: {
                    infants: "5-10ml syrup (80mg/5ml) every 6 hours",
                    children: "10-15ml syrup or 250mg tablet every 6 hours",
                    adults: "500-650mg tablet every 4-6 hours (max 4g/day)"
                }
            },
            {
                name: "Dolo-650",
                uses: "High-strength paracetamol for effective fever reduction",
                dosage: {
                    infants: "Consult pediatrician for proper dosing",
                    children: "Half tablet (325mg) twice daily with food",
                    adults: "1 tablet (650mg) twice daily, max 3 tablets/day"
                }
            },
            {
                name: "Ibuprofen",
                uses: "Anti-inflammatory fever reducer and pain reliever",
                dosage: {
                    infants: "Consult pediatrician for weight-based dosing",
                    children: "5-10mg/kg body weight every 8 hours",
                    adults: "400-600mg tablet every 6-8 hours with food"
                }
            }
        ],
        remedies: [
            "Drink warm water and fluids regularly to stay hydrated",
            "Take adequate rest in a cool, well-ventilated environment",
            "Apply cool compress to forehead and wrists"
        ]
    },
    cold: {
        name: "Cold",
        image: "assets/cold.jpg",
        medicines: [
            {
                name: "Cetirizine",
                uses: "Antihistamine for runny nose, sneezing, and watery eyes",
                dosage: {
                    infants: "2.5ml syrup once daily (6 months+)",
                    children: "5ml syrup once daily or half tablet",
                    adults: "10mg tablet once daily, preferably at bedtime"
                }
            },
            {
                name: "Loratadine",
                uses: "Non-drowsy antihistamine for cold symptoms",
                dosage: {
                    infants: "Consult pediatrician for appropriate dosing",
                    children: "5mg once daily",
                    adults: "10mg once daily"
                }
            },
            {
                name: "Ambroxol",
                uses: "Expectorant to thin mucus and ease congestion",
                dosage: {
                    infants: "2.5ml syrup twice daily",
                    children: "5ml syrup twice daily",
                    adults: "10ml syrup three times daily"
                }
            }
        ],
        remedies: [
            "Steam inhalation 2-3 times daily to clear nasal congestion",
            "Drink ginger tea with honey for natural relief",
            "Gargle with warm salt water to soothe throat"
        ]
    },
    headache: {
        name: "Headache",
        image: "assets/headache.jpg",
        medicines: [
            {
                name: "Ibuprofen",
                uses: "Anti-inflammatory pain reliever for headaches",
                dosage: {
                    infants: "Consult pediatrician for proper dosing",
                    children: "5-10mg/kg body weight every 8 hours",
                    adults: "400-600mg tablet every 6-8 hours with food"
                }
            },
            {
                name: "Paracetamol",
                uses: "Effective pain reliever and fever reducer",
                dosage: {
                    infants: "As prescribed by doctor based on weight",
                    children: "10-15mg/kg body weight every 4-6 hours",
                    adults: "500-1000mg every 4-6 hours (max 4g/day)"
                }
            },
            {
                name: "Sumatriptan",
                uses: "Specific medication for migraine headaches",
                dosage: {
                    infants: "Not recommended for infants",
                    children: "Consult pediatrician for appropriate use",
                    adults: "50-100mg tablet at onset of migraine"
                }
            }
        ],
        remedies: [
            "Stay hydrated and drink plenty of water",
            "Apply cold compress to head and neck for 15-20 minutes",
            "Rest in a dark, quiet room"
        ]
    },
    cough: {
        name: "Cough",
        image: "assets/cough.jpg",
        medicines: [
            {
                name: "Ambroxol",
                uses: "Expectorant to thin mucus and ease productive cough",
                dosage: {
                    infants: "2.5ml syrup twice daily",
                    children: "5ml syrup twice daily",
                    adults: "10ml syrup three times daily"
                }
            },
            {
                name: "Cetirizine",
                uses: "Antihistamine for allergic cough and throat irritation",
                dosage: {
                    infants: "2.5ml syrup once daily (6 months+)",
                    children: "5ml syrup once daily",
                    adults: "10mg tablet once daily"
                }
            },
            {
                name: "Azithromycin",
                uses: "Antibiotic for bacterial respiratory infections",
                dosage: {
                    infants: "As prescribed by pediatrician only",
                    children: "10mg/kg once daily for 3 days",
                    adults: "500mg once daily for 3 days"
                }
            }
        ],
        remedies: [
            "Honey with warm water before bedtime (not for infants under 1 year)",
            "Drink turmeric milk for its anti-inflammatory properties",
            "Steam inhalation with eucalyptus oil"
        ]
    },
    "body-pain": {
        name: "Body Pain",
        image: "assets/body-pain.jpg",
        medicines: [
            {
                name: "Ibuprofen",
                uses: "Anti-inflammatory for muscle and joint pain",
                dosage: {
                    infants: "Not recommended for infants",
                    children: "Consult pediatrician for appropriate dosing",
                    adults: "400-600mg tablet every 6-8 hours with food"
                }
            },
            {
                name: "Paracetamol",
                uses: "Pain reliever for general body aches",
                dosage: {
                    infants: "5-10ml syrup every 6 hours",
                    children: "10-15ml syrup or 250mg tablet every 6 hours",
                    adults: "500-650mg tablet every 4-6 hours"
                }
            },
            {
                name: "Diclofenac",
                uses: "Strong anti-inflammatory for severe body pain",
                dosage: {
                    infants: "Not recommended for infants",
                    children: "Consult pediatrician for dosing",
                    adults: "50mg tablet twice daily with food"
                }
            }
        ],
        remedies: [
            "Gentle massage with warm oil on affected areas",
            "Take a hot bath to relax muscles and reduce tension",
            "Apply heat pads to sore areas for 15-20 minutes"
        ]
    },
    asthma: {
        name: "Asthma",
        image: "assets/asthma.jpg",
        medicines: [
            {
                name: "Salbutamol",
                uses: "Quick relief for asthma symptoms and bronchospasm",
                dosage: {
                    infants: "As prescribed by pediatrician only",
                    children: "100-200mcg inhaler every 4-6 hours",
                    adults: "200-400mcg inhaler every 4-6 hours"
                }
            },
            {
                name: "Montelukast",
                uses: "Long-term asthma management and allergy prevention",
                dosage: {
                    infants: "Consult pediatrician for dosing",
                    children: "4-5mg chewable tablet once daily",
                    adults: "10mg tablet once daily"
                }
            },
            {
                name: "Fluticasone",
                uses: "Inhaled corticosteroid for chronic asthma control",
                dosage: {
                    infants: "As prescribed by pediatrician only",
                    children: "50-100mcg inhaler twice daily",
                    adults: "100-250mcg inhaler twice daily"
                }
            }
        ],
        remedies: [
            "Use a humidifier to add moisture to the air",
            "Avoid exposure to allergens and irritants like dust and smoke",
            "Practice breathing exercises and stay calm during attacks"
        ]
    },
    diabetes: {
        name: "Diabetes",
        image: "assets/diabetes.jpg",
        medicines: [
            {
                name: "Metformin",
                uses: "First-line medication for type 2 diabetes management",
                dosage: {
                    infants: "Not recommended for infants",
                    children: "As prescribed by pediatric endocrinologist",
                    adults: "500mg twice daily with meals, may increase gradually"
                }
            },
            {
                name: "Glipizide",
                uses: "Stimulates insulin release for blood sugar control",
                dosage: {
                    infants: "Not recommended for infants",
                    children: "Consult pediatrician for dosing",
                    adults: "2.5-5mg tablet twice daily with meals"
                }
            },
            {
                name: "Insulin",
                uses: "Hormone replacement for blood glucose regulation",
                dosage: {
                    infants: "As prescribed by pediatrician only",
                    children: "Dose based on blood sugar levels and weight",
                    adults: "Individualized based on blood glucose monitoring"
                }
            }
        ],
        remedies: [
            "Maintain a balanced diet with controlled carbohydrate intake",
            "Exercise regularly to improve insulin sensitivity",
            "Monitor blood sugar levels regularly and stay hydrated"
        ]
    }
};

// Comprehensive Medicine Data for individual searches
const medicineData = {
    paracetamol: {
        name: "Paracetamol",
        image: "assets/paracetamol.jpg",
        uses: "Fever, headache, mild to moderate pain relief",
        details: "Safe and effective pain reliever and fever reducer available in tablets, syrups, and suspensions.",
        dosage: {
            infants: "5-10ml syrup (80mg/5ml) every 6 hours",
            children: "10-15ml syrup or 250mg tablet every 6 hours",
            adults: "500-650mg tablet every 4-6 hours (max 4g/day)"
        }
    },
    "dolo-650": {
        name: "Dolo-650",
        image: "assets/dolo650.jpg",
        uses: "Fever, body pain, headache relief",
        details: "High-strength paracetamol formulation for effective fever and pain relief.",
        dosage: {
            infants: "Consult pediatrician for proper dosing",
            children: "Half tablet (325mg) twice daily with food",
            adults: "1 tablet (650mg) twice daily, max 3 tablets/day"
        }
    },
    cetirizine: {
        name: "Cetirizine",
        image: "assets/cetirizine.jpg",
        uses: "Cold symptoms, allergies, runny nose, sneezing, hives",
        details: "Second-generation antihistamine with minimal sedation effects.",
        dosage: {
            infants: "2.5ml syrup once daily (6 months+)",
            children: "5ml syrup once daily or half tablet",
            adults: "10mg tablet once daily, preferably at bedtime"
        }
    },
    ibuprofen: {
        name: "Ibuprofen",
        image: "assets/ibuprofen.jpg",
        uses: "Headache, inflammation, muscle pain, fever, arthritis",
        details: "Non-steroidal anti-inflammatory drug (NSAID) for pain and inflammation.",
        dosage: {
            infants: "Consult pediatrician for proper dosing",
            children: "5-10mg/kg body weight every 8 hours",
            adults: "400-600mg tablet every 6-8 hours with food"
        }
    },
    ambroxol: {
        name: "Ambroxol",
        image: "assets/ambroxol.jpg",
        uses: "Cough with mucus, respiratory congestion, bronchitis",
        details: "Mucolytic agent that helps break down and clear mucus from airways.",
        dosage: {
            infants: "2.5ml syrup twice daily",
            children: "5ml syrup twice daily",
            adults: "10ml syrup three times daily"
        }
    },
    metformin: {
        name: "Metformin",
        image: "assets/metformin.jpg",
        uses: "Type 2 diabetes, blood sugar control, PCOS",
        details: "First-line medication for type 2 diabetes management and insulin sensitivity.",
        dosage: {
            infants: "Not recommended for infants",
            children: "As prescribed by pediatric endocrinologist",
            adults: "500mg twice daily with meals, may increase gradually"
        }
    }
};

// Home Remedies Data for search functionality
const homeRemediesData = {
    "ginger-tea": {
        name: "Ginger Tea",
        preparation: "Boil 1 inch fresh ginger root in 2 cups water for 10 minutes. Add honey and lemon to taste.",
        benefits: "Helps with nausea, cold symptoms, inflammation, and digestive issues",
        usage: "Drink 2-3 times daily, especially effective when consumed warm",
        conditions: ["cold", "nausea", "inflammation", "digestive issues"]
    },
    "honey-warm-water": {
        name: "Honey + Warm Water",
        preparation: "Mix 1-2 tablespoons of pure honey in a glass of warm water. Stir well until dissolved.",
        benefits: "Soothes cough, provides energy, has antibacterial properties",
        usage: "Drink before bedtime for cough relief, or in morning for energy boost",
        conditions: ["cough", "sore throat", "energy boost"]
    },
    "turmeric-milk": {
        name: "Turmeric Milk",
        preparation: "Add 1/2 teaspoon turmeric powder to 1 cup warm milk. Add a pinch of black pepper and honey.",
        benefits: "Anti-inflammatory, boosts immunity, helps with cough and cold",
        usage: "Drink before bedtime for best results, especially during illness",
        conditions: ["cough", "cold", "inflammation", "immunity"]
    },
    "aloe-vera-juice": {
        name: "Aloe Vera Juice",
        preparation: "Extract fresh gel from aloe vera leaf and blend with water. Strain and drink fresh.",
        benefits: "Soothes digestive issues, helps with skin problems, anti-inflammatory",
        usage: "Drink 1/4 cup on empty stomach in morning, or apply topically for skin issues",
        conditions: ["digestive issues", "skin problems", "inflammation"]
    },
    "steam-inhalation": {
        name: "Steam Inhalation",
        preparation: "Boil water in a bowl, add eucalyptus oil or mint leaves. Cover head with towel and inhale steam.",
        benefits: "Clears nasal congestion, relieves cold symptoms, opens airways",
        usage: "Inhale for 5-10 minutes, 2-3 times daily during cold or congestion",
        conditions: ["cold", "cough", "nasal congestion", "sinusitis"]
    },
    "salt-water-gargle": {
        name: "Salt Water Gargle",
        preparation: "Mix 1/2 teaspoon salt in 1 cup warm water. Stir until salt dissolves completely.",
        benefits: "Reduces throat inflammation, kills bacteria, soothes sore throat",
        usage: "Gargle for 30 seconds, 3-4 times daily. Do not swallow the solution",
        conditions: ["sore throat", "mouth ulcers", "dental hygiene"]
    }
};

// Autocomplete suggestions arrays
const healthIssuesSuggestions = [
    "Fever", "Cold", "Headache", "Cough", "Body Pain", "Asthma", "Diabetes", 
    "Acidity", "Allergies", "Migraine", "Sore Throat", "Stomach Pain", 
    "Diarrhea", "Hypertension", "Skin Allergy", "Toothache", "Constipation", 
    "Heartburn", "High Cholesterol"
];

const medicinesSuggestions = [
    "Paracetamol", "Dolo-650", "Cetirizine", "Ibuprofen", "Ambroxol", "Metformin", 
    "Ranitidine", "Loratadine", "Sumatriptan", "Domperidone", "Loperamide", 
    "Losartan", "Calamine Lotion", "Simvastatin", "Omeprazole", "Azithromycin", 
    "Clopidogrel", "Amoxicillin"
];

const remediesSuggestions = [
    "Ginger Tea", "Honey + Warm Water", "Turmeric Milk", "Aloe Vera Juice", 
    "Steam Inhalation", "Salt Water Gargle"
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const autocompleteList = document.getElementById('autocompleteList');
const searchResults = document.getElementById('searchResults');
const backButton = document.getElementById('backButton');
const backBtn = document.getElementById('backBtn');
const healthIssueResult = document.getElementById('healthIssueResult');
const medicineResult = document.getElementById('medicineResult');
const remedyResult = document.getElementById('remedyResult');
const healthIssuesBtn = document.getElementById('healthIssuesBtn');
const healthIssuesDropdown = document.getElementById('healthIssuesDropdown');

// Navigation state management
let currentView = 'main';
let previousView = 'main';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Autocomplete functionality
    searchInput.addEventListener('input', handleAutocomplete);
    searchInput.addEventListener('focus', handleAutocomplete);

    // Back button functionality
    backBtn.addEventListener('click', goBack);

    // Dropdown functionality
    healthIssuesBtn.addEventListener('click', function() {
        healthIssuesDropdown.classList.toggle('show');
        this.querySelector('.dropdown-icon').classList.toggle('rotate');
    });

    // Health Issues Dropdown Items
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            const issue = this.dataset.issue;
            if (healthIssuesData[issue]) {
                showHealthIssueResult(healthIssuesData[issue]);
                healthIssuesDropdown.classList.remove('show');
                healthIssuesBtn.querySelector('.dropdown-icon').classList.remove('rotate');
            }
        });
    });

    // Health Tips Rotation
    startHealthTipsRotation();

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.menu-section')) {
            healthIssuesDropdown.classList.remove('show');
            healthIssuesBtn.querySelector('.dropdown-icon').classList.remove('rotate');
        }
        if (!e.target.closest('.search-input-wrapper')) {
            autocompleteList.classList.add('hidden');
        }
    });
}

// Autocomplete functionality
function handleAutocomplete() {
    const query = searchInput.value.toLowerCase().trim();
    autocompleteList.innerHTML = '';
    
    if (query.length < 2) {
        autocompleteList.classList.add('hidden');
        return;
    }

    const allSuggestions = [
        ...healthIssuesSuggestions.map(item => ({text: item, type: 'health'})),
        ...medicinesSuggestions.map(item => ({text: item, type: 'medicine'})),
        ...remediesSuggestions.map(item => ({text: item, type: 'remedy'}))
    ];

    const filteredSuggestions = allSuggestions
        .filter(item => item.text.toLowerCase().includes(query))
        .slice(0, 8);

    if (filteredSuggestions.length > 0) {
        filteredSuggestions.forEach(suggestion => {
            const div = document.createElement('div');
            div.className = 'autocomplete-item';
            div.innerHTML = `
                <i class="fas ${getIconForType(suggestion.type)}"></i>
                <span>${suggestion.text}</span>
                <small class="suggestion-type">${suggestion.type}</small>
            `;
            div.addEventListener('click', () => {
                searchInput.value = suggestion.text;
                autocompleteList.classList.add('hidden');
                performSearch();
            });
            autocompleteList.appendChild(div);
        });
        autocompleteList.classList.remove('hidden');
    } else {
        autocompleteList.classList.add('hidden');
    }
}

function getIconForType(type) {
    switch(type) {
        case 'health': return 'fa-heartbeat';
        case 'medicine': return 'fa-pills';
        case 'remedy': return 'fa-leaf';
        default: return 'fa-search';
    }
}

// Search functionality
function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    autocompleteList.classList.add('hidden');

    // Check if it's a health issue
    const healthIssueKey = findHealthIssue(query);
    if (healthIssueKey) {
        showHealthIssueResult(healthIssuesData[healthIssueKey]);
        return;
    }

    // Check if it's a medicine
    const medicineKey = findMedicine(query);
    if (medicineKey) {
        showMedicineResult(medicineData[medicineKey]);
        return;
    }

    // Check if it's a home remedy
    const remedyKey = findRemedy(query);
    if (remedyKey) {
        showRemedyResult(homeRemediesData[remedyKey]);
        return;
    }

    // No results found
    showNoResults();
}

function findHealthIssue(query) {
    return Object.keys(healthIssuesData).find(key => 
        key === query || 
        healthIssuesData[key].name.toLowerCase() === query ||
        healthIssuesData[key].name.toLowerCase().includes(query)
    );
}

function findMedicine(query) {
    return Object.keys(medicineData).find(key => 
        key === query || 
        medicineData[key].name.toLowerCase() === query ||
        medicineData[key].name.toLowerCase().includes(query)
    );
}

function findRemedy(query) {
    return Object.keys(homeRemediesData).find(key => 
        key === query || 
        homeRemediesData[key].name.toLowerCase() === query ||
        homeRemediesData[key].name.toLowerCase().includes(query)
    );
}

// Display functions
function showHealthIssueResult(issue) {
    hideAllResults();
    healthIssueResult.classList.remove('hidden');
    
    document.getElementById('issueName').textContent = issue.name;
    document.getElementById('issueImage').src = issue.image;
    
    const medicinesList = document.getElementById('medicinesList');
    medicinesList.innerHTML = '';
    issue.medicines.forEach(medicine => {
        const medicineCard = document.createElement('div');
        medicineCard.className = 'medicine-card';
        medicineCard.innerHTML = `
            <h5><i class="fas fa-pills"></i> ${medicine.name}</h5>
            <p><strong>Uses:</strong> ${medicine.uses}</p>
            <div class="dosage-info">
                <p><strong>Infants (0-1 yr):</strong> ${medicine.dosage.infants}</p>
                <p><strong>Children (1-12 yrs):</strong> ${medicine.dosage.children}</p>
                <p><strong>Adults (13+ yrs):</strong> ${medicine.dosage.adults}</p>
            </div>
        `;
        medicinesList.appendChild(medicineCard);
    });
    
    const remediesList = document.getElementById('remediesList');
    remediesList.innerHTML = '';
    issue.remedies.forEach(remedy => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-check-circle"></i> ${remedy}`;
        remediesList.appendChild(li);
    });
    
    showResults();
    updateNavigation('health-issue');
}

function showMedicineResult(medicine) {
    hideAllResults();
    medicineResult.classList.remove('hidden');
    
    document.getElementById('medicineName').textContent = medicine.name;
    document.getElementById('medicineImage').src = medicine.image;
    document.getElementById('medicineUses').textContent = medicine.uses;
    
    const dosageDetails = document.getElementById('dosageDetails');
    dosageDetails.innerHTML = `
        <div class="dosage-group">
            <h5><i class="fas fa-baby"></i> Infants (0-1 year):</h5>
            <p>${medicine.dosage.infants}</p>
        </div>
        <div class="dosage-group">
            <h5><i class="fas fa-child"></i> Children (1-12 years):</h5>
            <p>${medicine.dosage.children}</p>
        </div>
        <div class="dosage-group">
            <h5><i class="fas fa-user"></i> Adults (13+ years):</h5>
            <p>${medicine.dosage.adults}</p>
        </div>
    `;
    
    showResults();
    updateNavigation('medicine');
}

function showRemedyResult(remedy) {
    hideAllResults();
    remedyResult.classList.remove('hidden');
    
    document.getElementById('remedyName').textContent = remedy.name;
    document.getElementById('remedyPreparation').textContent = remedy.preparation;
    document.getElementById('remedyBenefits').textContent = remedy.benefits;
    document.getElementById('remedyUsage').textContent = remedy.usage;
    
    showResults();
    updateNavigation('remedy');
}

function showNoResults() {
    hideAllResults();
    searchResults.innerHTML = `
        <div class="no-results">
            <i class="fas fa-search"></i>
            <h3>No results found</h3>
            <p>Try searching for:</p>
            <ul>
                <li><strong>Health Issues:</strong> fever, diabetes, migraine, asthma</li>
                <li><strong>Medicines:</strong> paracetamol, metformin, cetirizine</li>
                <li><strong>Home Remedies:</strong> ginger tea, honey warm water, turmeric milk</li>
            </ul>
        </div>
    `;
    showResults();
    updateNavigation('no-results');
}

function hideAllResults() {
    healthIssueResult.classList.add('hidden');
    medicineResult.classList.add('hidden');
    remedyResult.classList.add('hidden');
}

function showResults() {
    searchResults.classList.remove('hidden');
    setTimeout(() => searchResults.classList.add('show'), 10);
}

function hideResults() {
    searchResults.classList.remove('show');
    setTimeout(() => searchResults.classList.add('hidden'), 300);
}

// Navigation functions
function updateNavigation(view) {
    previousView = currentView;
    currentView = view;
    
    if (view !== 'main') {
        backButton.classList.remove('hidden');
        setTimeout(() => backButton.classList.add('show'), 10);
    }
}

function goBack() {
    hideResults();
    backButton.classList.remove('show');
    setTimeout(() => backButton.classList.add('hidden'), 300);
    
    currentView = 'main';
    searchInput.value = '';
    
    // Close any open dropdowns
    healthIssuesDropdown.classList.remove('show');
    healthIssuesBtn.querySelector('.dropdown-icon').classList.remove('rotate');
}

// Health Tips Rotation
function startHealthTipsRotation() {
    let currentTip = 0;
    const tips = document.querySelectorAll('.tip-item');
    
    function rotateTips() {
        tips[currentTip].classList.remove('active');
        currentTip = (currentTip + 1) % tips.length;
        tips[currentTip].classList.add('active');
    }
    
    // Rotate tips every 5 seconds
    setInterval(rotateTips, 5000);
}
