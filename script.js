document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const infoForm = document.getElementById('infoForm');
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    // Part 2 & 3 are now inside dashboardPage -> #app
    const part2 = document.getElementById('part2');
    const part3 = document.getElementById('part3');
    
    const questionsContainer = document.getElementById('questionsContainer');
    const submitExamBtn = document.getElementById('submitExam');
    const resultInfo = document.getElementById('resultInfo');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const interpretationDisplay = document.getElementById('interpretationDisplay');
    const restartBtn = document.getElementById('restartBtn');
    
    // User Info Display Elements
    const sidebarUserName = document.getElementById('sidebarUserName');
    const navbarUserName = document.getElementById('navbarUserName');

    // State
    let userInfo = {};
    let timerInterval;
    const EXAM_DURATION = 30 * 60; // 30 minutes in seconds


    // Sidebar Toggle Logic
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const sidebar = document.getElementById('sidebar');

    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Exam Questions (TLE Residential Carpentry)
    const questions = [
        {
            id: 1,
            text: "What does OHS stand for?",
            options: ["Occupational Health and Safety", "Operational Health and Safety", "Occupational Health System", "Organizational Health Standard"],
            answer: 0
        },
        {
            id: 2,
            text: "What does PPE stand for?",
            options: ["Proper Protective Elements", "Professional Protective Equipment", "Personal Protection Equipment", "Personal Protective Equipment"],
            answer: 3
        },
        {
            id: 3,
            text: "Boring tools are used to:",
            options: ["Drive fasteners", "Cut metal", "Create holes", "Measure materials"],
            answer: 2
        },
        {
            id: 4,
            text: "Marking tools are used to:",
            options: ["Drill holes", "Mark measurements", "Drive nails", "Cut materials"],
            answer: 1
        },
        {
            id: 5,
            text: "Why is OHS important in carpentry?",
            options: ["To increase noise", "For decoration", "To prevent accidents and injuries", "To make work faster"],
            answer: 2
        },
        {
            id: 6,
            text: "Cutting tools should always be:",
            options: ["Misused", "Dull", "Unchecked", "Sharp and maintained"],
            answer: 3
        },
        {
            id: 7,
            text: "Which PPE protects the eyes?",
            options: ["Safety goggles", "Dust mask", "Safety helmet", "Ear protection"],
            answer: 0
        },
        {
            id: 8,
            text: "The main purpose of OHS is to:",
            options: ["Improve product quality only", "Reduce expenses", "Ensure safety, health, and welfare of workers", "Increase work speed"],
            answer: 2
        },
        {
            id: 9,
            text: "Which is an example of a driving tool?",
            options: ["Grinder", "Hammer", "Square", "Handsaw"],
            answer: 1
        },
        {
            id: 10,
            text: "Proper lifting techniques help to:",
            options: ["Lift faster", "Avoid teamwork", "Look professional", "Prevent injuries"],
            answer: 3
        },
        {
            id: 11,
            text: "Which PPE prevents inhalation of sawdust?",
            options: ["Gloves", "Dust mask/respirator", "Goggles", "Ear protection"],
            answer: 1
        },
        {
            id: 12,
            text: "Which of the following is a power tool?",
            options: ["Hammer", "Square", "Chisel", "Drill"],
            answer: 3
        },
        {
            id: 13,
            text: "What is the correct ladder safety practice?",
            options: ["Standing on the top rung", "Using a damaged ladder", "Maintaining three points of contact", "Placing it on an unstable surface"],
            answer: 2
        },
        {
            id: 14,
            text: "Which PPE reduces noise from power tools?",
            options: ["Ear protection", "High-visibility vest", "Dust mask", "Goggles"],
            answer: 0
        },
        {
            id: 15,
            text: "Which hand tool is used to check right angles?",
            options: ["Handsaw", "Grinder", "Steel rule", "Square"],
            answer: 3
        },
        {
            id: 16,
            text: "Which tool is used to shape or carve wood?",
            options: ["Drill", "Chisel", "Tape rule", "Grinder"],
            answer: 1
        },
        {
            id: 17,
            text: "Good housekeeping in the workplace means:",
            options: ["Having a clean work area", "Leaving tools on the floor", "Ignoring waste", "Blocking walkways"],
            answer: 0
        },
        {
            id: 18,
            text: "What tool is used to tighten or loosen screws?",
            options: ["Tape rule", "Handsaw", "Chisel", "Screwdriver"],
            answer: 3
        },
        {
            id: 19,
            text: "Which is NOT a key OHS principle in carpentry?",
            options: ["Workplace cleanliness", "Hazard identification", "Tool misuse", "Emergency preparedness"],
            answer: 2
        },
        {
            id: 20,
            text: "Why is it important to inspect tools before use?",
            options: ["To make them shiny", "To avoid accidents", "To replace tools", "To slow down work"],
            answer: 1
        },
        {
            id: 21,
            text: "Which tool is used to measure length accurately?",
            options: ["Tape rule", "Screwdriver", "Chisel", "Hammer"],
            answer: 0
        },
        {
            id: 22,
            text: "A Lap Wood Joint is typically used when:",
            options: ["You need the strongest possible joint", "You are using screws only", "You are connecting plywood", "The pieces have the same thickness"],
            answer: 3
        },
        {
            id: 23,
            text: "What hand tool is mainly used for cutting wood?",
            options: ["Hammer", "Handsaw", "Screwdriver", "Chisel"],
            answer: 1
        },
        {
            id: 24,
            text: "Which footwear protects feet from heavy objects?",
            options: ["Sandals", "Sneakers", "Steel-toed boots", "Rubber shoes"],
            answer: 2
        },
        {
            id: 25,
            text: "Why is the Butt Joint considered 'fairly weak'?",
            options: ["It removes too much wood", "It typically only uses glue to hold pieces together", "It creates a step in the wood", "It uses screws that split the wood"],
            answer: 1
        },
        {
            id: 26,
            text: "What should be checked on power tools before use?",
            options: ["Brand name", "Handle length", "Color", "Electrical cords"],
            answer: 3
        },
        {
            id: 27,
            text: "Why should you keep electrical tools away from water?",
            options: ["To reduce noise", "To prevent electric shock", "To improve cleanliness", "To ensure longer lifespan"],
            answer: 1
        },
        {
            id: 28,
            text: "The Bridle Joint is most similar to which other joint?",
            options: ["Mortise and Tenon", "Butt Joint", "Lap Joint", "Tongue and Groove"],
            answer: 0
        },
        {
            id: 29,
            text: "Which PPE protects the head from falling objects?",
            options: ["Hard hat", "Boots", "Gloves", "Goggles"],
            answer: 0
        },
        {
            id: 30,
            text: "Exposure to paints and solvents is considered a:",
            options: ["Physical hazard", "Ergonomic hazard", "Environmental hazard", "Chemical hazard"],
            answer: 3
        },
        {
            id: 31,
            text: "What portable power tool is used for straight cutting?",
            options: ["Grinder", "Drill", "Circular saw", "Screwdriver"],
            answer: 2
        },
        {
            id: 32,
            text: "What is a primary disadvantage of making wood joints?",
            options: ["They do not resist forces well", "They are weak", "They are time-consuming to create", "They are not decorative"],
            answer: 2
        },
        {
            id: 33,
            text: "How does a Finger Joint differ from a Dovetail Joint?",
            options: ["It is much harder to make", "The pins are straight instead of angled", "It is stronger than a Dovetail", "It uses biscuits"],
            answer: 1
        },
        {
            id: 34,
            text: "Cuts from sharp tools are considered what type of hazard?",
            options: ["Physical hazards", "Ergonomic hazards", "Environmental hazards", "Chemical hazards"],
            answer: 0
        },
        {
            id: 35,
            text: "Repetitive motions and awkward postures are considered:",
            options: ["Physical hazards", "Ergonomic hazards", "Chemical hazards", "Environmental hazards"],
            answer: 1
        },
        {
            id: 36,
            text: "What is the defining characteristic of a Dado joint?",
            options: ["It connects end grain to long grain with glue only", "It uses diagonal cuts", "It requires a pilot hole", "It uses a square-grooved slot on one board"],
            answer: 3
        },
        {
            id: 37,
            text: "The Dado joint is commonly used for connecting which material?",
            options: ["Metal sheets", "Glass", "Plastic", "Plywood"],
            answer: 3
        },
        {
            id: 38,
            text: "Which of the following is listed as an advantage of wood joints?",
            options: ["They are quick to assemble", "They are decorative", "They are easy to make without skills", "They require no special tools"],
            answer: 1
        },
        {
            id: 39,
            text: "What are the two interlocking parts of a Dovetail Joint called?",
            options: ["Mortise and Tenon", "Pins and Tails", "Steps and Shoulders", "Slots and Grooves"],
            answer: 1
        },
        {
            id: 40,
            text: "A Rabbet Joint is created by cutting the end of a piece of wood to form a:",
            options: ["Curve", "Point", "Slope", "Step"],
            answer: 3
        },
        {
            id: 41,
            text: "Which of the following is considered one of the most simple wood joints?",
            options: ["Mortise and Tenon", "Dovetail Joint", "Butt Joint", "Bridle Joint"],
            answer: 2
        },
        {
            id: 42,
            text: "A Butt Joint joins the ______ of one piece to the long grain of another.",
            options: ["Face grain", "End grain", "Side grain", "Bark"],
            answer: 1
        },
        {
            id: 43,
            text: "Which joint uses a 'biscuit' made of compressed wood to connect pieces?",
            options: ["Biscuit Joint", "Rabbet Joint", "Finger Joint", "Dado Joint"],
            answer: 0
        },
        {
            id: 44,
            text: "Which of the following is NOT a type of Lap Joint mentioned in standard carpentry?",
            options: ["Cross Lap", "Spiral Lap", "Mitred Half Lap", "Half Lap"],
            answer: 1
        },
        {
            id: 45,
            text: "The Mortise and Tenon joint connects two pieces of wood at what angle?",
            options: ["45 degrees", "90 degrees", "180 degrees", "360 degrees"],
            answer: 1
        },
        {
            id: 46,
            text: "Which of the following is used to smooth the surface of wood?",
            options: ["Plane", "Hammer", "Chisel", "Screwdriver"],
            answer: 0
        },
        {
            id: 47,
            text: "What type of cut is made across the grain of the wood?",
            options: ["Rip cut", "Crosscut", "Miter cut", "Bevel cut"],
            answer: 1
        },
        {
            id: 48,
            text: "Which tool is used to sink the head of a nail below the wood surface?",
            options: ["Screwdriver", "Nail Set", "Pliers", "Wrench"],
            answer: 1
        },
        {
            id: 49,
            text: "A Miter Joint is formed by cutting two pieces at what angle?",
            options: ["30 degrees", "45 degrees", "60 degrees", "90 degrees"],
            answer: 1
        },
        {
            id: 50,
            text: "What is the primary use of a C-Clamp?",
            options: ["Cutting wood", "Measuring angles", "Holding pieces together", "Drilling holes"],
            answer: 2
        }
    ];

    // Functions
    // Shuffle Array Function
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Timer Function
    function startTimer(duration, display) {
        let timer = duration, minutes, seconds;
        
        // Clear any existing timer to avoid overlaps
        if (timerInterval) clearInterval(timerInterval);
        
        timerInterval = setInterval(function () {
            minutes = parseInt(timer / 60, 10);
            seconds = parseInt(timer % 60, 10);

            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            display.textContent = minutes + ":" + seconds;
            display.innerHTML = `<i class="fas fa-clock"></i> ${minutes}:${seconds}`;

            if (--timer < 0) {
                clearInterval(timerInterval);
                alert("Time is up! Submitting your exam now.");
                submitExam();
            }
        }, 1000);
    }

    function startExam(e) {
        e.preventDefault();
        
        // Capture User Info
        userInfo = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            grade: document.getElementById('grade').value,
            section: document.getElementById('section').value
        };

        if (userInfo.firstName && userInfo.lastName && userInfo.grade && userInfo.section) {
            // Update UI with User Name
            const fullName = `${userInfo.firstName} ${userInfo.lastName}`;
            if(sidebarUserName) sidebarUserName.textContent = fullName;
            if(navbarUserName) navbarUserName.textContent = userInfo.firstName;

            // Transition: Login -> Dashboard
            loginPage.classList.add('hidden');
            dashboardPage.classList.remove('hidden');
            
            // Ensure Exam part is active and Result is hidden
            part2.classList.remove('hidden');
            part2.classList.add('active');
            part3.classList.add('hidden');
            part3.classList.remove('active');
            
            // Jumble Questions on Start
            shuffleArray(questions);
            renderQuestions();
            
            // Start Timer
            const timerDisplay = document.getElementById('timerDisplay');
            startTimer(EXAM_DURATION, timerDisplay);
        } else {
            alert('Please fill in all fields.');
        }
    }

    function renderQuestions() {
        questionsContainer.innerHTML = '';
        questions.forEach((q, index) => {
            const questionEl = document.createElement('div');
            questionEl.classList.add('question-item');
            
            const questionText = document.createElement('div');
            questionText.classList.add('question-text');
            questionText.textContent = `${index + 1}. ${q.text}`;
            questionEl.appendChild(questionText);

            const optionsDiv = document.createElement('div');
            optionsDiv.classList.add('options');

            q.options.forEach((opt, optIndex) => {
                const label = document.createElement('label');
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `question${index}`;
                radio.value = optIndex;
                
                label.appendChild(radio);
                label.appendChild(document.createTextNode(opt));
                optionsDiv.appendChild(label);
            });

            questionEl.appendChild(optionsDiv);
            questionsContainer.appendChild(questionEl);
        });
    }

    function submitExam() {
        let score = 0;
        let answeredAll = true;

        questions.forEach((q, index) => {
            const selected = document.querySelector(`input[name="question${index}"]:checked`);
            if (selected) {
                if (parseInt(selected.value) === q.answer) {
                    score++;
                }
            } else {
                answeredAll = false;
            }
        });

        if (!answeredAll) {
            const confirmSubmit = confirm("You haven't answered all questions. Do you want to submit anyway?");
            if (!confirmSubmit) return;
        }

        showResults(score);
    }

    function showResults(score) {
        // Stop the timer
        if (timerInterval) clearInterval(timerInterval);

        // Switch to Part 3 (Result) within Dashboard
        part2.classList.remove('active');
        part2.classList.add('hidden');
        part3.classList.remove('hidden');
        part3.classList.add('active');

        const percentage = (score / questions.length) * 100;
        let interpretation = "";

        if (percentage >= 90) {
            interpretation = "Excellent! You have a great understanding.";
        } else if (percentage >= 75) {
            interpretation = "Very Good! Keep up the good work.";
        } else if (percentage >= 50) {
            interpretation = "Good! You passed, but there is room for improvement.";
        } else {
            interpretation = "Needs Improvement. Please study the materials again.";
        }

        resultInfo.innerHTML = `
            <p><strong>Name:</strong> ${userInfo.firstName} ${userInfo.lastName}</p>
            <p><strong>Grade & Section:</strong> ${userInfo.grade} - ${userInfo.section}</p>
        `;

        scoreDisplay.textContent = `Score: ${score} / ${questions.length} (${percentage.toFixed(0)}%)`;
        interpretationDisplay.textContent = interpretation;
    }

    function restartExam() {
        // Reset form
        infoForm.reset();
        
        // Transition: Dashboard -> Login
        dashboardPage.classList.add('hidden');
        loginPage.classList.remove('hidden');
        
        // Reset parts state
        part3.classList.remove('active');
        part3.classList.add('hidden');
        
        userInfo = {};
    }

    // Event Listeners
    infoForm.addEventListener('submit', startExam);
    submitExamBtn.addEventListener('click', submitExam);
    restartBtn.addEventListener('click', restartExam);
});
