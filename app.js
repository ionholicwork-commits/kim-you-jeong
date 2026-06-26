// Glossary / Dictionary Database
const glossaryData = {
  "대강이": {
    meaning: "머리 또는 대가리를 뜻하는 강원도 방언입니다.",
    sentence: "점순네 수탉(은 대강이가 크고 똑 오소리같이 실팍하게 생긴 놈)이..."
  },
  "실팍하게": {
    meaning: "사람이나 물건이 속이 차고 아주 실하며 튼튼하게.",
    sentence: "점순네 수탉(은 대강이가 크고 똑 오소리같이 실팍하게 생긴 놈)이..."
  },
  "덩저리": {
    meaning: "몸집을 뜻하는 방언입니다.",
    sentence: "...덩저리 작은 우리 수탉을 함부로 해내는 것이다."
  },
  "면두": {
    meaning: "닭의 볏(닭의 머리 위에 세로로 돋은 붉은 살표)을 뜻하는 방언입니다.",
    sentence: "...푸드득 하고 면두를 쪼고 물러섰다가..."
  },
  "쌩이질": {
    meaning: "한창 바쁜 때에 쓸데없는 일로 훼방을 놓거나 심술을 부리는 짓.",
    sentence: "계집애가 나물을 캐러 가면 갔지 남 울타리 엮는 데 쌩이질을 하는 것은 다 뭐냐."
  },
  "긴치 않은": {
    meaning: "긴요하지 않은, 중요하지 않거나 대수롭지 않은.",
    sentence: "“얘! 너 혼자만 일하니?” 하고 긴치 않은 수작을 하는 것이다."
  },
  "대견해졌음은": {
    meaning: "여기서는 스스럼없어지거나 서로 마주 대하기에 뻔뻔해졌음을 의미합니다.",
    sentence: "어제까지도 저와 나는 이야기도 잘 않고... 오늘로 갑작스레 대견해졌음은 웬일인가."
  },
  "황차": {
    meaning: "하물며, 더군다나, 앞서 말한 사실에 덧붙여 말할 때 쓰는 서술어입니다.",
    sentence: "황차 망아지만한 계집애가 남 일하는 놈보구."
  },
  "얼병이": {
    meaning: "덜되고 어수룩하여 어리석은 사람을 비하하여 부르는 말입니다.",
    sentence: "...또한 분하다고 눈에 눈물을 보일 얼병이도 아니다."
  },
  "마름": {
    meaning: "지주(땅주인)의 대리인으로서 소작권을 관리하고 소작료를 징수하는 사람입니다. 소작인에게 절대적인 생사여탈권을 가졌습니다.",
    sentence: "그러잖아도 저희는 마름이고 우리는 그 손에서 배재를 얻어 땅을 부치므로..."
  },
  "배재": {
    meaning: "소작을 뜻하는 말로, 지주나 마름으로부터 빌려 농사짓는 땅입니다.",
    sentence: "...우리는 그 손에서 배재를 얻어 땅을 부치므로 일상 굽실거린다."
  },
  "봉당": {
    meaning: "안방과 건넌방 사이의 흙바닥으로 된 마루가 없는 빈 공간입니다.",
    sentence: "점순이가 저희 집 봉당에 홀로 걸터앉았는데..."
  },
  "암팡스레": {
    meaning: "몸집은 작아도 다부지고 야무진 태도로.",
    sentence: "“이놈의 닭! 죽어라, 죽어라.” 요렇게 암팡스레 패주는 것이 아닌가."
  },
  "대거리": {
    meaning: "상대방에게 맞서서 말로 맞받아 대답함.",
    sentence: "욕을 이토록 먹어 가면서도 대거리 한마디 못 하는 걸 생각하니..."
  },
  "열벙거지": {
    meaning: "분하고 억울하여 머리끝까지 열과 화가 치미는 답답한 심정을 말합니다.",
    sentence: "...열벙거지가 나서 고개를 홱 돌리어 바라봤더니..."
  },
  "싱둥겅둥": {
    meaning: "일을 성의 없이 대충대충 건성으로 하는 모양을 이르는 말입니다.",
    sentence: "...망할년 등줄기를 한번 되게 후려치겠다 하고 싱둥겅둥 나무를 지고는 부리나케 내려왔다."
  },
  "호드기": {
    meaning: "봄철에 버드나무 가지의 껍질을 미끄러뜨려 뽑아 만든 피리나 풀피리를 뜻합니다.",
    sentence: "그 틈에 끼어 앉아서 점순이가 청승맞게시리 호드기를 불고 있는 것이다."
  },
  "걱실걱실히": {
    meaning: "성질이 너그럽고 활달하여 행동이 시원시원하고 다부진 모양.",
    sentence: "...걱실걱실히 일 잘하고 얼굴 예쁜 계집애인 줄 알았더니..."
  },
  "시방": {
    meaning: "'지금'을 뜻하는 충청·강원도 지방의 방언입니다.",
    sentence: "...시방 보니까 그 눈깔이 꼭 여우새끼 같다."
  },
  "단매": {
    meaning: "단 한 번 때림. 단번에 후려침.",
    sentence: "나는 대뜸 달려들어서 나도 모르는 사이에 큰 수탉을 단매로 때려 엎었다."
  },
  "복장": {
    meaning: "가슴의 한가운데(가슴뼈 아래 명치 부분)를 뜻합니다.",
    sentence: "...하고 복장을 떼미는 바람에 다시 벌렁 자빠졌다."
  },
  "알싸한": {
    meaning: "맵거나 톡 쏘는 듯이 시원하고 향긋한 자극이 있는 느낌입니다. (봄철 생강나무 동백꽃 냄새의 묘사)",
    sentence: "알싸한 그리고 향긋한 그 냄새에 나는 온 정신이 고만 아찔하였다."
  }
};

// Global App State
let appState = {
  theme: 'sepia',
  fontFamily: 'serif',
  fontSize: 18,
  lineHeight: 1.8,
  bookmarks: []
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  // Load saved preferences if any
  loadPreferences();
  
  // Populate Dictionary List in Sidebar
  initDictionary();

  // Setup event listeners
  setupGlossaryInteractions();
  setupProgressTracker();
  setupParagraphBookmarks();
});

// Scroll to Reading Section
function scrollToReader() {
  const container = document.getElementById('readerContainer');
  container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 1. Theme Configuration
function changeTheme(themeName) {
  const body = document.body;
  body.className = body.className.replace(/theme-\w+/, `theme-${themeName}`);
  appState.theme = themeName;
  
  // Update UI active buttons
  document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`.theme-${themeName}-btn`).classList.add('active');
  
  savePreferences();
}

// 2. Font Family Configuration
function changeFont(fontType) {
  const body = document.body;
  if (fontType === 'serif') {
    body.style.setProperty('--font-current', 'var(--font-serif)');
    appState.fontFamily = 'serif';
  } else {
    body.style.setProperty('--font-current', 'var(--font-sans)');
    appState.fontFamily = 'sans';
  }
  
  document.querySelectorAll('.font-btn').forEach(btn => btn.classList.remove('active'));
  const targetIndex = fontType === 'serif' ? 0 : 1;
  document.querySelectorAll('.font-btn')[targetIndex].classList.add('active');
  
  savePreferences();
}

// 3. Font Size Configuration
function setFontSize(val) {
  val = parseInt(val);
  document.documentElement.style.setProperty('--font-size', `${val}px`);
  document.getElementById('fontSizeDisplay').innerText = `${val}px`;
  document.getElementById('fontSizeRange').value = val;
  appState.fontSize = val;
  savePreferences();
}

function adjustFontSize(delta) {
  let newSize = appState.fontSize + delta;
  if (newSize >= 14 && newSize <= 24) {
    setFontSize(newSize);
  }
}

// 4. Line Height Configuration
function setLineHeight(val) {
  val = parseFloat(val).toFixed(1);
  document.documentElement.style.setProperty('--line-height', val);
  document.getElementById('lineHeightDisplay').innerText = val;
  document.getElementById('lineHeightRange').value = val;
  appState.lineHeight = parseFloat(val);
  savePreferences();
}

function adjustLineHeight(delta) {
  let newHeight = appState.lineHeight + delta;
  if (newHeight >= 1.4 && newHeight <= 2.4) {
    setLineHeight(newHeight);
  }
}

// Preference Storage
function savePreferences() {
  localStorage.setItem('dongbaek_read_prefs', JSON.stringify({
    theme: appState.theme,
    fontFamily: appState.fontFamily,
    fontSize: appState.fontSize,
    lineHeight: appState.lineHeight
  }));
}

function loadPreferences() {
  const saved = localStorage.getItem('dongbaek_read_prefs');
  if (saved) {
    const prefs = JSON.parse(saved);
    changeTheme(prefs.theme || 'sepia');
    changeFont(prefs.fontFamily || 'serif');
    setFontSize(prefs.fontSize || 18);
    setLineHeight(prefs.lineHeight || 1.8);
  }
  
  // Load saved bookmarks
  const savedBookmarks = localStorage.getItem('dongbaek_bookmarks');
  if (savedBookmarks) {
    appState.bookmarks = JSON.parse(savedBookmarks);
    renderBookmarks();
  }
}

// 5. Interactive Glossary / Dialect Tooltip & Sidebar
function initDictionary() {
  const listElement = document.getElementById('dictList');
  listElement.innerHTML = '';
  
  Object.keys(glossaryData).forEach(word => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${word}</strong> <span style="opacity: 0.6; font-size: 0.8rem;">풀이 보기</span>`;
    li.addEventListener('click', () => showWordInSidebar(word));
    listElement.appendChild(li);
  });
}

function setupGlossaryInteractions() {
  const glossaryWords = document.querySelectorAll('.glossary-word');
  const tooltip = document.getElementById('wordTooltip');
  
  glossaryWords.forEach(span => {
    const wordKey = span.getAttribute('data-word');
    const wordInfo = glossaryData[wordKey];
    
    if (!wordInfo) return;
    
    // Mouse Hover for Quick Tooltip
    span.addEventListener('mouseenter', (e) => {
      tooltip.querySelector('.tooltip-word').innerText = wordKey;
      tooltip.querySelector('.tooltip-meaning').innerText = wordInfo.meaning;
      tooltip.classList.remove('hidden');
      
      // Position tooltip
      positionTooltip(span, tooltip);
    });
    
    span.addEventListener('mouseleave', () => {
      tooltip.classList.add('hidden');
    });
    
    // Click to lock in Right Sidebar dictionary
    span.addEventListener('click', (e) => {
      e.stopPropagation();
      showWordInSidebar(wordKey);
      
      // Pulse animation effect
      span.style.transform = 'scale(1.1)';
      setTimeout(() => span.style.transform = 'scale(1)', 200);
    });
  });
  
  // Close tooltip on scroll
  window.addEventListener('scroll', () => {
    tooltip.classList.add('hidden');
  });
}

function positionTooltip(element, tooltip) {
  const rect = element.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  
  // Center horizontally above the element
  let left = rect.left + window.scrollX + (rect.width / 2) - (tooltipRect.width / 2);
  let top = rect.top + window.scrollY - tooltipRect.height - 10; // 10px spacing
  
  // Boundary check
  if (left < 10) left = 10;
  if (left + tooltipRect.width > window.innerWidth - 10) {
    left = window.innerWidth - tooltipRect.width - 10;
  }
  
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function showWordInSidebar(word) {
  const info = glossaryData[word];
  if (!info) return;
  
  document.getElementById('dictWordName').innerText = word;
  document.getElementById('dictWordMeaning').innerText = info.meaning;
  document.getElementById('dictWordSentence').innerText = info.sentence;
  
  const card = document.getElementById('activeWordCard');
  card.classList.remove('hidden');
  
  // Scroll sidebar active card into view on mobile
  if (window.innerWidth < 1200) {
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// 6. Reading Progress Bar
function setupProgressTracker() {
  window.addEventListener('scroll', () => {
    const novelText = document.getElementById('novelText');
    const rect = novelText.getBoundingClientRect();
    const docHeight = rect.height;
    
    // Estimate read progress based on novel text block boundaries
    const viewportHeight = window.innerHeight;
    const novelTopRelativeToViewport = rect.top;
    
    let progress = 0;
    if (novelTopRelativeToViewport <= 100) {
      const scrolled = Math.abs(novelTopRelativeToViewport - 100);
      progress = (scrolled / (docHeight - viewportHeight + 200)) * 100;
    }
    
    progress = Math.max(0, Math.min(100, progress));
    document.getElementById('progressBar').style.width = `${progress}%`;
  });
}

// 7. Paragraph Highlight & Bookmarking
function setupParagraphBookmarks() {
  const paragraphs = document.querySelectorAll('.novel-text p');
  
  paragraphs.forEach((p, idx) => {
    // Save paragraph on click (if not clicking on a glossary link)
    p.addEventListener('click', (e) => {
      if (e.target.classList.contains('glossary-word')) return;
      
      const text = p.innerText.trim();
      if (text.length < 10) return; // ignore short sentences/dialogues
      
      // Toggle bookmark
      toggleBookmark(text, idx);
    });
  });
}

function toggleBookmark(text, id) {
  const index = appState.bookmarks.findIndex(b => b.id === id);
  if (index >= 0) {
    // Remove bookmark
    appState.bookmarks.splice(index, 1);
  } else {
    // Add bookmark (limit to 10 bookmarks)
    if (appState.bookmarks.length >= 10) {
      appState.bookmarks.shift(); // remove oldest
    }
    
    // Truncate text for display
    const displayName = text.length > 50 ? text.substring(0, 50) + '...' : text;
    appState.bookmarks.push({ id, text: displayName, fullText: text });
    
    // Show visual confirmation on the paragraph
    showParagraphFeedback(id);
  }
  
  localStorage.setItem('dongbaek_bookmarks', JSON.stringify(appState.bookmarks));
  renderBookmarks();
}

function showParagraphFeedback(id) {
  const p = document.querySelectorAll('.novel-text p')[id];
  p.style.backgroundColor = 'rgba(211, 84, 0, 0.1)';
  p.style.borderRight = '3px solid var(--primary-color)';
  
  setTimeout(() => {
    p.style.backgroundColor = 'transparent';
    p.style.borderRight = 'none';
  }, 800);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const countSpan = document.getElementById('bookmarkCount');
  
  countSpan.innerText = appState.bookmarks.length;
  
  if (appState.bookmarks.length === 0) {
    list.innerHTML = `<p class="bookmark-placeholder">본문 글을 드래그하여 드롭하거나 문장을 클릭해 북마크해보세요.</p>`;
    return;
  }
  
  list.innerHTML = '';
  appState.bookmarks.forEach(b => {
    const item = document.createElement('div');
    item.className = 'bookmark-item';
    item.innerHTML = `
      <span class="bookmark-item-text">"${b.text}"</span>
      <button class="btn-remove-bookmark" onclick="removeBookmark(${b.id}, event)">
        <svg style="width:14px; height:14px; fill:none; stroke:currentColor; stroke-width:2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;
    item.addEventListener('click', () => {
      // Scroll paragraph into view
      const p = document.querySelectorAll('.novel-text p')[b.id];
      p.scrollIntoView({ behavior: 'smooth', block: 'center' });
      p.style.backgroundColor = 'rgba(244, 208, 63, 0.2)';
      setTimeout(() => p.style.backgroundColor = 'transparent', 1500);
    });
    list.appendChild(item);
  });
}

function removeBookmark(id, event) {
  if (event) event.stopPropagation();
  appState.bookmarks = appState.bookmarks.filter(b => b.id !== id);
  localStorage.setItem('dongbaek_bookmarks', JSON.stringify(appState.bookmarks));
  renderBookmarks();
}

// 8. Interactive Reading Quiz
let quizState = {
  currentQuestion: 1,
  answers: {}
};

function checkAnswer(questionNum, choiceIndex, button) {
  // If already answered, ignore
  if (quizState.answers[questionNum] !== undefined) return;
  
  const card = document.querySelector(`.quiz-card[data-q="${questionNum}"]`);
  const buttons = card.querySelectorAll('.option-btn');
  const feedback = card.querySelector('.quiz-feedback');
  
  // Question Correct Choice Indices: Q1 -> Index 1, Q2 -> Index 1, Q3 -> Index 1
  const correctIndices = { 1: 1, 2: 1, 3: 1 };
  const isCorrect = choiceIndex === correctIndices[questionNum];
  
  quizState.answers[questionNum] = isCorrect;
  
  // Visual button styling
  buttons[choiceIndex].classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) {
    buttons[correctIndices[questionNum]].classList.add('correct');
  }
  
  // Show detailed explanations
  const feedbackMessages = {
    1: isCorrect 
      ? "정답입니다! 감자는 점순이의 수줍은 사랑 표현이지만, 나물 캐다 일하는 사람에게 말을 걸거나 먹을 것을 건네며 관심을 끄는 소박한 첫 호감의 표현입니다."
      : "아쉽습니다. 봄감자는 점순이가 '나'에게 건네는 순수하고 풋풋한 호감의 징표입니다.",
    2: isCorrect
      ? "정답입니다! 점순이가 자신의 집 수탉을 이용해 우리 집 수탉을 끊임없이 괴롭히고, 호드기 피리를 불며 자신을 자극하자 참아왔던 분노가 수탉에 대한 매질로 번져 단매에 죽이게 된 우발적 사고였습니다."
      : "아쉽습니다. 억울함과 약 오름이 치밀어 극도로 달한 소년의 격정에서 비롯된 충동적 행동이었습니다.",
    3: isCorrect
      ? "정답입니다! 소설 속 노란 동백꽃은 봄철 중부 이북 지방 산지에 노랗게 피어 봄을 가장 먼저 알리는 '생강나무 꽃'입니다. 껍질을 꺾으면 특유의 알싸한 향기가 돌며, 강원도 지역에서는 이를 예로부터 동백 또는 개동백이라 불렀습니다."
      : "아쉽습니다. 강원도 등 추운 북쪽 산골지대에서는 노란 생강나무 꽃을 동백나무 꽃이라 불렀습니다."
  };
  
  feedback.innerText = feedbackMessages[questionNum];
  feedback.className = `quiz-feedback ${isCorrect ? 'success' : 'fail'}`;
  feedback.classList.remove('hidden');
  
  // Advance to next question after delay
  setTimeout(() => {
    if (questionNum < 3) {
      card.classList.add('hidden');
      const nextCard = document.querySelector(`.quiz-card[data-q="${questionNum + 1}"]`);
      nextCard.classList.remove('hidden');
      quizState.currentQuestion = questionNum + 1;
    } else {
      // End Quiz
      card.classList.add('hidden');
      showQuizResults();
    }
  }, 3500);
}

function showQuizResults() {
  const resultCard = document.getElementById('quizResult');
  const scoreText = document.getElementById('quizScoreText');
  
  let correctCount = Object.values(quizState.answers).filter(val => val === true).length;
  
  let scoreMsg = "";
  if (correctCount === 3) {
    scoreMsg = "3문제를 모두 맞히셨습니다! <동백꽃> 소설의 정취와 내용을 아주 깊이 있게 이해하고 계시네요. 💐";
  } else if (correctCount === 2) {
    scoreMsg = "3문제 중 2문제를 맞히셨습니다. 소설의 디테일을 잘 파악하셨습니다! 👍";
  } else {
    scoreMsg = `3문제 중 ${correctCount}문제를 맞히셨습니다. 작품의 풋풋한 정취를 다시 한번 음미해 보세요! 📖`;
  }
  
  scoreText.innerHTML = scoreMsg;
  resultCard.classList.remove('hidden');
}

function restartQuiz() {
  quizState = { currentQuestion: 1, answers: {} };
  
  // Hide result card
  document.getElementById('quizResult').classList.add('hidden');
  
  // Reset all questions UI
  for (let q = 1; q <= 3; q++) {
    const card = document.querySelector(`.quiz-card[data-q="${q}"]`);
    card.classList.add('hidden');
    
    // Clear feedback
    const feedback = card.querySelector('.quiz-feedback');
    feedback.className = "quiz-feedback hidden";
    feedback.innerText = "";
    
    // Clear button classes
    const buttons = card.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.className = "option-btn");
  }
  
  // Show Q1
  document.querySelector('.quiz-card[data-q="1"]').classList.remove('hidden');
}

// 9. Procedural Audio Synthesizer (Web Audio API)
let audioCtx = null;
let windNode = null;
let birdTimer = null;
let masterGain = null;
let isPlayingSound = false;

function toggleAmbientSound() {
  if (isPlayingSound) {
    stopAmbientSound();
  } else {
    startAmbientSound();
  }
}

function startAmbientSound() {
  try {
    // Create Audio Context if not exists
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    // Resume context if suspended (browser security)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
    
    // Start procedural noise (Wind)
    createWindNoise();
    
    // Start procedural chirping (Birds)
    scheduleBirdChirps();
    
    isPlayingSound = true;
    
    // Update UI
    document.getElementById('playIcon').classList.add('hidden');
    document.getElementById('pauseIcon').classList.remove('hidden');
    document.getElementById('btnPlaySound').querySelector('span').innerText = '소리 끄기';
    document.getElementById('btnPlaySound').style.borderStyle = 'solid';
    document.getElementById('volumeControl').classList.remove('hidden');
    
  } catch (error) {
    console.error("Web Audio API is not supported or failed to initialize", error);
    alert("브라우저 보안 정책이나 환경설정으로 인해 오디오를 초기화하지 못했습니다.");
  }
}

function stopAmbientSound() {
  if (windNode) {
    try { windNode.stop(); } catch(e){}
    windNode = null;
  }
  if (birdTimer) {
    clearTimeout(birdTimer);
    birdTimer = null;
  }
  isPlayingSound = false;
  
  // Update UI
  document.getElementById('playIcon').classList.remove('hidden');
  document.getElementById('pauseIcon').classList.add('hidden');
  document.getElementById('btnPlaySound').querySelector('span').innerText = '소리 켜기';
  document.getElementById('btnPlaySound').style.borderStyle = 'dashed';
  document.getElementById('volumeControl').classList.add('hidden');
}

function setVolume(val) {
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(parseFloat(val) * 0.6, audioCtx.currentTime);
  }
}

// Procedural Wind Sound Generator using White Noise and LFO-modulated Filter
function createWindNoise() {
  const bufferSize = 2 * audioCtx.sampleRate;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  
  // Fill buffer with random noise
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  
  const whiteNoiseSource = audioCtx.createBufferSource();
  whiteNoiseSource.buffer = noiseBuffer;
  whiteNoiseSource.loop = true;
  
  // Create bandpass filter for wind howl frequency
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 3.0; // Sharp filter
  filter.frequency.setValueAtTime(350, audioCtx.currentTime);
  
  // LFO to make the wind rise and fall
  const lfo = audioCtx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(0.08, audioCtx.currentTime); // very slow LFO
  
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.setValueAtTime(150, audioCtx.currentTime); // Modulate filter by +/-150Hz
  
  // Connect LFO modulation to filter frequency
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  
  // Gain nodes to smooth out wind volume changes slightly
  const windGain = audioCtx.createGain();
  windGain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  
  // Connect LFO to modulate volume slightly as well
  const volLfoGain = audioCtx.createGain();
  volLfoGain.gain.setValueAtTime(0.05, audioCtx.currentTime);
  lfo.connect(volLfoGain);
  volLfoGain.connect(windGain.gain);
  
  // Connections
  whiteNoiseSource.connect(filter);
  filter.connect(windGain);
  windGain.connect(masterGain);
  
  // Start nodes
  lfo.start();
  whiteNoiseSource.start();
  
  // Keep track of primary source to stop it
  windNode = whiteNoiseSource;
}

// Procedural Bird Chirping Synthesizer (Fast sweeps of sine oscillators)
function playBirdChirp() {
  if (!isPlayingSound || !audioCtx) return;
  
  const startTime = audioCtx.currentTime;
  const numChirps = Math.floor(Math.random() * 3) + 2; // 2 to 4 rapid chirps
  
  let timeOffset = 0;
  
  for (let i = 0; i < numChirps; i++) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    
    // Chirp pitch sweeps from 2500Hz down to 1800Hz, then up to 3500Hz rapidly
    const chirpStart = startTime + timeOffset;
    const chirpDuration = 0.08 + Math.random() * 0.05; // 80ms - 130ms
    
    osc.frequency.setValueAtTime(2800 + (Math.random() * 500), chirpStart);
    osc.frequency.exponentialRampToValueAtTime(1200, chirpStart + chirpDuration * 0.3);
    osc.frequency.exponentialRampToValueAtTime(3600, chirpStart + chirpDuration);
    
    // Gain envelope
    gain.gain.setValueAtTime(0.001, chirpStart);
    gain.gain.linearRampToValueAtTime(0.15, chirpStart + chirpDuration * 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, chirpStart + chirpDuration);
    
    osc.connect(gain);
    gain.connect(masterGain);
    
    osc.start(chirpStart);
    osc.stop(chirpStart + chirpDuration);
    
    timeOffset += chirpDuration + 0.06; // short pause between individual chirps
  }
}

function scheduleBirdChirps() {
  // Play chirp after random delay between 4 to 12 seconds
  const nextDelay = 4000 + Math.random() * 8000;
  
  birdTimer = setTimeout(() => {
    if (isPlayingSound) {
      playBirdChirp();
      scheduleBirdChirps();
    }
  }, nextDelay);
}
