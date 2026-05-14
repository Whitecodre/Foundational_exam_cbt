// ──────────────── Questions ────────────────
const questions = [
  {
    id: 1,
    type: "multiple",
    text: "What is the primary purpose of the foundational training program?",
    options: [
      "To entertain members",
      "To equip members for service in the church",
      "To recruit new members",
      "To raise funds for the church"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 2,
    type: "multiple",
    text: "Which of the following is NOT a department in the church?",
    options: ["Power & Sound", "Choir", "Decoration", "Evangelism & Missions"],
    answer: 3,
    points: 1
  },
  {
    id: 3,
    type: "multiple",
    text: "What does the Bible say about serving in the house of God?",
    options: [
      "Only pastors should serve",
      "Serve with joy and gladness",
      "Service is optional",
      "Only the Levites can serve"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 4,
    type: "multiple",
    text: "What is the role of the Media department during services?",
    options: [
      "To sing songs",
      "To manage sound, projection, and live stream",
      "To arrange chairs",
      "To welcome visitors"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 5,
    type: "multiple",
    text: "Which scripture emphasizes the importance of order in worship?",
    options: [
      "John 3:16",
      "1 Corinthians 14:40",
      "Genesis 1:1",
      "Psalm 23:1"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 6,
    type: "multiple",
    text: "What is the primary role of the Choir department?",
    options: [
      "To manage finances",
      "To lead the congregation in worship through music",
      "To clean the church",
      "To handle security"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 7,
    type: "multiple",
    text: "Which department is responsible for the visual appeal of the church?",
    options: ["Power & Sound", "Choir", "Decoration", "Media"],
    answer: 2,
    points: 1
  },
  {
    id: 8,
    type: "multiple",
    text: "What should be the attitude of a believer when serving?",
    options: [
      "Pride and arrogance",
      "Humility and dedication",
      "Reluctance",
      "Competition with others"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 9,
    type: "multiple",
    text: "Which of the following best describes the term 'Ushering'?",
    options: [
      "Preaching the sermon",
      "Welcoming and directing congregants",
      "Playing musical instruments",
      "Managing social media"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 10,
    type: "multiple",
    text: "What is the significance of the Power & Sound department?",
    options: [
      "It is not important",
      "It ensures clear audio and stable power supply during services",
      "It only handles lighting",
      "It manages the church website"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 11,
    type: "multiple",
    text: "Which book of the Bible describes the gifts of the Spirit?",
    options: ["Genesis", "1 Corinthians 12", "Revelation", "Proverbs"],
    answer: 1,
    points: 1
  },
  {
    id: 12,
    type: "multiple",
    text: "What is the golden rule of teamwork in ministry?",
    options: [
      "Work alone",
      "Collaborate and support one another",
      "Compete with team members",
      "Ignore others' contributions"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 13,
    type: "multiple",
    text: "What is the primary source of guidance for all church activities?",
    options: [
      "Church constitution",
      "The Bible (Word of God)",
      "Personal opinions",
      "Cultural traditions"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 14,
    type: "multiple",
    text: "Which department is responsible for capturing and sharing service highlights?",
    options: ["Choir", "Ushering", "Media", "Decoration"],
    answer: 2,
    points: 1
  },
  {
    id: 15,
    type: "multiple",
    text: "What does the Bible say about giving?",
    options: [
      "Give grudgingly",
      "God loves a cheerful giver",
      "Only the rich should give",
      "Giving is not necessary"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 16,
    type: "multiple",
    text: "What is the role of the Prayer department?",
    options: [
      "To handle finances",
      "To intercede for the church and members",
      "To arrange chairs",
      "To play instruments"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 17,
    type: "multiple",
    text: "Which character in the Bible is known for his excellent spirit in service?",
    options: ["David", "Daniel", "Moses", "Abraham"],
    answer: 1,
    points: 1
  },
  {
    id: 18,
    type: "multiple",
    text: "What is the importance of punctuality in church service?",
    options: [
      "It does not matter",
      "It shows respect for God and the congregation",
      "It is only for leaders",
      "It is optional"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 19,
    type: "multiple",
    text: "Which of these is a fruit of the Spirit mentioned in Galatians 5?",
    options: ["Pride", "Love", "Envy", "Greed"],
    answer: 1,
    points: 1
  },
  {
    id: 20,
    type: "multiple",
    text: "What should a member do before joining a department?",
    options: [
      "Just show up",
      "Pray and seek guidance, then undergo training",
      "Pay money",
      "Wait to be forced"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 21,
    type: "multiple",
    text: "What is the primary focus of the Children's department?",
    options: [
      "To keep children busy",
      "To nurture children in the faith",
      "To entertain adults",
      "To sell snacks"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 22,
    type: "multiple",
    text: "Which Bible verse encourages believers not to neglect meeting together?",
    options: [
      "Hebrews 10:25",
      "Matthew 6:33",
      "Psalm 1:1",
      "Proverbs 3:5"
    ],
    answer: 0,
    points: 1
  },
  {
    id: 23,
    type: "multiple",
    text: "What is the role of the Follow-up department?",
    options: [
      "To ignore new members",
      "To nurture and integrate new converts into the church",
      "To handle sound equipment",
      "To lead worship"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 24,
    type: "multiple",
    text: "What does the Bible say about excellence in service?",
    options: [
      "Excellence is not required",
      "Whatever your hand finds to do, do it with all your might",
      "Only leaders need to be excellent",
      "Excellence is for the world only"
    ],
    answer: 1,
    points: 1
  },
  {
    id: 25,
    type: "multiple",
    text: "What is the ultimate goal of the foundational training program?",
    options: [
      "To pass time",
      "To raise spiritually mature and effective kingdom servants",
      "To entertain the pastor",
      "To compete with other churches"
    ],
    answer: 1,
    points: 1
  }
];

// ──────────────── State ────────────────
const TOTAL_TIME_SECONDS = 30 * 60; // 30 minutes
let timeRemaining = TOTAL_TIME_SECONDS;
let currentIndex = 0;
let answers = new Array(questions.length).fill(null);
let flagged = new Array(questions.length).fill(false);
let timerInterval = null;
let examSubmitted = false;

// ──────────────── DOM Refs ────────────────
const timerMinutesEl = document.getElementById('timerMinutes');
const timerSecondsEl = document.getElementById('timerSeconds');
const timerDisplay = document.getElementById('timerDisplay');
const questionGrid = document.getElementById('questionGrid');
const mobileQuestionGrid = document.getElementById('mobileQuestionGrid');
const currentQEl = document.getElementById('currentQ');
const totalQEl = document.getElementById('totalQ');
const progressBar = document.getElementById('progressBar');
const progressPercent = document.getElementById('progressPercent');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionTypeBadge = document.getElementById('questionTypeBadge');
const questionPoints = document.getElementById('questionPoints');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const flagBtn = document.getElementById('flagBtn');
const flagIcon = document.getElementById('flagIcon');
const flagLabel = document.getElementById('flagLabel');
const answeredCount = document.getElementById('answeredCount');
const flaggedCount = document.getElementById('flaggedCount');
const remainingCount = document.getElementById('remainingCount');
const answeredCountMobile = document.getElementById('answeredCountMobile');
const flaggedCountMobile = document.getElementById('flaggedCountMobile');
const remainingCountMobile = document.getElementById('remainingCountMobile');
const submitModal = document.getElementById('submitModal');
const submitExamBtn = document.getElementById('submitExamBtn');
const cancelSubmitBtn = document.getElementById('cancelSubmitBtn');
const confirmSubmitBtn = document.getElementById('confirmSubmitBtn');
const modalAnswered = document.getElementById('modalAnswered');
const modalTotal = document.getElementById('modalTotal');
const modalUnansweredWarning = document.getElementById('modalUnansweredWarning');
const modalUnansweredCount = document.getElementById('modalUnansweredCount');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileSidebar = document.getElementById('mobileSidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarIcon = document.getElementById('sidebarToggleIcon');
const desktopSidebar = document.getElementById('desktopSidebar');
const desktopCollapseBtn = document.getElementById('desktopSidebarCollapse');

// ──────────────── Initialize ────────────────
totalQEl.textContent = questions.length;
modalTotal.textContent = questions.length;
buildQuestionGrid();
renderQuestion();
updateStats();
startTimer();

// ──────────────── Timer ────────────────
function startTimer() {
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerDisplay();

    if (timeRemaining <= 300 && timeRemaining > 0) {
      timerDisplay.classList.add('bg-red-500/30');
      if (timeRemaining % 2 === 0) {
        timerDisplay.classList.add('animate-pulse');
      } else {
        timerDisplay.classList.remove('animate-pulse');
      }
    }

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      autoSubmit();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(timeRemaining / 60);
  const secs = timeRemaining % 60;
  timerMinutesEl.textContent = String(mins).padStart(2, '0');
  timerSecondsEl.textContent = String(secs).padStart(2, '0');
}

function autoSubmit() {
  alert('Time is up! Your exam will be submitted automatically.');
  submitExam();
}

// ──────────────── Question Grid ────────────────
function buildQuestionGrid() {
  questionGrid.innerHTML = '';
  mobileQuestionGrid.innerHTML = '';
  questions.forEach((q, i) => {
    const btn = createGridButton(i);
    const btnMobile = createGridButton(i);
    questionGrid.appendChild(btn);
    mobileQuestionGrid.appendChild(btnMobile);
  });
}

function createGridButton(index) {
  const btn = document.createElement('button');
  btn.className = 'w-9 h-9 text-xs font-bold rounded-md transition-all duration-200 border flex items-center justify-center';
  btn.textContent = index + 1;
  btn.title = `Question ${index + 1}`;
  updateGridButtonStyle(btn, index);
  btn.addEventListener('click', () => navigateTo(index));
  return btn;
}

function updateGridButtonStyle(btn, index) {
  btn.classList.remove(
    'bg-white', 'border-gray-200', 'text-gray-600',
    'bg-[#01104D]', 'border-[#01104D]', 'text-white',
    'bg-amber-100', 'border-amber-300', 'text-amber-800',
    'ring-2', 'ring-[#01104D]', 'ring-offset-1'
  );
  if (index === currentIndex) {
    btn.classList.add('ring-2', 'ring-[#01104D]', 'ring-offset-1', 'bg-[#01104D]', 'border-[#01104D]', 'text-white');
  } else if (flagged[index]) {
    btn.classList.add('bg-amber-100', 'border-amber-300', 'text-amber-800');
  } else if (answers[index] !== null) {
    btn.classList.add('bg-[#01104D]', 'border-[#01104D]', 'text-white');
  } else {
    btn.classList.add('bg-white', 'border-gray-200', 'text-gray-600');
  }
}

function refreshGrid() {
  const allDesktop = questionGrid.querySelectorAll('button');
  const allMobile = mobileQuestionGrid.querySelectorAll('button');
  allDesktop.forEach((btn, i) => updateGridButtonStyle(btn, i));
  allMobile.forEach((btn, i) => updateGridButtonStyle(btn, i));
}

// ──────────────── Render Question ────────────────
function renderQuestion() {
  const q = questions[currentIndex];
  currentQEl.textContent = currentIndex + 1;
  questionText.textContent = q.text;
  questionTypeBadge.textContent = 'Multiple Choice';
  questionPoints.textContent = `${q.points} point${q.points > 1 ? 's' : ''}`;

  const percent = ((currentIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${percent}%`;
  progressPercent.textContent = `${Math.round(percent)}%`;

  optionsContainer.innerHTML = '';
  q.options.forEach((opt, i) => {
    const label = document.createElement('label');
    label.className = 'flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200';
    const isSelected = answers[currentIndex] === i;
    if (isSelected) {
      label.classList.add('border-[#01104D]', 'bg-indigo-50');
    } else {
      label.classList.add('border-gray-200', 'hover:border-gray-300', 'bg-white');
    }

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'questionOption';
    radio.value = i;
    radio.checked = isSelected;
    radio.className = 'mt-0.5 accent-[#01104D] hidden';

    const indicator = document.createElement('span');
    indicator.className = `w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-bold transition-all ${isSelected ? 'border-[#01104D] bg-[#01104D] text-white' : 'border-gray-300 text-gray-400'}`;
    indicator.textContent = String.fromCharCode(65 + i);

    const textSpan = document.createElement('span');
    textSpan.className = 'text-sm text-gray-700';
    textSpan.textContent = opt;

    label.appendChild(radio);
    label.appendChild(indicator);
    label.appendChild(textSpan);

    label.addEventListener('click', () => selectOption(i));
    optionsContainer.appendChild(label);
  });

  // Flag button
  if (flagged[currentIndex]) {
    flagIcon.classList.add('fill-amber-500', 'text-amber-500');
    flagLabel.textContent = 'Flagged for review';
    flagLabel.classList.add('text-amber-600');
  } else {
    flagIcon.classList.remove('fill-amber-500', 'text-amber-500');
    flagLabel.textContent = 'Flag for review';
    flagLabel.classList.remove('text-amber-600');
  }

  prevBtn.disabled = currentIndex === 0;
  if (currentIndex === questions.length - 1) {
    nextBtn.textContent = 'Finish';
  } else {
    nextBtn.textContent = 'Next';
  }

  refreshGrid();
  updateStats();
}

// ──────────────── Actions ────────────────
function selectOption(optionIndex) {
  if (examSubmitted) return;
  answers[currentIndex] = optionIndex;
  renderQuestion();
}

function navigateTo(index) {
  if (examSubmitted) return;
  if (index < 0 || index >= questions.length) return;
  currentIndex = index;
  renderQuestion();
}

function toggleFlag() {
  if (examSubmitted) return;
  flagged[currentIndex] = !flagged[currentIndex];
  renderQuestion();
}

function updateStats() {
  const answeredTotal = answers.filter(a => a !== null).length;
  const flaggedTotal = flagged.filter(f => f === true).length;
  const remainingTotal = questions.length - answeredTotal;

  answeredCount.textContent = answeredTotal;
  flaggedCount.textContent = flaggedTotal;
  remainingCount.textContent = remainingTotal;
  answeredCountMobile.textContent = answeredTotal;
  flaggedCountMobile.textContent = flaggedTotal;
  remainingCountMobile.textContent = remainingTotal;
}

// ──────────────── Submit ────────────────
function openSubmitModal() {
  const answeredTotal = answers.filter(a => a !== null).length;
  const unansweredTotal = questions.length - answeredTotal;
  modalAnswered.textContent = answeredTotal;

  if (unansweredTotal > 0) {
    modalUnansweredWarning.classList.remove('hidden');
    modalUnansweredCount.textContent = unansweredTotal;
  } else {
    modalUnansweredWarning.classList.add('hidden');
  }
  submitModal.classList.remove('hidden');
}

function closeSubmitModal() {
  submitModal.classList.add('hidden');
}

function submitExam() {
  examSubmitted = true;
  clearInterval(timerInterval);
  closeSubmitModal();

  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) score++;
  });

  const resultData = {
    score: score,
    total: questions.length,
    percentage: Math.round((score / questions.length) * 100),
    answers: answers,
    questions: questions.map(q => ({ id: q.id, text: q.text, correctAnswer: q.answer })),
    timeTaken: TOTAL_TIME_SECONDS - timeRemaining
  };
  sessionStorage.setItem('examResult', JSON.stringify(resultData));

  window.location.href = '/exam-result.html';
}

// ──────────────── Event Listeners ────────────────
prevBtn.addEventListener('click', () => navigateTo(currentIndex - 1));
nextBtn.addEventListener('click', () => {
  if (currentIndex === questions.length - 1) {
    openSubmitModal();
  } else {
    navigateTo(currentIndex + 1);
  }
});
flagBtn.addEventListener('click', toggleFlag);
submitExamBtn.addEventListener('click', openSubmitModal);
cancelSubmitBtn.addEventListener('click', closeSubmitModal);
confirmSubmitBtn.addEventListener('click', submitExam);

// Sidebar toggle (with icon rotation)
sidebarToggle.addEventListener('click', () => {
  mobileSidebar.classList.toggle('-translate-x-full');
  sidebarOverlay.classList.toggle('hidden');
  sidebarIcon.classList.toggle('rotate-90');
});
sidebarOverlay.addEventListener('click', () => {
  mobileSidebar.classList.add('-translate-x-full');
  sidebarOverlay.classList.add('hidden');
  sidebarIcon.classList.remove('rotate-90');
});

// Desktop sidebar collapse (optional)
if (desktopSidebar && desktopCollapseBtn) {
  desktopCollapseBtn.addEventListener('click', () => {
    desktopSidebar.classList.toggle('!hidden');
  });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (examSubmitted) return;
  if (e.key === 'ArrowLeft') navigateTo(currentIndex - 1);
  if (e.key === 'ArrowRight') navigateTo(currentIndex + 1);
  if (e.key === 'f' || e.key === 'F') toggleFlag();
});

// Warn before leaving
window.addEventListener('beforeunload', (e) => {
  if (!examSubmitted) {
    e.preventDefault();
    e.returnValue = 'You have an ongoing exam. Are you sure you want to leave?';
    return e.returnValue;
  }
});