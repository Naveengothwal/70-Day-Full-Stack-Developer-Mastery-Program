// 70-Day Full-Stack Developer Study Plan Application
class StudyPlanApp {
    constructor() {
        this.curriculum = null;
        this.currentDay = 1;
        this.completedDays = new Set();
        this.currentPhase = 1;
        this.allDaysData = new Map();
        
        this.init();
    }

    async init() {
        await this.loadCurriculum();
        this.generateAllDaysData();
        this.setupEventListeners();
        this.renderPhases();
        this.renderTimeline();
        this.renderTechnologyStack();
        this.updateProgress();
        this.updateStats();
        this.startAnimations();
    }

    async loadCurriculum() {
        try {
            this.curriculum = {
                "title": "70-Day Full-Stack Developer Mastery Program",
                "subtitle": "HTML, CSS, JS, ReactJS, Node.js, SQL, C#, Spring Boot, DSA & DBMS",
                "overview": "Complete transformation from beginner to full-stack developer in 70 days",
                "total_days": 70,
                "weeks": 10,
                "daily_hours": "6-8 hours",
                "phases": [
                    {
                        "phase": 1,
                        "title": "Frontend Foundation",
                        "duration": "Days 1-20",
                        "weeks": "Weeks 1-3",
                        "description": "Master the fundamentals of web frontend development",
                        "technologies": ["HTML5", "CSS3", "JavaScript ES6+", "ReactJS"],
                        "color": "#007AFF",
                        "days": [
                            {
                                "day": 1,
                                "title": "Web Development Introduction & HTML Basics",
                                "topics": ["Web development overview", "HTML structure and semantics", "HTML tags and elements", "Forms and validation", "Accessibility basics"],
                                "project": "Personal profile webpage",
                                "technologies": ["HTML5"],
                                "practice": "Build 3 different webpage layouts",
                                "hours": "6-8 hours"
                            },
                            {
                                "day": 2,
                                "title": "Advanced HTML & Document Structure",
                                "topics": ["Semantic HTML", "HTML5 new elements", "Meta tags", "SEO basics", "HTML best practices"],
                                "project": "Multi-page website structure",
                                "technologies": ["HTML5", "SEO"],
                                "practice": "Create a blog template with proper semantic structure",
                                "hours": "6-8 hours"
                            }
                        ]
                    },
                    {
                        "phase": 2,
                        "title": "Backend Development",
                        "duration": "Days 21-40",
                        "weeks": "Weeks 4-6",
                        "description": "Master backend technologies and server-side development",
                        "technologies": ["Node.js", "Express.js", "SQL", "DBMS"],
                        "color": "#10B981",
                        "days": [
                            {
                                "day": 21,
                                "title": "Node.js Fundamentals",
                                "topics": ["Node.js runtime", "NPM package manager", "Modules and require", "File system operations", "Process and environment"],
                                "project": "Basic Node.js server",
                                "technologies": ["Node.js", "NPM"],
                                "practice": "Build CLI applications",
                                "hours": "6-8 hours"
                            }
                        ]
                    },
                    {
                        "phase": 3,
                        "title": "Enterprise Technologies",
                        "duration": "Days 41-55",
                        "weeks": "Weeks 7-8",
                        "description": "Learn enterprise-level technologies: C# and Spring Boot",
                        "technologies": ["C#", "ASP.NET Core", "Spring Boot", "Java"],
                        "color": "#8B5CF6",
                        "days": [
                            {
                                "day": 41,
                                "title": "C# Language Fundamentals",
                                "topics": ["C# syntax", "Data types", "Variables", "Operators", "Control structures"],
                                "project": "Console calculator",
                                "technologies": ["C#", ".NET"],
                                "practice": "Solve basic C# problems",
                                "hours": "6-8 hours"
                            }
                        ]
                    },
                    {
                        "phase": 4,
                        "title": "Data Structures & Algorithms",
                        "duration": "Days 56-70",
                        "weeks": "Weeks 9-10",
                        "description": "Master DSA for technical interviews and optimization",
                        "technologies": ["DSA", "Algorithm Design", "Problem Solving"],
                        "color": "#F59E0B",
                        "days": [
                            {
                                "day": 56,
                                "title": "DSA Introduction & Complexity Analysis",
                                "topics": ["Time complexity", "Space complexity", "Big O notation", "Algorithm analysis", "Performance metrics"],
                                "project": "Algorithm complexity calculator",
                                "technologies": ["DSA Fundamentals"],
                                "practice": "Analyze algorithm complexities",
                                "hours": "6-8 hours"
                            }
                        ]
                    }
                ]
            };
        } catch (error) {
            console.error('Failed to load curriculum:', error);
        }
    }

    generateAllDaysData() {
        this.allDaysData.clear();
        
        // Add specific days from curriculum
        this.curriculum.phases.forEach(phase => {
            phase.days.forEach(day => {
                this.allDaysData.set(day.day, { ...day, phase: phase });
            });
        });

        // Generate data for missing days
        for (let dayNum = 1; dayNum <= 70; dayNum++) {
            if (!this.allDaysData.has(dayNum)) {
                const phase = this.getPhaseForDay(dayNum);
                const dayData = {
                    day: dayNum,
                    title: `${phase.title} - Day ${dayNum}`,
                    topics: this.generateTopicsForDay(dayNum, phase),
                    project: this.generateProjectForDay(dayNum, phase),
                    technologies: phase.technologies,
                    practice: `Practice exercises and coding challenges for ${phase.title}`,
                    hours: "6-8 hours",
                    phase: phase
                };
                this.allDaysData.set(dayNum, dayData);
            }
        }
    }

    generateTopicsForDay(dayNum, phase) {
        const specificTopics = {
            3: ['CSS Advanced Styling', 'Flexbox Layout', 'CSS Grid', 'Responsive Design'],
            4: ['JavaScript Basics', 'Variables and Functions', 'DOM Manipulation', 'Event Handling'],
            5: ['JavaScript Advanced', 'ES6 Features', 'Async Programming', 'Error Handling'],
            22: ['Express.js Framework', 'Middleware', 'Routing', 'Request Handling'],
            25: ['Database Design', 'SQL Queries', 'Joins and Relations', 'Query Optimization'],
            42: ['C# Object-Oriented Programming', 'Classes and Inheritance', 'Polymorphism', 'Interfaces'],
            45: ['ASP.NET Core MVC', 'Controllers and Actions', 'Views and Models', 'Dependency Injection'],
            57: ['Arrays and Linked Lists', 'Stack and Queue', 'Hash Tables', 'Tree Structures'],
            60: ['Sorting Algorithms', 'Searching Algorithms', 'Graph Algorithms', 'Dynamic Programming']
        };

        if (specificTopics[dayNum]) return specificTopics[dayNum];

        const phaseTopics = {
            1: ['Frontend Development', 'User Interface Design', 'Web Standards', 'Browser Compatibility'],
            2: ['Backend Architecture', 'Server-side Logic', 'Database Integration', 'API Development'],
            3: ['Enterprise Patterns', 'Framework Usage', 'Architecture Design', 'Best Practices'],
            4: ['Algorithm Analysis', 'Data Structure Implementation', 'Problem Solving', 'Code Optimization']
        };

        return phaseTopics[phase.phase] || ['Learning Activities', 'Practice Exercises', 'Project Work', 'Code Review'];
    }

    generateProjectForDay(dayNum, phase) {
        const specificProjects = {
            3: 'Responsive portfolio website',
            4: 'Interactive JavaScript calculator',
            5: 'Dynamic web application with forms',
            22: 'Express.js REST API server',
            25: 'Database-driven web application',
            42: 'Object-oriented C# console application',
            45: 'ASP.NET Core web application',
            57: 'Data structure implementation library',
            60: 'Algorithm visualization tool'
        };

        if (specificProjects[dayNum]) return specificProjects[dayNum];

        const phaseProjects = {
            1: `Frontend component for Day ${dayNum}`,
            2: `Backend service for Day ${dayNum}`,
            3: `Enterprise application module for Day ${dayNum}`,
            4: `Algorithm implementation for Day ${dayNum}`
        };

        return phaseProjects[phase.phase] || `Day ${dayNum} practice project`;
    }

    setupEventListeners() {
        // Modal event listeners
        this.setupModalEventListeners();
        
        // Other event listeners
        const startJourneyBtn = document.querySelector('.start-journey-btn');
        if (startJourneyBtn) {
            startJourneyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.scrollToPhases();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            const modal = document.getElementById('dayModal');
            if (modal && !modal.classList.contains('hidden')) {
                switch(e.key) {
                    case 'Escape':
                        this.closeModal();
                        break;
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.navigateDay(-1);
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.navigateDay(1);
                        break;
                }
            }
        });
    }

    setupModalEventListeners() {
        const modal = document.getElementById('dayModal');
        const modalBackdrop = document.getElementById('modalBackdrop');
        const modalClose = document.getElementById('modalClose');
        const markCompleteBtn = document.getElementById('markAsCompleteBtn');
        const prevDayBtn = document.getElementById('prevDayBtn');
        const nextDayBtn = document.getElementById('nextDayBtn');

        // Remove existing listeners and add new ones
        if (modalBackdrop) {
            modalBackdrop.removeEventListener('click', this.closeModal);
            modalBackdrop.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal();
            });
        }

        if (modalClose) {
            modalClose.removeEventListener('click', this.closeModal);
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal();
            });
        }

        if (markCompleteBtn) {
            markCompleteBtn.removeEventListener('click', this.toggleDayCompletion);
            markCompleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleDayCompletion();
            });
        }

        if (prevDayBtn) {
            prevDayBtn.removeEventListener('click', () => this.navigateDay(-1));
            prevDayBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateDay(-1);
            });
        }

        if (nextDayBtn) {
            nextDayBtn.removeEventListener('click', () => this.navigateDay(1));
            nextDayBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateDay(1);
            });
        }
    }

    renderPhases() {
        const phasesGrid = document.getElementById('phasesGrid');
        if (!phasesGrid || !this.curriculum) return;

        phasesGrid.innerHTML = '';
        
        this.curriculum.phases.forEach((phase, index) => {
            const phaseCard = document.createElement('div');
            phaseCard.className = 'phase-card';
            phaseCard.style.setProperty('--phase-color', phase.color);
            phaseCard.style.animationDelay = `${index * 0.2}s`;
            
            const completedInPhase = this.getCompletedDaysInPhase(phase.phase);
            const totalInPhase = this.getTotalDaysInPhase(phase.phase);
            const progressPercentage = totalInPhase > 0 ? (completedInPhase / totalInPhase) * 100 : 0;

            phaseCard.innerHTML = `
                <div class="phase-header">
                    <div class="phase-number">${phase.phase}</div>
                    <div>
                        <h3 class="phase-title">${phase.title}</h3>
                        <div class="phase-duration">${phase.duration} • ${phase.weeks}</div>
                    </div>
                </div>
                <p class="phase-description">${phase.description}</p>
                <div class="phase-technologies">
                    ${phase.technologies.map(tech => 
                        `<span class="tech-tag">${tech}</span>`
                    ).join('')}
                </div>
                <div class="phase-progress">
                    <div class="phase-progress-bar" style="width: ${progressPercentage}%; background: ${phase.color};"></div>
                </div>
            `;

            phaseCard.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPhaseDetails(phase);
            });
            phasesGrid.appendChild(phaseCard);
        });
    }

    renderTimeline() {
        const timelineTrack = document.getElementById('timelineTrack');
        if (!timelineTrack) return;

        timelineTrack.innerHTML = '';

        for (let day = 1; day <= 70; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'timeline-day';
            dayElement.textContent = day;
            dayElement.setAttribute('data-day', day);

            // Add classes based on status
            if (this.completedDays.has(day)) {
                dayElement.classList.add('completed');
            }
            if (day === this.currentDay) {
                dayElement.classList.add('current');
            }
            if ([20, 40, 55, 70].includes(day)) {
                dayElement.classList.add('milestone');
            }

            // Add click event listener
            dayElement.addEventListener('click', (e) => {
                e.preventDefault();
                console.log(`Clicked day ${day}`); // Debug log
                this.openDayModal(day);
            });
            
            timelineTrack.appendChild(dayElement);
        }

        // Make timeline scrollable
        this.setupTimelineNavigation();
    }

    setupTimelineNavigation() {
        const timelineScroll = document.getElementById('timelineScroll');
        if (!timelineScroll) return;

        // Add scroll buttons
        const timelineContainer = timelineScroll.parentElement;
        if (!timelineContainer.querySelector('.timeline-nav-left')) {
            const leftBtn = document.createElement('button');
            leftBtn.className = 'timeline-nav-left btn btn--outline';
            leftBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            leftBtn.addEventListener('click', () => {
                timelineScroll.scrollBy({ left: -200, behavior: 'smooth' });
            });

            const rightBtn = document.createElement('button');
            rightBtn.className = 'timeline-nav-right btn btn--outline';
            rightBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            rightBtn.addEventListener('click', () => {
                timelineScroll.scrollBy({ left: 200, behavior: 'smooth' });
            });

            timelineContainer.style.position = 'relative';
            leftBtn.style.position = 'absolute';
            leftBtn.style.left = '0';
            leftBtn.style.top = '50%';
            leftBtn.style.transform = 'translateY(-50%)';
            leftBtn.style.zIndex = '10';

            rightBtn.style.position = 'absolute';
            rightBtn.style.right = '0';
            rightBtn.style.top = '50%';
            rightBtn.style.transform = 'translateY(-50%)';
            rightBtn.style.zIndex = '10';

            timelineContainer.appendChild(leftBtn);
            timelineContainer.appendChild(rightBtn);
        }
    }

    renderTechnologyStack() {
        const techGrid = document.getElementById('techGrid');
        if (!techGrid || !this.curriculum) return;

        const allTechnologies = [
            { 
                name: 'HTML5', 
                icon: 'fab fa-html5', 
                description: 'HyperText Markup Language - the standard markup language for creating web pages. Learn semantic HTML, forms, accessibility, and modern HTML5 features.',
                phase: 'Frontend Foundation (Days 1-5)'
            },
            { 
                name: 'CSS3', 
                icon: 'fab fa-css3-alt', 
                description: 'Cascading Style Sheets - used for styling and layout of web pages. Master flexbox, grid, animations, and responsive design.',
                phase: 'Frontend Foundation (Days 3-8)'
            },
            { 
                name: 'JavaScript', 
                icon: 'fab fa-js-square', 
                description: 'Programming language for web interactivity. Learn ES6+, DOM manipulation, async programming, and modern JavaScript features.',
                phase: 'Frontend Foundation (Days 4-15)'
            },
            { 
                name: 'React', 
                icon: 'fab fa-react', 
                description: 'JavaScript library for building user interfaces. Master components, hooks, state management, and modern React patterns.',
                phase: 'Frontend Foundation (Days 15-20)'
            },
            { 
                name: 'Node.js', 
                icon: 'fab fa-node-js', 
                description: 'JavaScript runtime for server-side development. Learn server creation, file systems, NPM, and backend JavaScript.',
                phase: 'Backend Development (Days 21-25)'
            },
            { 
                name: 'SQL', 
                icon: 'fas fa-database', 
                description: 'Structured Query Language for database management. Master queries, joins, transactions, and database design.',
                phase: 'Backend Development (Days 25-35)'
            },
            { 
                name: 'C#', 
                icon: 'fas fa-code', 
                description: 'Object-oriented programming language for enterprise applications. Learn syntax, OOP principles, and .NET development.',
                phase: 'Enterprise Technologies (Days 41-50)'
            },
            { 
                name: 'Spring Boot', 
                icon: 'fas fa-leaf', 
                description: 'Java framework for building enterprise web applications. Master dependency injection, REST APIs, and microservices.',
                phase: 'Enterprise Technologies (Days 50-55)'
            },
            { 
                name: 'DSA', 
                icon: 'fas fa-project-diagram', 
                description: 'Data Structures and Algorithms - fundamental computer science concepts for problem solving and technical interviews.',
                phase: 'DSA & Problem Solving (Days 56-70)'
            },
            { 
                name: 'Git', 
                icon: 'fab fa-git-alt', 
                description: 'Version control system for tracking code changes. Essential tool used throughout all phases of development.',
                phase: 'Used throughout all phases'
            }
        ];

        techGrid.innerHTML = '';
        
        allTechnologies.forEach((tech, index) => {
            const techItem = document.createElement('div');
            techItem.className = 'tech-item';
            techItem.style.animationDelay = `${index * 0.1}s`;
            
            techItem.innerHTML = `
                <div class="tech-icon">
                    <i class="${tech.icon}"></i>
                </div>
                <div class="tech-name">${tech.name}</div>
            `;

            // Add click event listener
            techItem.addEventListener('click', (e) => {
                e.preventDefault();
                this.showTechInfo(tech);
            });
            
            techGrid.appendChild(techItem);
        });
    }

    openDayModal(dayNumber) {
        console.log(`Opening modal for day ${dayNumber}`); // Debug log
        const dayData = this.allDaysData.get(dayNumber);
        const modal = document.getElementById('dayModal');
        
        if (!dayData) {
            console.error(`No data found for day ${dayNumber}`);
            return;
        }
        
        if (!modal) {
            console.error('Modal element not found');
            return;
        }

        this.currentDay = dayNumber;
        this.populateModal(dayData, dayNumber);
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Re-setup modal event listeners to ensure they work
        this.setupModalEventListeners();
    }

    getPhaseForDay(dayNumber) {
        if (dayNumber <= 20) return this.curriculum.phases[0];
        if (dayNumber <= 40) return this.curriculum.phases[1];
        if (dayNumber <= 55) return this.curriculum.phases[2];
        return this.curriculum.phases[3];
    }

    populateModal(dayData, dayNumber) {
        const elements = {
            title: document.getElementById('modalTitle'),
            dayNumber: document.getElementById('modalDayNumber'),
            phase: document.getElementById('modalPhase'),
            topics: document.getElementById('modalTopics'),
            project: document.getElementById('modalProject'),
            technologies: document.getElementById('modalTechnologies'),
            practice: document.getElementById('modalPractice'),
            markCompleteBtn: document.getElementById('markAsCompleteBtn')
        };

        if (elements.title) elements.title.textContent = dayData.title;
        if (elements.dayNumber) elements.dayNumber.textContent = `Day ${dayNumber}`;
        if (elements.phase && dayData.phase) {
            elements.phase.textContent = `Phase ${dayData.phase.phase}: ${dayData.phase.title}`;
        }

        if (elements.topics) {
            elements.topics.innerHTML = dayData.topics.map(topic => 
                `<li>${topic}</li>`
            ).join('');
        }

        if (elements.project) elements.project.textContent = dayData.project;
        if (elements.practice) elements.practice.textContent = dayData.practice;

        if (elements.technologies) {
            elements.technologies.innerHTML = dayData.technologies.map(tech => 
                `<span class="tech-tag">${tech}</span>`
            ).join('');
        }

        if (elements.markCompleteBtn) {
            const isCompleted = this.completedDays.has(dayNumber);
            elements.markCompleteBtn.innerHTML = isCompleted 
                ? '<i class="fas fa-check"></i> Completed'
                : '<i class="fas fa-check"></i> Mark as Complete';
            elements.markCompleteBtn.className = isCompleted 
                ? 'btn btn--success' 
                : 'btn btn--secondary';
        }

        // Update navigation buttons
        const prevBtn = document.getElementById('prevDayBtn');
        const nextBtn = document.getElementById('nextDayBtn');
        
        if (prevBtn) {
            prevBtn.disabled = dayNumber <= 1;
            prevBtn.style.opacity = dayNumber <= 1 ? '0.5' : '1';
        }
        if (nextBtn) {
            nextBtn.disabled = dayNumber >= 70;
            nextBtn.style.opacity = dayNumber >= 70 ? '0.5' : '1';
        }
    }

    closeModal() {
        const modal = document.getElementById('dayModal');
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }

    toggleDayCompletion() {
        if (this.completedDays.has(this.currentDay)) {
            this.completedDays.delete(this.currentDay);
        } else {
            this.completedDays.add(this.currentDay);
        }
        
        this.updateProgress();
        this.updateStats();
        this.renderTimeline();
        this.renderPhases();
        
        // Update modal button
        const dayData = this.allDaysData.get(this.currentDay);
        if (dayData) {
            this.populateModal(dayData, this.currentDay);
        }
    }

    navigateDay(direction) {
        const newDay = this.currentDay + direction;
        console.log(`Navigating from day ${this.currentDay} to day ${newDay}`); // Debug log
        
        if (newDay >= 1 && newDay <= 70) {
            this.openDayModal(newDay);
        }
    }

    updateProgress() {
        const completedCount = this.completedDays.size;
        const progressPercentage = (completedCount / 70) * 100;
        
        // Update progress ring
        const progressCircle = document.getElementById('progressCircle');
        if (progressCircle) {
            const circumference = 2 * Math.PI * 85;
            const offset = circumference - (progressPercentage / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
        }

        // Update text elements
        this.setElementText('progressPercentage', Math.round(progressPercentage));
        this.setElementText('completedDays', completedCount);
        this.setElementText('overallProgress', Math.round(progressPercentage));
        this.setElementText('currentDay', this.getCurrentDisplayDay());
    }

    getCurrentDisplayDay() {
        // Return the next incomplete day or current day
        for (let day = 1; day <= 70; day++) {
            if (!this.completedDays.has(day)) {
                return day;
            }
        }
        return 70; // All days completed
    }

    updateStats() {
        const completedCount = this.completedDays.size;
        const hoursStudied = completedCount * 7;
        const skillsLearned = Math.floor(completedCount / 5);
        const projectsBuilt = Math.floor(completedCount / 10);

        this.setElementText('statsCompletedDays', completedCount);
        this.setElementText('statsHoursStudied', hoursStudied);
        this.setElementText('statsSkillsLearned', skillsLearned);
        this.setElementText('statsProjectsBuilt', projectsBuilt);
    }

    setElementText(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    getCompletedDaysInPhase(phaseNumber) {
        let startDay, endDay;
        
        switch(phaseNumber) {
            case 1: startDay = 1; endDay = 20; break;
            case 2: startDay = 21; endDay = 40; break;
            case 3: startDay = 41; endDay = 55; break;
            case 4: startDay = 56; endDay = 70; break;
            default: return 0;
        }
        
        let completed = 0;
        for (let day = startDay; day <= endDay; day++) {
            if (this.completedDays.has(day)) completed++;
        }
        return completed;
    }

    getTotalDaysInPhase(phaseNumber) {
        switch(phaseNumber) {
            case 1: return 20;
            case 2: return 20;
            case 3: return 15;
            case 4: return 15;
            default: return 0;
        }
    }

    showPhaseDetails(phase) {
        const startDay = this.getPhaseStartDay(phase.phase);
        this.openDayModal(startDay);
    }

    getPhaseStartDay(phaseNumber) {
        switch(phaseNumber) {
            case 1: return 1;
            case 2: return 21;
            case 3: return 41;
            case 4: return 56;
            default: return 1;
        }
    }

    showTechInfo(tech) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content" style="max-width: 500px;">
                <div class="modal-header">
                    <h3 class="modal-title">${tech.name}</h3>
                    <button class="modal-close tech-modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="tech-info-content">
                        <div class="tech-info-icon" style="text-align: center; margin-bottom: 16px;">
                            <i class="${tech.icon}" style="font-size: 48px; color: var(--color-primary);"></i>
                        </div>
                        <p><strong>Description:</strong></p>
                        <p>${tech.description}</p>
                        <p><strong>Learning Phase:</strong></p>
                        <p>${tech.phase}</p>
                        <div style="margin-top: 24px;">
                            <button class="btn btn--primary tech-modal-close">
                                Got it!
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Add event listeners for closing
        const closeButtons = modal.querySelectorAll('.tech-modal-close');
        const backdrop = modal.querySelector('.modal-backdrop');

        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = 'auto';
        };

        closeButtons.forEach(btn => {
            btn.addEventListener('click', closeModal);
        });

        backdrop.addEventListener('click', closeModal);

        // Close with Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    scrollToPhases() {
        const phasesSection = document.querySelector('.phases-section');
        if (phasesSection) {
            phasesSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    startAnimations() {
        setTimeout(() => {
            this.updateProgress();
        }, 1000);

        this.setupScrollAnimations();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = '0s';
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.phase-card, .tech-item, .stat-card').forEach(el => {
            observer.observe(el);
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.studyPlanApp = new StudyPlanApp();
    
    // Add demo completed days
    setTimeout(() => {
        if (window.studyPlanApp) {
            window.studyPlanApp.completedDays.add(1);
            window.studyPlanApp.completedDays.add(2);
            window.studyPlanApp.completedDays.add(3);
            
            window.studyPlanApp.updateProgress();
            window.studyPlanApp.updateStats();
            window.studyPlanApp.renderTimeline();
            window.studyPlanApp.renderPhases();
        }
    }, 2000);
});