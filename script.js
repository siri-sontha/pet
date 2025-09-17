
// Enhanced JavaScript with file upload functionality and improved interactions
class PetCareApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.reminders = [];
        this.firstAidData = [];
        this.init();
    }

    async init() {
        this.initNavigation();
        this.initTabs();
        this.initModals();
        this.initEventListeners();
        await this.loadFirstAidData();
        this.loadData();
        this.updateDashboard();
        this.displaySeasonalTips();
        this.initFirstAid();
        this.startReminderSystem();
    }

    // Utility method to sanitize HTML content
    sanitizeHTML(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    }

    // Load first aid data from JSON file
    async loadFirstAidData() {
        try {
            // In a real app, this would fetch from first_aid.json
            // For this example, we'll use a simplified version
            this.firstAidData = [
                {
                    "id": 1,
                    "title": "Choking",
                    "keywords": ["choking", "obstruction", "airway", "breathing"],
                    "steps": [
                        "Check if the pet is conscious and can breathe",
                        "Open the mouth and look for visible objects",
                        "For small objects, use tweezers to carefully remove",
                        "For large dogs: Hold rear legs up and give 5 sharp blows between shoulder blades",
                        "For small dogs/cats: Hold with back against your chest, give gentle blows",
                        "If object doesn't dislodge, perform abdominal thrusts",
                        "Get to veterinarian immediately"
                    ]
                },
                {
                    "id": 2,
                    "title": "Bleeding Wounds",
                    "keywords": ["bleeding", "cut", "wound", "injury", "blood"],
                    "steps": [
                        "Apply direct pressure with clean cloth or gauze",
                        "Keep pressure constant for 3-5 minutes",
                        "If bleeding continues, apply additional layers without removing first",
                        "For severe bleeding, apply pressure to nearest pressure point",
                        "Elevate the wound if possible",
                        "Apply cold compress to reduce swelling",
                        "Transport to veterinarian immediately"
                    ]
                },
                {
                    "id": 3,
                    "title": "Heat Stroke",
                    "keywords": ["heat", "overheating", "temperature", "panting", "hot"],
                    "steps": [
                        "Move pet to cool, shaded area immediately",
                        "Offer small amounts of cool (not cold) water",
                        "Apply cool, wet towels to head, neck, and chest",
                        "Use fan or air conditioning to cool pet",
                        "Check rectal temperature every 5 minutes",
                        "Stop cooling when temperature reaches 103°F (39.4°C)",
                        "Transport to veterinarian immediately"
                    ]
                },
                {
                    "id": 4,
                    "title": "Seizures",
                    "keywords": ["seizure", "convulsion", "fit", "tremor"],
                    "steps": [
                        "Clear area around pet to prevent injury",
                        "Do not attempt to restrain the pet",
                        "Do not put anything in the pet's mouth",
                        "Time the seizure duration",
                        "Keep the environment quiet and dark",
                        "After seizure, keep pet warm and quiet",
                        "Contact veterinarian immediately"
                    ]
                },
                {
                    "id": 5,
                    "title": "Poisoning",
                    "keywords": ["poison", "toxic", "ingestion", "chemical"],
                    "steps": [
                        "Identify the poison if possible",
                        "Do not induce vomiting unless instructed by veterinarian",
                        "Call veterinarian or poison control immediately",
                        "Bring container or sample of poison if possible",
                        "Follow professional instructions carefully"
                    ]
                }
            ];
        } catch (error) {
            console.error("Error loading first aid data:", error);
        }
    }

    // Initialize navigation
    initNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const sectionId = button.getAttribute('data-section');
                this.showSection(sectionId);

                // Update active button
                navButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    }

    // Initialize tabs
    initTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                this.showTab(tabId);

                // Update active button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    }

    // Initialize modals
    initModals() {
        const modal = document.getElementById('modal');
        const closeBtn = document.querySelector('.close');

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Initialize event listeners
    initEventListeners() {
        // Add pet button
        document.getElementById('addPetBtn').addEventListener('click', () => {
            this.showAddPetForm();
        });

        // Add vet button
        document.getElementById('addVetBtn').addEventListener('click', () => {
            this.showAddVetForm();
        });

        // Add grooming button
        document.getElementById('addGroomingBtn').addEventListener('click', () => {
            this.showAddGroomingForm();
        });

        // Add medication button
        document.getElementById('addMedicationBtn').addEventListener('click', () => {
            this.showAddMedicationForm();
        });

        // Add walk button
        document.getElementById('addWalkBtn').addEventListener('click', () => {
            this.addActivity('walk');
        });

        // Add playtime button
        document.getElementById('addPlaytimeBtn').addEventListener('click', () => {
            this.showAddPlaytimeForm();
        });

        // Add contact button
        document.getElementById('addContactBtn').addEventListener('click', () => {
            this.showAddContactForm();
        });

        // First aid search
        document.getElementById('firstAidSearch').addEventListener('input', (e) => {
            this.searchFirstAid(e.target.value);
        });
    }

    // Initialize first aid
    initFirstAid() {
        this.displayFirstAidInstructions();
    }

    // Show section
    showSection(sectionId) {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;

            // Load section-specific data
            if (sectionId === 'pets') {
                this.loadPets();
            } else if (sectionId === 'health') {
                this.loadHealthRecords();
            } else if (sectionId === 'activities') {
                this.loadActivities();
            } else if (sectionId === 'emergency' || sectionId === 'emergence') { // Handle both cases
                this.loadEmergencyContacts();
            }
        } else {
            console.error(`Section with ID '${sectionId}' not found`);
        }
    }

    // Show tab
    showTab(tabId) {
        const tabs = document.querySelectorAll('.tab-content');
        tabs.forEach(tab => {
            tab.classList.remove('active');
        });

        document.getElementById(tabId).classList.add('active');
    }

    // Show modal
    showModal(content) {
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modalBody');

        modalBody.innerHTML = content;
        modal.style.display = 'block';
    }

    // Load data from localStorage
    loadData() {
        // In a real app, this would load from localStorage or an API
        // For this example, we'll use sample data
        this.pets = JSON.parse(localStorage.getItem('pets')) || [
            {
                id: 1,
                name: 'Buddy',
                type: 'Dog',
                breed: 'Golden Retriever',
                age: '3 years',
                image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
            },
            {
                id: 2,
                name: 'Whiskers',
                type: 'Cat',
                breed: 'Siamese',
                age: '2 years',
                image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
            }
        ];

        this.vetVisits = JSON.parse(localStorage.getItem('vetVisits')) || [];
        this.groomingRecords = JSON.parse(localStorage.getItem('groomingRecords')) || [];
        this.medicationRecords = JSON.parse(localStorage.getItem('medicationRecords')) || [];
        this.activities = JSON.parse(localStorage.getItem('activities')) || [];
        this.contacts = JSON.parse(localStorage.getItem('contacts')) || [
            {
                id: 1,
                name: 'Main Vet Clinic',
                phone: '(555) 123-4567',
                type: 'Veterinarian'
            },
            {
                id: 2,
                name: 'Emergency Animal Hospital',
                phone: '(555) 987-6543',
                type: 'Emergency'
            }
        ];

        this.reminders = [
            {
                id: 1,
                type: 'medication',
                title: 'Give Buddy his flea medication',
                time: 'Today, 6:00 PM',
                completed: false
            },
            {
                id: 2,
                type: 'appointment',
                title: 'Vet appointment for Whiskers',
                time: 'Tomorrow, 10:00 AM',
                completed: false
            },
            {
                id: 3,
                type: 'grooming',
                title: 'Schedule grooming for Buddy',
                time: 'This weekend',
                completed: false
            }
        ];
    }

    // Save data to localStorage
    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    // Update dashboard
    updateDashboard() {
        this.displayReminders();
        this.displayQuickStats();
    }

    // Display reminders
    displayReminders() {
        const container = document.getElementById('todayReminders');
        if (!container) return;

        container.innerHTML = '';

        if (this.reminders.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No reminders for today</p>';
            return;
        }

        this.reminders.forEach(reminder => {
            const item = document.createElement('div');
            item.className = `reminder-item ${reminder.completed ? 'completed' : ''}`;
            item.innerHTML = `
                        <i class="fas ${reminder.completed ? 'fa-check-circle success' : 'fa-circle'} toggle-reminder" data-id="${reminder.id}"></i>
                        <div class="reminder-content">
                            <div class="reminder-title">${this.sanitizeHTML(reminder.title)}</div>
                            <div class="reminder-time text-muted">${this.sanitizeHTML(reminder.time)}</div>
                        </div>
                        <i class="fas fa-trash-alt danger delete-reminder" data-id="${reminder.id}"></i>
                    `;
            container.appendChild(item);
        });

        // Add event listeners for toggling and deleting
        document.querySelectorAll('.toggle-reminder').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                this.toggleReminder(id);
            });
        });

        document.querySelectorAll('.delete-reminder').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                this.deleteReminder(id);
            });
        });
    }

    // Display quick stats
    displayQuickStats() {
        const container = document.getElementById('quickStats');
        if (!container) return;

        const stats = [
            { number: this.pets.length, label: 'Pets' },
            { number: this.vetVisits.length, label: 'Vet Visits' },
            { number: this.activities.length, label: 'Activities' },
            { number: this.reminders.filter(r => !r.completed).length, label: 'Pending Reminders' }
        ];

        container.innerHTML = '';

        stats.forEach(stat => {
            const item = document.createElement('div');
            item.className = 'stat-item';
            item.innerHTML = `
                        <div class="stat-number">${stat.number}</div>
                        <div class="stat-label">${stat.label}</div>
                    `;
            container.appendChild(item);
        });
    }

    // Display seasonal tips
    displaySeasonalTips() {
        const container = document.getElementById('seasonalTips');
        if (!container) return;

        const tips = [
            { icon: 'fas fa-sun', text: 'Keep pets hydrated during hot weather' },
            { icon: 'fas fa-snowflake', text: 'Protect paws from ice and salt in winter' },
            { icon: 'fas fa-leaf', text: 'Check for ticks after outdoor activities' },
            { icon: 'fas fa-wind', text: 'Be aware of seasonal allergies in pets' }
        ];

        container.innerHTML = '';

        tips.forEach(tip => {
            const item = document.createElement('div');
            item.className = 'tip-item';
            item.innerHTML = `
                        <i class="${tip.icon}"></i>
                        <span>${tip.text}</span>
                    `;
            container.appendChild(item);
        });
    }

    // Load pets
    loadPets() {
        const container = document.getElementById('petsList');
        if (!container) return;

        container.innerHTML = '';

        if (this.pets.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No pets added yet. Click "Add Pet" to get started!</p>';
            return;
        }

        this.pets.forEach(pet => {
            const card = document.createElement('div');
            card.className = 'card pet-card';
            card.innerHTML = `
                        <div class="pet-photo-container">
                            <img src="${pet.image}" alt="${pet.name}" class="pet-photo">
                        </div>
                        <h3 class="pet-name">${this.sanitizeHTML(pet.name)}</h3>
                        <div class="pet-info">
                            <span class="badge">${pet.type}</span>
                            <span class="badge">${pet.breed}</span>
                            <span class="badge">${pet.age}</span>
                        </div>
                        <div class="pet-actions">
                            <button class="btn btn-primary view-pet" data-id="${pet.id}">View Details</button>
                            <button class="btn btn-danger delete-pet" data-id="${pet.id}">Remove</button>
                        </div>
                    `;
            container.appendChild(card);
        });

        // Add event listeners for view and delete
        document.querySelectorAll('.view-pet').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                this.viewPet(id);
            });
        });

        document.querySelectorAll('.delete-pet').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                this.deletePet(id);
            });
        });
    }

    // Load health records
    loadHealthRecords() {
        this.loadVetVisits();
        this.loadGroomingRecords();
        this.loadMedicationRecords();
    }

    // Load vet visits
    loadVetVisits() {
        const container = document.getElementById('vetList');
        if (!container) return;

        container.innerHTML = '';

        if (this.vetVisits.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No vet visits recorded yet</p>';
            return;
        }

        this.vetVisits.forEach(visit => {
            const item = document.createElement('div');
            item.className = 'record-item';
            item.innerHTML = `
                        <div class="record-header">
                            <span class="record-title">${this.sanitizeHTML(visit.petName)} - ${this.sanitizeHTML(visit.reason)}</span>
                            <span class="record-date">${this.sanitizeHTML(visit.date)}</span>
                        </div>
                        <div class="record-content">
                            <p>${this.sanitizeHTML(visit.notes)}</p>
                        </div>
                    `;
            container.appendChild(item);
        });
    }

    // Load grooming records
    loadGroomingRecords() {
        const container = document.getElementById('groomingList');
        if (!container) return;

        container.innerHTML = '';

        if (this.groomingRecords.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No grooming records yet</p>';
            return;
        }

        this.groomingRecords.forEach(record => {
            const item = document.createElement('div');
            item.className = 'record-item';
            item.innerHTML = `
                        <div class="record-header">
                            <span class="record-title">${this.sanitizeHTML(record.petName)} - ${this.sanitizeHTML(record.service)}</span>
                            <span class="record-date">${this.sanitizeHTML(record.date)}</span>
                        </div>
                        <div class="record-content">
                            <p>${this.sanitizeHTML(record.notes)}</p>
                        </div>
                    `;
            container.appendChild(item);
        });
    }

    // Load medication records
    loadMedicationRecords() {
        const container = document.getElementById('medicationList');
        if (!container) return;

        container.innerHTML = '';

        if (this.medicationRecords.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No medication records yet</p>';
            return;
        }

        this.medicationRecords.forEach(record => {
            const item = document.createElement('div');
            item.className = 'record-item';
            item.innerHTML = `
                        <div class="record-header">
                            <span class="record-title">${this.sanitizeHTML(record.petName)} - ${this.sanitizeHTML(record.medication)}</span>
                            <span class="record-date">${this.sanitizeHTML(record.date)}</span>
                        </div>
                        <div class="record-content">
                            <p>Dosage: ${this.sanitizeHTML(record.dosage)}</p>
                            <p>Frequency: ${this.sanitizeHTML(record.frequency)}</p>
                            <p>${this.sanitizeHTML(record.notes)}</p>
                        </div>
                    `;
            container.appendChild(item);
        });
    }

    // Load activities
    loadActivities() {
        this.updateActivityCounts();
        this.displayActivityHistory();
    }

    // Update activity counts
    updateActivityCounts() {
        const today = new Date().toDateString();
        const walksToday = this.activities.filter(a => a.type === 'walk' && new Date(a.date).toDateString() === today).length;
        const playtimeToday = this.activities.filter(a => a.type === 'playtime' && new Date(a.date).toDateString() === today)
            .reduce((total, a) => total + a.duration, 0);

        document.getElementById('walkCount').textContent = walksToday;
        document.getElementById('playtimeCount').textContent = playtimeToday;

        // Calculate streak (simplified)
        const streak = this.calculateStreak();
        document.getElementById('streakCount').textContent = streak;
    }

    // Calculate streak
    calculateStreak() {
        // Simplified streak calculation
        // In a real app, this would be more sophisticated
        return Math.min(this.activities.length, 14);
    }

    // Display activity history
    displayActivityHistory() {
        const container = document.getElementById('activityHistory');
        if (!container) return;

        container.innerHTML = '<h3>Recent Activities</h3>';

        if (this.activities.length === 0) {
            container.innerHTML += '<p class="text-muted text-center">No activities recorded yet</p>';
            return;
        }

        const list = document.createElement('div');
        list.className = 'records-list';

        // Show only recent activities
        const recentActivities = [...this.activities].reverse().slice(0, 5);

        recentActivities.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'record-item';

            let content = '';
            if (activity.type === 'walk') {
                content = `<i class="fas fa-walking"></i> Walked ${this.sanitizeHTML(activity.petName)} for ${this.sanitizeHTML(activity.duration)} minutes`;
            } else if (activity.type === 'playtime') {
                content = `<i class="fas fa-gamepad"></i> Played with ${this.sanitizeHTML(activity.petName)} for ${this.sanitizeHTML(activity.duration)} minutes`;
            }

            item.innerHTML = `
                        <div class="record-header">
                            <span class="record-title">${content}</span>
                            <span class="record-date">${this.sanitizeHTML(activity.date)}</span>
                        </div>
                    `;
            list.appendChild(item);
        });

        container.appendChild(list);
    }

    // Load emergency contacts
    loadEmergencyContacts() {
        const container = document.getElementById('emergencyContacts');
        if (!container) return;

        container.innerHTML = '';

        if (this.contacts.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No emergency contacts added yet</p>';
            return;
        }

        this.contacts.forEach(contact => {
            const item = document.createElement('div');
            item.className = 'contact-item';
            item.innerHTML = `
                        <div class="contact-header">
                            <span class="contact-name">${this.sanitizeHTML(contact.name)}</span>
                            <span class="badge">${this.sanitizeHTML(contact.type)}</span>
                        </div>
                        <div class="contact-content">
                            <a href="tel:${this.sanitizeHTML(contact.phone)}" class="contact-phone">
                                <i class="fas fa-phone"></i> ${this.sanitizeHTML(contact.phone)}
                            </a>
                        </div>
                    `;
            container.appendChild(item);
        });
    }

    // Display first aid instructions
    displayFirstAidInstructions() {
        const container = document.getElementById('firstAidInstructions');
        if (!container) return;

        container.innerHTML = '';

        this.firstAidData.forEach(item => {
            const aidItem = document.createElement('div');
            aidItem.className = 'first-aid-item';

            let stepsHTML = '';
            item.steps.forEach((step, index) => {
                stepsHTML += `<li>${this.sanitizeHTML(step)}</li>`;
            });

            aidItem.innerHTML = `
                        <h4 class="first-aid-title">
                            <i class="fas fa-first-aid"></i> ${this.sanitizeHTML(item.title)}
                        </h4>
                        <div class="first-aid-content">
                            <ol class="first-aid-steps">${stepsHTML}</ol>
                        </div>
                    `;

            container.appendChild(aidItem);
        });
    }

    // Search first aid
    searchFirstAid(query) {
        const container = document.getElementById('firstAidInstructions');
        if (!container) return;

        if (!query.trim()) {
            this.displayFirstAidInstructions();
            return;
        }

        const filteredData = this.firstAidData.filter(item => {
            const searchableText = `${item.title} ${item.keywords.join(' ')} ${item.steps.join(' ')}`.toLowerCase();
            return searchableText.includes(query.toLowerCase());
        });

        container.innerHTML = '';

        if (filteredData.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No matching first aid instructions found</p>';
            return;
        }

        filteredData.forEach(item => {
            const aidItem = document.createElement('div');
            aidItem.className = 'first-aid-item';

            let stepsHTML = '';
            item.steps.forEach((step, index) => {
                stepsHTML += `<li>${this.sanitizeHTML(step)}</li>`;
            });

            aidItem.innerHTML = `
                        <h4 class="first-aid-title">
                            <i class="fas fa-first-aid"></i> ${this.sanitizeHTML(item.title)}
                        </h4>
                        <div class="first-aid-content">
                            <ol class="first-aid-steps">${stepsHTML}</ol>
                        </div>
                    `;

            container.appendChild(aidItem);
        });
    }

    // Show add pet form
    showAddPetForm() {
        const formHTML = `
                    <h2>Add New Pet</h2>
                    <form id="addPetForm">
                        <div class="image-upload-container">
                            <div class="image-preview" id="petImagePreview">
                                <i class="fas fa-camera"></i>
                            </div>
                            <label for="petImage" class="upload-btn">
                                <i class="fas fa-upload"></i> Upload Photo
                            </label>
                            <input type="file" id="petImage" accept="image/png, image/jpeg">
                        </div>
                        <div class="form-group">
                            <label for="petName">Pet Name</label>
                            <input type="text" id="petName" required>
                        </div>
                        <div class="form-group">
                            <label for="petType">Type</label>
                            <select id="petType" required>
                                <option value="">Select Type</option>
                                <option value="Dog">Dog</option>
                                <option value="Cat">Cat</option>
                                <option value="Bird">Bird</option>
                                <option value="Rabbit">Rabbit</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="petBreed">Breed</label>
                            <input type="text" id="petBreed" required>
                        </div>
                        <div class="form-group">
                            <label for="petAge">Age</label>
                            <input type="text" id="petAge" placeholder="e.g., 2 years" required>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-danger" id="cancelPetBtn">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Pet</button>
                        </div>
                    </form>
                `;

        this.showModal(formHTML);

        // Add event listeners
        document.getElementById('cancelPetBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });

        document.getElementById('addPetForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPet();
        });

        // Handle image upload preview
        document.getElementById('petImage').addEventListener('change', (e) => {
            this.previewImage(e.target, 'petImagePreview');
        });
    }

    // Preview image
    previewImage(input, previewId) {
        const preview = document.getElementById(previewId);
        const file = input.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = function (e) {
                preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            }

            reader.readAsDataURL(file);
        }
    }

    // Add pet
    addPet() {
        const name = document.getElementById('petName').value;
        const type = document.getElementById('petType').value;
        const breed = document.getElementById('petBreed').value;
        const age = document.getElementById('petAge').value;
        const imageInput = document.getElementById('petImage');

        // In a real app, we would upload the image to a server
        // For this example, we'll use a placeholder or the uploaded image as data URL
        let imageUrl = 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80';

        if (imageInput.files && imageInput.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imageUrl = e.target.result;
                this.savePet(name, type, breed, age, imageUrl);
            };
            reader.readAsDataURL(imageInput.files[0]);
        } else {
            this.savePet(name, type, breed, age, imageUrl);
        }
    }

    // Save pet
    savePet(name, type, breed, age, imageUrl) {
        const newPet = {
            id: Date.now(),
            name,
            type,
            breed,
            age,
            image: imageUrl
        };

        this.pets.push(newPet);
        this.saveData('pets', this.pets);

        document.getElementById('modal').style.display = 'none';
        this.showToast('Pet added successfully!', 'success');
        this.loadPets();
    }

    // View pet
    viewPet(id) {
        const pet = this.pets.find(p => p.id === id);
        if (!pet) return;

        const formHTML = `
                    <h2>Pet Details</h2>
                    <div class="image-upload-container">
                        <div class="image-preview">
                            <img src="${pet.image}" alt="${pet.name}">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Name</label>
                        <input type="text" value="${this.sanitizeHTML(pet.name)}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Type</label>
                        <input type="text" value="${this.sanitizeHTML(pet.type)}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Breed</label>
                        <input type="text" value="${this.sanitizeHTML(pet.breed)}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Age</label>
                        <input type="text" value="${this.sanitizeHTML(pet.age)}" readonly>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-danger" id="closePetBtn">Close</button>
                    </div>
                `;

        this.showModal(formHTML);

        // Add event listener
        document.getElementById('closePetBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });
    }

    // Delete pet
    deletePet(id) {
        if (confirm('Are you sure you want to remove this pet?')) {
            this.pets = this.pets.filter(p => p.id !== id);
            this.saveData('pets', this.pets);
            this.showToast('Pet removed successfully!', 'success');
            this.loadPets();
        }
    }

    // Show add vet form
    showAddVetForm() {
        const formHTML = `
                    <h2>Add Vet Visit</h2>
                    <form id="addVetForm">
                        <div class="form-group">
                            <label for="vetPet">Pet</label>
                            <select id="vetPet" required>
                                <option value="">Select Pet</option>
                                ${this.pets.map(pet => `<option value="${pet.id}">${this.sanitizeHTML(pet.name)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="vetDate">Date</label>
                            <input type="date" id="vetDate" required>
                        </div>
                        <div class="form-group">
                            <label for="vetReason">Reason for Visit</label>
                            <input type="text" id="vetReason" required>
                        </div>
                        <div class="form-group">
                            <label for="vetNotes">Notes</label>
                            <textarea id="vetNotes"></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-danger" id="cancelVetBtn">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Visit</button>
                        </div>
                    </form>
                `;

        this.showModal(formHTML);

        // Set today's date as default
        document.getElementById('vetDate').valueAsDate = new Date();

        // Add event listeners
        document.getElementById('cancelVetBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });

        document.getElementById('addVetForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addVetVisit();
        });
    }

    // Add vet visit
    addVetVisit() {
        const petId = parseInt(document.getElementById('vetPet').value);
        const pet = this.pets.find(p => p.id === petId);
        const date = document.getElementById('vetDate').value;
        const reason = document.getElementById('vetReason').value;
        const notes = document.getElementById('vetNotes').value;

        const newVisit = {
            id: Date.now(),
            petId,
            petName: pet.name,
            date,
            reason,
            notes
        };

        this.vetVisits.push(newVisit);
        this.saveData('vetVisits', this.vetVisits);

        document.getElementById('modal').style.display = 'none';
        this.showToast('Vet visit recorded successfully!', 'success');
        this.loadVetVisits();
    }

    // Show add grooming form
    showAddGroomingForm() {
        const formHTML = `
                    <h2>Add Grooming Schedule</h2>
                    <form id="addGroomingForm">
                        <div class="form-group">
                            <label for="groomingPet">Pet</label>
                            <select id="groomingPet" required>
                                <option value="">Select Pet</option>
                                ${this.pets.map(pet => `<option value="${pet.id}">${this.sanitizeHTML(pet.name)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="groomingDate">Date</label>
                            <input type="date" id="groomingDate" required>
                        </div>
                        <div class="form-group">
                            <label for="groomingService">Service</label>
                            <input type="text" id="groomingService" required>
                        </div>
                        <div class="form-group">
                            <label for="groomingNotes">Notes</label>
                            <textarea id="groomingNotes"></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-danger" id="cancelGroomingBtn">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Schedule</button>
                        </div>
                    </form>
                `;

        this.showModal(formHTML);

        // Set today's date as default
        document.getElementById('groomingDate').valueAsDate = new Date();

        // Add event listeners
        document.getElementById('cancelGroomingBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });

        document.getElementById('addGroomingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addGrooming();
        });
    }

    // Add grooming
    addGrooming() {
        const petId = parseInt(document.getElementById('groomingPet').value);
        const pet = this.pets.find(p => p.id === petId);
        const date = document.getElementById('groomingDate').value;
        const service = document.getElementById('groomingService').value;
        const notes = document.getElementById('groomingNotes').value;

        const newGrooming = {
            id: Date.now(),
            petId,
            petName: pet.name,
            date,
            service,
            notes
        };

        this.groomingRecords.push(newGrooming);
        this.saveData('groomingRecords', this.groomingRecords);

        document.getElementById('modal').style.display = 'none';
        this.showToast('Grooming schedule added successfully!', 'success');
        this.loadGroomingRecords();
    }

    // Show add medication form
    showAddMedicationForm() {
        const formHTML = `
                    <h2>Add Medication</h2>
                    <form id="addMedicationForm">
                        <div class="form-group">
                            <label for="medicationPet">Pet</label>
                            <select id="medicationPet" required>
                                <option value="">Select Pet</option>
                                ${this.pets.map(pet => `<option value="${pet.id}">${this.sanitizeHTML(pet.name)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="medicationName">Medication Name</label>
                            <input type="text" id="medicationName" required>
                        </div>
                        <div class="form-group">
                            <label for="medicationDosage">Dosage</label>
                            <input type="text" id="medicationDosage" required>
                        </div>
                        <div class="form-group">
                            <label for="medicationFrequency">Frequency</label>
                            <input type="text" id="medicationFrequency" placeholder="e.g., Twice daily" required>
                        </div>
                        <div class="form-group">
                            <label for="medicationStartDate">Start Date continue the code                        <div class="form-group">
                            <label for="medicationStartDate">Start Date</label>
                            <input type="date" id="medicationStartDate" required>
                        </div>
                        <div class="form-group">
                            <label for="medicationNotes">Notes</label>
                            <textarea id="medicationNotes"></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-danger" id="cancelMedicationBtn">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Medication</button>
                        </div>
                    </form>
                `;

        this.showModal(formHTML);

        // Set today's date as default
        document.getElementById('medicationStartDate').valueAsDate = new Date();

        // Add event listeners
        document.getElementById('cancelMedicationBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });

        document.getElementById('addMedicationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addMedication();
        });
    }

    // Add medication
    addMedication() {
        const petId = parseInt(document.getElementById('medicationPet').value);
        const pet = this.pets.find(p => p.id === petId);
        const name = document.getElementById('medicationName').value;
        const dosage = document.getElementById('medicationDosage').value;
        const frequency = document.getElementById('medicationFrequency').value;
        const startDate = document.getElementById('medicationStartDate').value;
        const notes = document.getElementById('medicationNotes').value;

        const newMedication = {
            id: Date.now(),
            petId,
            petName: pet.name,
            medication: name,
            dosage,
            frequency,
            date: startDate,
            notes
        };

        this.medicationRecords.push(newMedication);
        this.saveData('medicationRecords', this.medicationRecords);

        document.getElementById('modal').style.display = 'none';
        this.showToast('Medication added successfully!', 'success');
        this.loadMedicationRecords();
    }

    // Add activity
    addActivity(type) {
        const today = new Date().toDateString();

        if (type === 'walk') {
            this.activities.push({
                id: Date.now(),
                type: 'walk',
                petName: 'Buddy', // In a real app, you would select which pet
                duration: 15,
                date: today
            });

            this.saveData('activities', this.activities);
            this.showToast('Walk added successfully!', 'success');
            this.updateActivityCounts();

            // Add animation
            const walkCount = document.getElementById('walkCount');
            walkCount.classList.add('bounce');
            setTimeout(() => walkCount.classList.remove('bounce'), 1000);
        }
    }

    // Show add playtime form
    showAddPlaytimeForm() {
        const formHTML = `
                    <h2>Add Playtime</h2>
                    <form id="addPlaytimeForm">
                        <div class="form-group">
                            <label for="playtimePet">Pet</label>
                            <select id="playtimePet" required>
                                <option value="">Select Pet</option>
                                ${this.pets.map(pet => `<option value="${pet.id}">${this.sanitizeHTML(pet.name)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="playtimeDuration">Duration (minutes)</label>
                            <input type="number" id="playtimeDuration" min="1" max="120" value="15" required>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-danger" id="cancelPlaytimeBtn">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Playtime</button>
                        </div>
                    </form>
                `;

        this.showModal(formHTML);

        // Add event listeners
        document.getElementById('cancelPlaytimeBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });

        document.getElementById('addPlaytimeForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPlaytime();
        });
    }

    // Add playtime
    addPlaytime() {
        const petId = parseInt(document.getElementById('playtimePet').value);
        const pet = this.pets.find(p => p.id === petId);
        const duration = parseInt(document.getElementById('playtimeDuration').value);
        const today = new Date().toDateString();

        this.activities.push({
            id: Date.now(),
            type: 'playtime',
            petName: pet.name,
            duration,
            date: today
        });

        this.saveData('activities', this.activities);
        document.getElementById('modal').style.display = 'none';
        this.showToast('Playtime added successfully!', 'success');
        this.updateActivityCounts();

        // Add animation
        const playtimeCount = document.getElementById('playtimeCount');
        playtimeCount.classList.add('bounce');
        setTimeout(() => playtimeCount.classList.remove('bounce'), 1000);
    }

    // Show add contact form
    showAddContactForm() {
        const formHTML = `
                    <h2>Add Emergency Contact</h2>
                    <form id="addContactForm">
                        <div class="form-group">
                            <label for="contactName">Contact Name</label>
                            <input type="text" id="contactName" required>
                        </div>
                        <div class="form-group">
                            <label for="contactPhone">Phone Number</label>
                            <input type="tel" id="contactPhone" required>
                        </div>
                        <div class="form-group">
                            <label for="contactType">Contact Type</label>
                            <select id="contactType" required>
                                <option value="Veterinarian">Veterinarian</option>
                                <option value="Emergency">Emergency</option>
                                <option value="Pet Sitter">Pet Sitter</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-danger" id="cancelContactBtn">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Contact</button>
                        </div>
                    </form>
                `;

        this.showModal(formHTML);

        // Add event listeners
        document.getElementById('cancelContactBtn').addEventListener('click', () => {
            document.getElementById('modal').style.display = 'none';
        });

        document.getElementById('addContactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addContact();
        });
    }

    // Add contact
    addContact() {
        const name = document.getElementById('contactName').value;
        const phone = document.getElementById('contactPhone').value;
        const type = document.getElementById('contactType').value;

        const newContact = {
            id: Date.now(),
            name,
            phone,
            type
        };

        this.contacts.push(newContact);
        this.saveData('contacts', this.contacts);

        document.getElementById('modal').style.display = 'none';
        this.showToast('Contact added successfully!', 'success');
        this.loadEmergencyContacts();
    }

    // Toggle reminder
    toggleReminder(id) {
        const reminder = this.reminders.find(r => r.id === id);
        if (reminder) {
            reminder.completed = !reminder.completed;
            this.saveData('reminders', this.reminders);
            this.displayReminders();
        }
    }

    // Delete reminder
    deleteReminder(id) {
        if (confirm('Are you sure you want to delete this reminder?')) {
            this.reminders = this.reminders.filter(r => r.id !== id);
            this.saveData('reminders', this.reminders);
            this.displayReminders();
            this.showToast('Reminder deleted successfully!', 'success');
        }
    }

    // Start reminder system
    startReminderSystem() {
        // Check for reminders every minute (in a real app, this would be less frequent)
        setInterval(() => {
            this.checkReminders();
        }, 60000);

        // Initial check
        this.checkReminders();
    }

    // Check reminders
    checkReminders() {
        // In a real app, this would check for upcoming reminders
        // and show notifications if needed
        console.log('Checking for reminders...');
    }

    // Show toast notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                    <span>${message}</span>
                `;

        document.body.appendChild(toast);

        // Remove toast after animation completes
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 3000);
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new PetCareApp();

    // Make app globally available for debugging
    window.petCareApp = app;
});