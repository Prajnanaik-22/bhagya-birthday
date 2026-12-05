
// =====================================
// BIRTHDAY WEBSITE - PRAJNA & BHAGYA
// =====================================


// ---------- NAVIGATION ----------

function showSection(id) {
  stopGames();

  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "teddyReasons") {
    requestAnimationFrame(setupTeddyScratchCards);
  }
}


// ---------- BIRTHDAY DATE UNLOCK ----------

function unlockBirthday() {
  const date = document.getElementById("birthdayDate").value.trim();
  const message = document.getElementById("dateMessage");

  if (["12/12", "12-12", "1212"].includes(date)) {
    message.textContent = "Yayyyy! Welcome, birthday girl! 💗";
    addPoints(10);
    setTimeout(() => showSection("home"), 900);
  } else {
    message.textContent = "Oops! Try our special date again, gurllll! 🥹";
  }
}


// ---------- POINTS AND LEVELS ----------

let points = 0;

function addPoints(amount) {
  points += amount;

  const score = document.getElementById("score");
  const levelDisplay = document.getElementById("level");
  const levelName = document.getElementById("levelName");

  if (score) score.textContent = points;

  const level = Math.floor(points / 50) + 1;

  if (levelDisplay) levelDisplay.textContent = level;

  const names = [
    "Bestie Beginner",
    "Memory Collector",
    "Friendship Star",
    "Crazy Bestie",
    "Bestie Legend",
    "Forever Champion"
  ];

  if (levelName) {
    levelName.textContent =
      names[Math.min(level - 1, names.length - 1)];
  }
}


// ---------- FLOATING PARTICLES ----------

const particleSymbols = ["💗", "♡", "✨", "🦋", "⭐", "🌸"];

function createParticle() {
  const container = document.getElementById("particles");
  if (!container) return;

  const particle = document.createElement("span");

  particle.className = "particle";
  particle.textContent =
    particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

  particle.style.left = Math.random() * 100 + "vw";
  particle.style.fontSize = (12 + Math.random() * 20) + "px";
  particle.style.animationDuration = (7 + Math.random() * 8) + "s";

  container.appendChild(particle);

  setTimeout(() => particle.remove(), 16000);
}

setInterval(createParticle, 650);


// ---------- GAME PANEL ----------

let gameTimer = null;
let catchTimer = null;

function stopGames() {
  clearInterval(gameTimer);
  clearInterval(catchTimer);

  gameTimer = null;
  catchTimer = null;
}

function openGame(title, content) {
  stopGames();

  const panel = document.getElementById("gamePanel");
  if (!panel) return;

  panel.classList.remove("hidden");

  document.getElementById("gameContent").innerHTML =
    `<h2>${title}</h2>${content}`;

  panel.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function closeGame() {
  stopGames();

  const panel = document.getElementById("gamePanel");
  if (panel) panel.classList.add("hidden");
}


// ---------- GAME 1: CATCH THE HEARTS ----------

function startCatch() {
  let caught = 0;
  let time = 20;

  openGame("Catch the flying hearts! 💗", `
    <p>Catch as many hearts as you can in 20 seconds!</p>
    <h3>Time: <span id="catchTime">20</span> seconds</h3>
    <h3>Hearts caught: <span id="caught">0</span></h3>
    <div class="play-area" id="heartArea"></div>
  `);

  function spawnHeart() {
    const area = document.getElementById("heartArea");
    if (!area) return;

    const heart = document.createElement("button");
    heart.className = "target-heart";

    heart.textContent = ["💗", "💖", "💕", "💘"][
      Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 85 + "%";
    heart.style.top = Math.random() * 75 + "%";

    heart.onclick = () => {
      caught++;

      const display = document.getElementById("caught");
      if (display) display.textContent = caught;

      heart.remove();
    };

    area.appendChild(heart);
    setTimeout(() => heart.remove(), 1100);
  }

  catchTimer = setInterval(spawnHeart, 450);

  gameTimer = setInterval(() => {
    time--;

    const timer = document.getElementById("catchTime");
    if (timer) timer.textContent = time;

    if (time <= 0) {
      stopGames();

      document.getElementById("gameContent").innerHTML = `
        <h2>Time's up! 🎉</h2>
        <p>You caught ${caught} hearts!</p>
        <h3>${caught >= 10
          ? "You're a heart-catching superstar!"
          : "Cute attempt, gurllll!"}</h3>
        <button class="main-btn" onclick="startCatch()">Play again</button>
      `;

      addPoints(Math.min(caught * 2, 30));
    }
  }, 1000);
}


// ---------- GAME 2: CRAZY WHEEL ----------

const challenges = [
  "Say Kadigaa three times! 😂",
  "Recall our funniest memory!",
  "Send Prajna a virtual hug! 🤗",
  "Say Hii gurllll in your cutest voice!",
  "Tell one thing you love about our friendship.",
  "Promise to meet in 2036! 💗",
  "Do your happiest birthday dance! 💃"
];

function spinWheel() {
  openGame("The crazy bestie wheel 🎡", `
    <div style="font-size:75px" id="wheel">🎡</div>
    <p id="wheelResult">Ready for your challenge?</p>
    <button class="main-btn" id="spinButton" onclick="spinChallenge()">SPIN IT!</button>
  `);
}

function spinChallenge() {
  const wheel = document.getElementById("wheel");
  const result = document.getElementById("wheelResult");
  const button = document.getElementById("spinButton");

  if (!wheel || !result || !button) return;

  button.disabled = true;

  wheel.style.transition = "transform 2s ease";
  wheel.style.transform = "rotate(1080deg)";

  setTimeout(() => {
    result.textContent =
      challenges[Math.floor(Math.random() * challenges.length)];

    addPoints(5);

    button.disabled = false;
    wheel.style.transition = "none";
    wheel.style.transform = "rotate(0deg)";
  }, 2000);
}


// ---------- GAME 3: MEMORY MATCH ----------

let memoryFirst = null;
let memoryLock = false;
let matchedPairs = 0;

function startMemory() {
  const symbols = ["💗", "🌸", "🦋", "🎀", "💗", "🌸", "🦋", "🎀"];

  symbols.sort(() => Math.random() - 0.5);

  memoryFirst = null;
  memoryLock = false;
  matchedPairs = 0;

  openGame("Memory matching challenge 🃏", `
    <p>Find all four matching pairs!</p>
    <div class="memory-grid" id="memoryGrid"></div>
    <p id="memoryStatus">Find your first pair!</p>
  `);

  const grid = document.getElementById("memoryGrid");

  symbols.forEach(symbol => {
    const tile = document.createElement("button");

    tile.className = "memory-tile";
    tile.dataset.symbol = symbol;
    tile.textContent = "❔";

    tile.onclick = () => flipTile(tile);

    grid.appendChild(tile);
  });
}

function flipTile(tile) {
  if (
    memoryLock ||
    tile.classList.contains("matched") ||
    tile.textContent !== "❔"
  ) return;

  tile.textContent = tile.dataset.symbol;

  if (!memoryFirst) {
    memoryFirst = tile;
    return;
  }

  if (memoryFirst.dataset.symbol === tile.dataset.symbol) {
    memoryFirst.classList.add("matched");
    tile.classList.add("matched");

    memoryFirst = null;
    matchedPairs++;

    addPoints(5);

    const status = document.getElementById("memoryStatus");

    if (matchedPairs === 4) {
      if (status) {
        status.textContent =
          "All pairs matched! Bestie memory master! 🏆";
      }
      addPoints(15);
    } else if (status) {
      status.textContent = "Yay! You found a pair! 💗";
    }
  } else {
    memoryLock = true;
    const first = memoryFirst;
    memoryFirst = null;

    setTimeout(() => {
      first.textContent = "❔";
      tile.textContent = "❔";
      memoryLock = false;
    }, 800);
  }
}




  
// ---------- GAME 4: BESTIE QUIZ ----------

const questions = [
  {
    q: "During our 12th exam preparation, how long did we usually study together on calls?",
    options: ["1–2 hours", "2–3 hours", "3–4 hours"],
    answer: 2
  },
  {
    q: "What was our strategy when choosing subjects for exam preparation?",
    options: [
      "Both studied the same subject",
      "Each chose a different subject",
      "We only discussed important questions"
    ],
    answer: 0
  },
  {
    q: "At our 10th-standard reception, what did we bring back after eating?",
    options: ["Return gifts", "Thambula", "Sweets"],
    answer: 2
  },
  {
    q: "What did we write on our jackets on the last day of 10th standard?",
    options: [
      "Best Friends Forever",
      "Gang Star 1, 2, 3",
      "Nine Years of Friendship"
    ],
    answer: 1
  },
  {
    q: "Which year did we promise to open our future friendship letter?",
    options: ["2034", "2035", "2036"],
    answer: 2
  }
];


let quizIndex = 0;
let quizCorrect = 0;

function startQuiz() {
  quizIndex = 0;
  quizCorrect = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (quizIndex >= questions.length) {
    openGame("Quiz completed! 💗", `
      <h2>${quizCorrect}/5 correct!</h2>
      <p>${quizCorrect >= 3
        ? "You know our friendship so well!"
        : "More friendship revision needed! 😂"}</p>
      <button class="main-btn" onclick="startQuiz()">Try again</button>
    `);

    addPoints(quizCorrect * 5);
    return;
  }

  const q = questions[quizIndex];

  openGame("Bestie quiz 😂", `
    <p>Question ${quizIndex + 1} of ${questions.length}</p>
    <h3>${q.q}</h3>
    <div id="quizChoices">
      ${q.options.map((option, i) =>
        `<button class="choice-btn" onclick="answerQuiz(${i})">${option}</button>`
      ).join("")}
    </div>
    <p id="quizMessage"></p>
  `);
}

function answerQuiz(choice) {
  const q = questions[quizIndex];
  const message = document.getElementById("quizMessage");

  if (!message) return;

  if (choice === q.answer) {
    quizCorrect++;
    message.textContent = "Correcttt! You know us! 💗";
  } else {
    message.textContent = "Wrong answer! 😂 Try the next one!";
  }

  document.querySelectorAll("#quizChoices button").forEach(button => {
    button.disabled = true;
  });

  quizIndex++;
  setTimeout(renderQuizQuestion, 1100);
}


function startTreasure() {
  openGame("The friendship treasure hunt 🗺️", `
    <div style="font-size:55px">🗝️</div>
    <h3>Our first chapter began in which school standard?</h3>
    <button class="choice-btn" onclick="treasureAnswer(false)">6th standard</button>
    <button class="choice-btn" onclick="treasureAnswer(true)">8th standard</button>
    <button class="choice-btn" onclick="treasureAnswer(false)">10th standard</button>
    <p id="treasureResult"></p>
  `);
}

function treasureAnswer(correct) {
  const result = document.getElementById("treasureResult");
  if (!result) return;

  if (correct) {
    result.textContent = "You found the treasure! 💎 Our friendship!";
    addPoints(25);
  } else {
    result.textContent = "Oops! Follow the memory trail again! 😂";
  }
} 


// =====================================
// NINE TEDDY SCRATCH & REVEAL CARDS
// =====================================

function setupTeddyScratchCards() {
  const cards = document.querySelectorAll(
    "#teddyReasons .teddy-card"
  );

  cards.forEach((card, index) => {
    const canvas = card.querySelector(".scratch-cover");

    if (!canvas || canvas.dataset.ready === "true") return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let scratching = false;
    let revealed = false;
    let scratchDistance = 0;
    let lastX = null;
    let lastY = null;

    function drawCover() {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      const gradient = ctx.createLinearGradient(
        0, 0, rect.width, rect.height
      );

      gradient.addColorStop(0, "#f6b8d5");
      gradient.addColorStop(0.5, "#e9b8dd");
      gradient.addColorStop(1, "#c58acb");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.font = "48px Arial";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("🧸", rect.width / 2, rect.height / 2 - 18);

      ctx.font = "bold 15px Arial";
      ctx.fillStyle = "#713d68";
      ctx.fillText(
        "SCRATCH ME ✨",
        rect.width / 2,
        rect.height / 2 + 35
      );
    }

    drawCover();
    canvas.dataset.ready = "true";

    function scratchAt(event) {
      if (!scratching || revealed) return;

      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 38;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();

      if (lastX === null) {
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();

        scratchDistance += Math.hypot(x - lastX, y - lastY);
      }

      lastX = x;
      lastY = y;

      // Reveal after enough scratching.
      if (scratchDistance > rect.width * 1.5) {
        revealCard();
      }
    }

    function revealCard() {
      if (revealed) return;

      revealed = true;
      scratching = false;

      canvas.style.transition = "opacity 0.6s ease";
      canvas.style.opacity = "0";
      canvas.style.pointerEvents = "none";

      setTimeout(() => canvas.remove(), 650);

      card.classList.add("revealed");

      // Give points once for each teddy.
      if (!card.dataset.pointsAdded) {
        card.dataset.pointsAdded = "true";
        addPoints(3);
      }

      // Show a special message after the ninth teddy.
      const allRevealed = document.querySelectorAll(
        "#teddyReasons .teddy-card.revealed"
      ).length;

      if (allRevealed === 9) {
        const finalMessage =
          document.querySelector(".teddy-final-message");

        if (finalMessage) {
          finalMessage.classList.add("show");
          finalMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }

        addPoints(15);
      }
    }

    canvas.addEventListener("pointerdown", event => {
      if (revealed) return;

      scratching = true;
      lastX = null;
      lastY = null;

      canvas.setPointerCapture(event.pointerId);
      scratchAt(event);

      event.preventDefault();
    });

    canvas.addEventListener("pointermove", event => {
      scratchAt(event);
      event.preventDefault();
    });

    function stopScratching() {
      scratching = false;
      lastX = null;
      lastY = null;
    }

    canvas.addEventListener("pointerup", stopScratching);
    canvas.addEventListener("pointercancel", stopScratching);
    canvas.addEventListener("lostpointercapture", stopScratching);
  });
}


// ---------- LETTERS ----------

const letters = {
  happy: {
    heading: "Open when you're happy 🌞💗",
    text: `Hiiii my happiest gurllll! 🥹💗

If you're reading this while smiling, I hope you know how much I love seeing you happy.

Keep celebrating every little win, every beautiful moment and every dream that comes true. You deserve all the happiness in this world.

And whenever something wonderful happens, remember that you have a friend who will be genuinely excited for you — probably louder than you! 😂

Keep smiling, keep shining and keep being YOU.

I am always cheering for you, Bhagya. Forever your Prajna! 🫂❤️`
  },

  sad: {
    heading: "Open when you're sad 💗",
    text: `Dear Bhagya,

🥺 Hiiii gurllll!

Why sad, madam? 😂 Who allowed you to be sad without informing me?

Come on, give me one smile! Remember, you're too precious to waste your beautiful smile on a bad day. 💗

Imagine me sitting beside you and irritating you until you laugh. 🤣

Please never think that you're alone. You have someone who is always happy to listen to your stories, your problems, your random talks and even your silence.

You have made so many days of my life beautiful without even realising it.

I may not always know how to express my feelings, but you mean so much to me.

Whenever life gets difficult, remember that I'm always cheering for you.

You deserve all the happiness in this world.

Sending you the biggest virtual hug!

Now smile, Bhagya. Your personal headache, Prajna, loves you! 🫂❤️

Love you, my gurllll. 🥹💗`
  },

  miss: {
    heading: "Open when you miss me 🫂",
    text: `Hiiii gurllll!

Missing me ahhh? 😂💗

Remember our late-night conversations, our endless stories, our Chowti day, our Kumta round, our Shivamogga journey and all those silly moments that only we understand?

Sometimes I wish I could go back and live those moments one more time.

But don't worry. We still have so many memories to create.

And don't forget 2036 plan. One day, we'll sit together, open all our old memories and laugh at our younger selves.

Distance, busy schedules or anything else should never change what we have.

Until our next meeting, sending you the biggest hug!

Kadigaaa forever! 🫂💗`
  },

  laugh: {
    heading: "Open when you need a laugh 😂",
    text: `Gurllllll 😂😂

First of all, stop being so dramatic!

Suddi hele!
Enta gottade?
Hii gurllll!
Bejar happee!

How can two people have so many random conversations and still never run out of things to talk about? 😭

Our friendship is honestly a comedy show, and nobody else will ever understand our dialogues.

Thank you for being my partner in all this madness.

Never change, you crazy human!

Now smileeeee! I want to see that beautiful smile. 💗`
  }
};

function openLetter(type) {
  const letter = letters[type];
  if (!letter) return;

  document.getElementById("letterBox").classList.remove("hidden");
  document.getElementById("letterHeading").textContent = letter.heading;
  document.getElementById("letterText").textContent = letter.text;

  addPoints(3);

  document.getElementById("letterBox").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}


// ---------- MEMORY JAR ----------

const memories = [
  "Our Chowti day and one full round of Kumta! 💗",
  "Our Shivamogga KSRTC night journey! 🚌",
  "Our Thursday visits to Rayara Matha! 🙏",
  "All our late-night conversations! 🌙",
  "Our funny secret code names! 😂",
  "The day you came to help me prepare for my exam. 🥹",
  "Nine years of being each other's people! 💕",
  "Every random update we shared with each other! 📱",
  "All those moments when we laughed for no reason! 🤣",
  "The little surprises you made for me! 🎁",
  "Our endless talks about life and everything! 💬",
  "The times we made ordinary days unforgettable! ✨",
  "All the photographs that hold our memories! 📸",
  "The moments when we understood each other without explaining! 🫂",
  "Every time you made an effort to make me smile! 💝",
  "Watching each other grow through these nine years! 🌷",
  "All the plans and dreams we still want to fulfil! 🌈",
  "Our promise to read our memories together in 2036! 💌",
  "The friendship I never want to take for granted! ♾️",
  "And a million more memories still waiting for us! ❤️"
];

function randomMemory() {
  const memory =
    memories[Math.floor(Math.random() * memories.length)];

  document.getElementById("memoryText").textContent = memory;
  addPoints(2);
}


// ---------- SECRET REVEAL IN SURPRISES ----------

function revealScratch() {
  document.getElementById("scratchText").textContent =
    "SURPRISE! Bhagya, you're one of the best things that happened in my life. Nine years down, forever to go! 🥹💗";

  addPoints(5);
}


// ---------- BIRTHDAY CAKE EXPERIENCE ----------

let cakeTimer = null;
let cakeOpened = false;
let candlesBlown = false;
let cakeCut = false;
let cakePointsAdded = false;

function openCakeGift() {
  if (cakeOpened) return;

  cakeOpened = true;

  const gift = document.querySelector(".gift-box");
  const button = document.getElementById("openCakeGift");

  if (gift) gift.classList.add("opened");
  if (button) button.disabled = true;

  setTimeout(() => {
    document.getElementById("cakeGiftStage").classList.add("hidden");
    document.getElementById("cakeRevealStage").classList.remove("hidden");

    document.getElementById("cakeMessage").textContent =
      "SURPRIIIIISE! A cake made just for you, Bhagya! 🎂💗";

    launchCakeConfetti(65);
    playBirthdayPop();
  }, 850);
}

function startCake() {
  if (!cakeOpened || candlesBlown) return;

  clearInterval(cakeTimer);

  const button = document.getElementById("countdownButton");
  if (button) button.disabled = true;

  let count = 5;

  document.getElementById("countdown").textContent = count;

  document.getElementById("cakeMessage").textContent =
    "Close your eyes and think of your biggest wish! ✨";

  cakeTimer = setInterval(() => {
    count--;

    document.getElementById("countdown").textContent =
      count > 0 ? count : "🌬️";

    if (count <= 0) {
      clearInterval(cakeTimer);
      blowCandles();
    }
  }, 1000);
}

function blowCandles() {
  if (candlesBlown || !cakeOpened) return;

  clearInterval(cakeTimer);
  candlesBlown = true;

  document.querySelectorAll("#cakeCandles .candle").forEach(candle => {
    candle.classList.add("blown");
  });

  document.getElementById("countdown").textContent = "🎉";

  document.getElementById("cakeMessage").textContent =
    "YAYYYYY! Happy Birthday, Bhagya! May every wish come true! 🎂💗";

  document.getElementById("applauseMessage").classList.remove("hidden");
  document.getElementById("cakeCutStage").classList.remove("hidden");

  const button = document.getElementById("countdownButton");
  if (button) button.textContent = "Candles blown! 💗";

  if (!cakePointsAdded) {
    addPoints(20);
    cakePointsAdded = true;
  }

  launchCakeConfetti(90);
  playApplause();

  setTimeout(() => {
    document.getElementById("cakeCutStage").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 350);
}

function launchCakeConfetti(amount = 45) {
  const layer = document.getElementById("cakeConfetti");
  if (!layer) return;

  const pieces = ["🎉", "🎊", "💗", "✨", "🌸", "🦋", "⭐"];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");

    piece.className = "cake-confetti-piece";
    piece.textContent =
      pieces[Math.floor(Math.random() * pieces.length)];

    piece.style.left = Math.random() * 100 + "%";
    piece.style.animationDelay = Math.random() * 1.2 + "s";
    piece.style.fontSize = (16 + Math.random() * 20) + "px";

    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

function playBirthdayPop() {
  playToneSequence([660, 880, 1046], 0.12);
}

function playToneSequence(frequencies, duration) {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  try {
    const audio = new AudioContextClass();

    frequencies.forEach((frequency, index) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.frequency.value = frequency;
      oscillator.type = "sine";

      gain.gain.setValueAtTime(
        0.0001,
        audio.currentTime + index * duration
      );

      gain.gain.exponentialRampToValueAtTime(
        0.12,
        audio.currentTime + index * duration + 0.02
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + index * duration + duration
      );

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.start(audio.currentTime + index * duration);
      oscillator.stop(
        audio.currentTime + index * duration + duration
      );
    });

    setTimeout(
      () => audio.close(),
      frequencies.length * duration * 1000 + 300
    );

  } catch (error) {
    // Sound is optional.
  }
}

function playApplause() {
  playToneSequence([784, 988, 1175, 988, 1318], 0.16);
}


// ---------- CAKE CUTTING KNIFE ----------

function setupCakeKnife() {
  const knife = document.getElementById("cakeKnife");
  const board = document.getElementById("cuttingBoard");

  if (!knife || !board || knife.dataset.ready) return;

  knife.dataset.ready = "true";

  let dragging = false;
  let startX = 0;
  let moved = 0;

  knife.addEventListener("pointerdown", event => {
    if (cakeCut) return;

    dragging = true;
    moved = 0;

    const rect = board.getBoundingClientRect();
    startX = event.clientX - rect.left;

    knife.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  knife.addEventListener("pointermove", event => {
    if (!dragging || cakeCut) return;

    const rect = board.getBoundingClientRect();

    const x = Math.max(
      0,
      Math.min(rect.width - 85, event.clientX - rect.left - 35)
    );

    const y = Math.max(
      0,
      Math.min(rect.height - 55, event.clientY - rect.top - 25)
    );

    knife.style.left = x + "px";
    knife.style.top = y + "px";

    moved = Math.max(
      moved,
      Math.abs(event.clientX - (rect.left + startX))
    );
  });

  function finishCut() {
    if (!dragging) return;

    dragging = false;

    if (moved > 90) completeCakeCut();
  }

  knife.addEventListener("pointerup", finishCut);
  knife.addEventListener("pointercancel", finishCut);

  knife.addEventListener("keydown", event => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      !cakeCut
    ) {
      completeCakeCut();
    }
  });
}

function completeCakeCut() {
  if (cakeCut) return;

  cakeCut = true;

  document.getElementById("cutCake").classList.add("sliced");
  document.getElementById("cakeKnife").style.opacity = ".35";

  document.getElementById("cutMessage").textContent =
    "YOU DID IT, BHAGYA! 🍰 First slice is yours! Happy Birthday, gurllll! 💗";

  launchCakeConfetti(55);
  playToneSequence([523, 659, 784, 1046], 0.15);

  if (!cakePointsAdded) {
    addPoints(20);
    cakePointsAdded = true;
  }
}


// ---------- START WEBSITE ----------

document.addEventListener("DOMContentLoaded", () => {
  setupCakeKnife();
  showSection("welcome");
});

if (document.readyState !== "loading") {
  setupCakeKnife();
  showSection("welcome");
}


function openFortuneCookie() {
  const cookie = document.getElementById("fortuneCookie");
  const message = document.getElementById("fortuneMessage");
  const hint = document.getElementById("fortuneHint");

  if (!cookie || !message || !hint) return;
  if (cookie.classList.contains("cracked")) return;

  cookie.classList.add("cracked");
  hint.textContent = "Your little message is opening... 💌";

  setTimeout(() => {
    cookie.classList.add("hidden");
    message.classList.remove("hidden");
    hint.textContent = "A little reminder from your Prajna ❤️";
  }, 650);
}