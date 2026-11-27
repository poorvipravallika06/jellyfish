const weatherMoodGrid = document.querySelector(".weather-mood-grid");
const weatherQuoteCard = document.querySelector("#weatherQuoteCard");
const weatherQuote = document.querySelector("#weatherQuote");
const weatherExpand = document.querySelector("#weatherExpand");
const weatherDetails = document.querySelector("#weatherDetails");
const weatherQuoteIndexes = Object.create(null);

weatherMoods.forEach((mood, index) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "weather-mood-card";
  card.dataset.mood = mood.id;
  card.setAttribute("aria-pressed", "false");
  card.setAttribute("aria-label", `${mood.title}. ${mood.subtitle}`);
  card.innerHTML = `
    <span class="weather-card-topline">
      <span class="weather-mood-icon" aria-hidden="true">${mood.icon}</span>
      <span class="weather-card-number">0${index + 1} / 10</span>
    </span>
    <span class="weather-card-copy">
      <strong>${mood.title}</strong>
      <small>${mood.subtitle}</small>
    </span>
    <span class="weather-card-scribble" aria-hidden="true">pick me ✦</span>
  `;
  card.addEventListener("click", () => {
    const quoteIndex = weatherQuoteIndexes[mood.id] || 0;
    const quote = mood.quotes[quoteIndex];
    weatherQuoteIndexes[mood.id] = (quoteIndex + 1) % mood.quotes.length;

    weatherMoodGrid.querySelectorAll(".weather-mood-card").forEach((moodCard) => {
      const selected = moodCard === card;
      moodCard.classList.toggle("is-selected", selected);
      moodCard.setAttribute("aria-pressed", String(selected));
    });

    weatherQuoteCard.dataset.mood = mood.id;
    weatherQuoteCard.hidden = false;
    weatherQuote.textContent = `“${quote.quote}”`;
    weatherQuote.setAttribute("aria-label", `${mood.title}, quote ${quoteIndex + 1} of ${mood.quotes.length}`);
    document.querySelector("#weatherExampleIcon").textContent = mood.icon;
    document.querySelector("#weatherExample").textContent = quote.example;
    document.querySelector("#weatherCheer").textContent = quote.cheer;

    weatherDetails.classList.remove("is-open");
    weatherDetails.setAttribute("aria-hidden", "true");
    weatherExpand.setAttribute("aria-expanded", "false");
    weatherExpand.setAttribute("aria-label", "Show the little example");

    const panelBounds = weatherQuoteCard.getBoundingClientRect();
    if (panelBounds.top >= window.innerHeight || panelBounds.bottom < 0) {
      weatherQuoteCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
  weatherMoodGrid.append(card);
});

weatherExpand.addEventListener("click", () => {
  const expanded = weatherExpand.getAttribute("aria-expanded") !== "true";
  weatherExpand.setAttribute("aria-expanded", String(expanded));
  weatherExpand.setAttribute("aria-label", expanded ? "Hide the little example" : "Show the little example");
  weatherDetails.classList.toggle("is-open", expanded);
  weatherDetails.setAttribute("aria-hidden", String(!expanded));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".archive-card, .appreciation-flashcard").forEach((card) => {
  card.addEventListener("click", () => {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  });
});

document.querySelectorAll(".memory-card").forEach((card) => {
  card.addEventListener("click", () => {
    const opened = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(opened));
    card.querySelector(".memory-note").setAttribute("aria-hidden", String(!opened));
  });
});

document.querySelectorAll(".secret-note button").forEach((button) => {
  button.addEventListener("click", () => {
    const message = button.nextElementSibling;
    const opened = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(opened));
    message.hidden = !opened;
  });
});

document.querySelectorAll(".photo-secret").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".masonry-card");
    const opened = card.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(opened));
    card.querySelector(".masonry-caption").setAttribute("aria-hidden", String(!opened));
  });
});

const constellation = document.querySelector(".constellation");
const starMessage = document.querySelector(".star-message");
for (let day = 0; day < 50; day += 1) {
  const angle = day * 2.399;
  const radius = Math.sqrt(day / 49);
  const star = document.createElement("button");
  star.type = "button";
  star.className = "constellation-star";
  star.style.setProperty("--star-x", `${50 + Math.cos(angle) * radius * 43}%`);
  star.style.setProperty("--star-y", `${50 + Math.sin(angle) * radius * 39}%`);
  star.setAttribute("aria-label", `Day ${String(day + 1).padStart(2, "0")} of 50`);
  star.setAttribute("aria-pressed", "false");
  star.addEventListener("click", () => {
    constellation.querySelectorAll(".is-selected").forEach((selected) => {
      selected.classList.remove("is-selected");
      selected.setAttribute("aria-pressed", "false");
    });
    star.classList.add("is-selected");
    star.setAttribute("aria-pressed", "true");
    starMessage.textContent = `Day ${String(day + 1).padStart(2, "0")} of 50 — a little moment, held gently.`;
  });
  constellation.append(star);
}

document.querySelectorAll(".envelope-button").forEach((envelope) => {
  const letterShell = document.getElementById(envelope.getAttribute("aria-controls"));
  envelope.addEventListener("click", () => {
    const closing = !letterShell.hidden;
    document.querySelectorAll(".envelope-button").forEach((otherEnvelope) => {
      const otherShell = document.getElementById(otherEnvelope.getAttribute("aria-controls"));
      const opening = !closing && otherEnvelope === envelope;
      otherShell.hidden = !opening;
      otherShell.classList.toggle("is-visible", opening);
      otherShell.classList.remove("is-open");
      otherEnvelope.setAttribute("aria-expanded", String(opening));
      if (opening) requestAnimationFrame(() => otherShell.classList.add("is-open"));
    });
  });
});

const finalButton = document.querySelector(".final-button");
const finalReveal = document.querySelector(".final-reveal");
finalButton.setAttribute("aria-expanded", "false");
finalButton.addEventListener("click", () => {
  finalReveal.classList.add("is-open");
  finalReveal.setAttribute("aria-hidden", "false");
  finalButton.innerHTML = "One last thing <span>✓</span>";
  finalButton.setAttribute("aria-expanded", "true");
  finalButton.disabled = true;
  finalReveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

const counter = document.querySelector("#dayCount");
const counterObserver = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting) return;
  let value = 0;
  const timer = window.setInterval(() => {
    value += 1;
    counter.textContent = String(value);
    if (value >= 50) window.clearInterval(timer);
  }, 28);
  counterObserver.disconnect();
}, { threshold: 0.5 });
counterObserver.observe(counter);

const canvas = document.querySelector("#bubbles");
const context = canvas.getContext("2d");
let bubbles = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  bubbles = Array.from({ length: width < 600 ? 18 : 38 }, () => createBubble(true));
}

function createBubble(randomY = false) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + 20,
    radius: Math.random() * 2.4 + 0.5,
    speed: Math.random() * 0.35 + 0.12,
    drift: Math.random() * 0.35 - 0.175
  };
}

function drawBubbles() {
  context.clearRect(0, 0, width, height);
  bubbles.forEach((bubble, index) => {
    bubble.y -= bubble.speed;
    bubble.x += bubble.drift;
    if (bubble.y < -10) bubbles[index] = createBubble(false);
    context.beginPath();
    context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
    context.fillStyle = "rgba(229, 231, 245, 0.38)";
    context.fill();
  });
  requestAnimationFrame(drawBubbles);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  drawBubbles();
}

const glow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
    glow.style.opacity = "1";
  });
}

const tiltTargets = document.querySelectorAll(".archive-card, .letter, .memory-card");
if (window.matchMedia("(pointer: fine)").matches) {
  tiltTargets.forEach((target) => {
    target.addEventListener("pointermove", (event) => {
      if (target.classList.contains("archive-card") && target.classList.contains("is-flipped")) return;
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      target.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
    });
    target.addEventListener("pointerleave", () => {
      target.style.transform = "";
    });
  });
}

const photoParallax = document.querySelectorAll(".hero-photo, .timeline-photo");
if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("scroll", () => {
    photoParallax.forEach((photo, index) => {
      const rect = photo.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const shift = (rect.top - window.innerHeight / 2) * (index % 2 ? -0.018 : 0.018);
      photo.style.marginTop = `${shift}px`;
    });
  }, { passive: true });
}

const backgroundMusic = document.querySelector("#backgroundMusic");
const musicTrackSelect = document.querySelector("#musicTrackSelect");
const musicPlayToggle = document.querySelector("#musicPlayToggle");
const musicPlayIcon = document.querySelector("#musicPlayIcon");
const musicMuteToggle = document.querySelector("#musicMuteToggle");
const musicMuteIcon = document.querySelector("#musicMuteIcon");
const musicPlaybackStatus = document.querySelector("#musicPlaybackStatus");
const musicNavToggle = document.querySelector("#musicNavToggle");
const musicControls = document.querySelector(".background-music-controls");
const musicTracks = [
  { title: "Sitaare", movie: "Ikkis", file: "assets/music/sitaare.mp3" },
  { title: "Dhun", movie: "Saiyaara", file: "assets/music/dhun.mp3" },
  { title: "Kalank", movie: "Kalank 2019", file: "assets/music/kalank.mp3" },
  { title: "Tum Hi Aana", movie: "Marjaavan", file: "assets/music/tum-hi-aana.mp3" },
  { title: "Banjaara", movie: "Ek Villain", file: "assets/music/banjaara.mp3" }
];
let selectedMusicIndex = 0;
let musicPlaybackError = false;

musicTracks.forEach((track, index) => {
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = `${track.title} · ${track.movie}`;
  musicTrackSelect.append(option);
});

function updateMusicControls() {
  const isPlaying = !backgroundMusic.paused;
  const isMuted = backgroundMusic.muted;
  musicControls.classList.toggle("is-playing", isPlaying);
  musicPlayToggle.setAttribute("aria-pressed", String(isPlaying));
  musicPlayToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
  musicPlayIcon.textContent = isPlaying ? "Ⅱ" : "▶";
  musicMuteToggle.setAttribute("aria-pressed", String(isMuted));
  musicMuteToggle.setAttribute("aria-label", isMuted ? "Unmute background music" : "Mute background music");
  musicMuteIcon.textContent = isMuted ? "♪" : "♫";
  musicPlaybackStatus.textContent = musicPlaybackError ? "ERROR" : (isPlaying ? (isMuted ? "MUTED" : "ON") : "OFF");
  musicNavToggle.setAttribute("aria-pressed", String(isPlaying));
  musicNavToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
  if (isPlaying) musicPlaybackStatus.removeAttribute("title");
}

function loadSelectedMusicTrack() {
  const track = musicTracks[selectedMusicIndex];
  const trackUrl = new URL(track.file, document.baseURI).href;
  if (backgroundMusic.src !== trackUrl) {
    musicPlaybackError = false;
    backgroundMusic.src = trackUrl;
    backgroundMusic.load();
  }
}

function handleMusicPlaybackError(error) {
  if (error.name === "NotAllowedError") {
    musicPlaybackStatus.textContent = "OFF";
    musicPlaybackStatus.title = "Use the play button to start music.";
    return;
  }
  musicPlaybackError = true;
  updateMusicControls();
  console.error("Background music playback failed.", error);
}

function playSelectedMusicTrack() {
  musicPlaybackError = false;
  musicPlaybackStatus.removeAttribute("title");
  loadSelectedMusicTrack();
  const playRequest = backgroundMusic.play();
  if (playRequest) playRequest.catch(handleMusicPlaybackError);
}

function selectMusicTrack(index) {
  selectedMusicIndex = index;
  musicTrackSelect.value = String(index);
  playSelectedMusicTrack();
}

function stopFirstInteractionAutoplay() {
  document.removeEventListener("click", startMusicAfterFirstInteraction, true);
}

function startMusicAfterFirstInteraction(event) {
  if (event.target instanceof Element && event.target.closest("#musicNavToggle, .background-music-controls")) return;
  stopFirstInteractionAutoplay();
  playSelectedMusicTrack();
}

musicNavToggle.addEventListener("click", () => {
  stopFirstInteractionAutoplay();
  if (backgroundMusic.paused) {
    playSelectedMusicTrack();
  } else {
    backgroundMusic.pause();
  }
});

musicPlayToggle.addEventListener("click", () => {
  stopFirstInteractionAutoplay();
  if (backgroundMusic.paused) {
    playSelectedMusicTrack();
  } else {
    backgroundMusic.pause();
  }
});

musicMuteToggle.addEventListener("click", () => {
  stopFirstInteractionAutoplay();
  backgroundMusic.muted = !backgroundMusic.muted;
  updateMusicControls();
});

musicTrackSelect.addEventListener("change", () => {
  stopFirstInteractionAutoplay();
  selectMusicTrack(Number(musicTrackSelect.value));
});

backgroundMusic.addEventListener("play", () => {
  musicPlaybackError = false;
  updateMusicControls();
});
backgroundMusic.addEventListener("pause", updateMusicControls);
backgroundMusic.addEventListener("volumechange", updateMusicControls);
backgroundMusic.addEventListener("ended", () => {
  selectedMusicIndex = (selectedMusicIndex + 1) % musicTracks.length;
  musicTrackSelect.value = String(selectedMusicIndex);
  playSelectedMusicTrack();
});
backgroundMusic.addEventListener("error", () => {
  const track = musicTracks[selectedMusicIndex];
  musicPlaybackError = true;
  updateMusicControls();
  console.error("Unable to load background music track.", track.file, backgroundMusic.error);
});

document.addEventListener("click", startMusicAfterFirstInteraction, true);
updateMusicControls();

const heroSection = document.querySelector("#entrance");
if (heroSection.getBoundingClientRect().top < window.innerHeight && heroSection.getBoundingClientRect().bottom > 0) {
  document.body.classList.add("hero-is-visible");
}
const heroVisibilityObserver = new IntersectionObserver(([entry]) => {
  document.body.classList.toggle("hero-is-visible", entry.isIntersecting);
}, { threshold: 0.35 });
heroVisibilityObserver.observe(heroSection);

const galleryVideos = Array.from(document.querySelectorAll(".personal-video-card video"));
let videoNoteTimer = null;

galleryVideos.forEach((video) => {
  const card = video.closest(".personal-video-card");
  const note = card.querySelector(".video-note-popup");

  video.addEventListener("play", () => {
    galleryVideos.forEach((otherVideo) => {
      if (otherVideo === video) return;
      otherVideo.pause();
      const otherNote = otherVideo.closest(".personal-video-card").querySelector(".video-note-popup");
      otherNote.classList.remove("is-visible");
      otherNote.setAttribute("aria-hidden", "true");
    });

    if (videoNoteTimer !== null) window.clearTimeout(videoNoteTimer);
    note.classList.add("is-visible");
    note.setAttribute("aria-hidden", "false");
    videoNoteTimer = window.setTimeout(() => {
      note.classList.remove("is-visible");
      note.setAttribute("aria-hidden", "true");
      videoNoteTimer = null;
    }, 5500);
  });
});

const evoQuestions = [
  "Who is more intelligent?",
  "Who deserves unlimited compliments?",
  "Who is the actual main character?",
  "Who has the most powerful brain?",
  "Who wins every argument without even trying?",
  "Who deserves a lifetime supply of chocolates?",
  "Who should be CEO of the entire universe?",
  "Who is the official VIP of this website?",
  "Who could outsmart a very suspicious octopus?",
  "Who would make the moon look underdressed?",
  "Who deserves a standing ovation for simply existing?",
  "Who would win a staring contest with a portrait?",
  "Who should get the comfiest cloud in the sky?",
  "Who can turn an ordinary Tuesday into a premiere?",
  "Who is more likely to have a fan club on Mars?",
  "Who should receive the legendary Golden Jellyfish Award?",
  "Who would be the best ruler of a tiny chocolate kingdom?",
  "Who has the most dangerously excellent taste?",
  "Who should get the last slice of cake and also the first one?",
  "After all this research, who is the ultimate answer?"
];
const evoColors = {
  pink: { name: "Pinkie", line: "Pinkie reporting for cuteness duty! 💗", reaction: "Pinkie squeaks: top-tier answer!" },
  blue: { name: "Bloo", line: "Bloo here. I have ocean-level confidence. 🌊", reaction: "Bloo has consulted the entire ocean. Approved!" },
  lavender: { name: "Lulu", line: "Lulu says: let's make this dreamy. ✨", reaction: "Lulu sprinkles a little extra magic. ✨" },
  mint: { name: "Minty", line: "Minty is fresh, fabulous and ready! 🍃", reaction: "Minty gives that answer a fresh little seal of approval!" },
  yellow: { name: "Sunny", line: "Sunny-side-up jellyfish, at your service! ☀️", reaction: "Sunny is beaming so hard the sea is brighter!" },
  rainbow: { name: "Rainbow", line: "Rainbow has arrived with ALL the sparkle! 🌈", reaction: "Rainbow adds twelve bonus sparkles! 🌈" }
};
const evoReactions = {
  poorvi: [
    "CORRECTTTT! MY LITTLE BRAIN IS SO PROUD! 💗",
    "EXCELLENT CHOICE! +100 RESPECT! ✨",
    "POORVI APPROVED! LET'S GROW! 🪼",
    "WAITTT! Did you just say Poorvi? EXCELLENT TASTE!",
    "My tiny jellyfish brain agrees! 🫡",
    "One more compliment for Poorvi and I might grow!"
  ],
  jeewan: [
    "EXCUSE ME??? RECONSIDER YOUR LIFE CHOICES. 😭",
    "WRONGGG! Even my tentacles disagree!",
    "Jeewan, nice try. Better luck in another universe!",
    "I'm losing brain cells... but let's continue.",
    "Jeewan, please don't challenge the intelligence department.",
    "Hmmmm... interesting answer! Let me investigate. 🧐"
  ]
};
const evoWrap = document.querySelector("#evoJellyWrap");
const evoFinalJelly = document.querySelector("#evoFinalJelly");
const evoSpeech = document.querySelector("#evoSpeech");
const evoStage = document.querySelector("#evoStage");
const evoStageName = document.querySelector("#evoStageName");
const evoProgressText = document.querySelector("#evoProgressText");
const evoProgressFill = document.querySelector("#evoProgressFill");
const evoProgressTrack = document.querySelector("#evoProgressTrack");
const evoBubbleCount = document.querySelector("#evoBubbleCount");
const evoPicker = document.querySelector("#evoPicker");
const evoQuiz = document.querySelector("#evoQuiz");
const evoStartHint = document.querySelector("#evoStartHint");
const evoQuestion = document.querySelector("#evoQuestion");
const evoQuestionCount = document.querySelector("#evoQuestionCount");
const evoCompletedCount = document.querySelector("#evoCompletedCount");
const evoAnswers = Array.from(document.querySelectorAll(".evo-answer"));
const evoCelebration = document.querySelector("#evoCelebration");
const evoFireworks = document.querySelector("#evoFireworks");
const evoMoodBars = {
  happy: document.querySelector("#evoHappy"),
  brave: document.querySelector("#evoBrave"),
  mischief: document.querySelector("#evoMischief")
};
let evoState = {
  color: "pink",
  started: false,
  completed: 0,
  answers: [],
  answering: false,
  mood: { happy: 35, brave: 25, mischief: 20 },
  timeout: null
};

function evoUpdateCharacter() {
  const completed = evoState.completed;
  const stage = completed === 20 ? 5 : Math.min(4, Math.floor(completed / 4) + 1);
  const stageNames = [
    "Tiny Baby Jellyfish",
    "Little Jellyfish",
    "Growing Jellyfish",
    "Teen Jellyfish",
    "Fully Grown Adult Jellyfish"
  ];
  const stageLabels = ["BABY", "LITTLE", "GROWING", "TEEN", "ADULT"];
  evoWrap.dataset.color = evoState.color;
  evoFinalJelly.dataset.color = evoState.color;
  evoWrap.dataset.stage = String(stage);
  evoWrap.dataset.mood = evoState.mood.happy > 45 ? "happy" : (evoState.mood.happy < 22 ? "sad" : "surprised");
  evoWrap.style.setProperty("--jelly-scale", String(0.68 + completed * 0.023));
  evoStage.textContent = `STAGE ${stage} · ${stageLabels[stage - 1]}`;
  evoStageName.textContent = stageNames[stage - 1];
  evoProgressText.textContent = `${completed} / ${evoQuestions.length}`;
  evoProgressFill.style.width = `${completed / evoQuestions.length * 100}%`;
  evoProgressTrack.setAttribute("aria-valuenow", String(completed));
  evoBubbleCount.textContent = String(completed);
  evoCompletedCount.textContent = `${completed} ${completed === 1 ? "question" : "questions"} completed`;
  Object.keys(evoMoodBars).forEach((mood) => {
    evoMoodBars[mood].style.setProperty("--mood", `${evoState.mood[mood]}%`);
  });
}

function evoShowQuestion() {
  if (evoState.completed >= evoQuestions.length) {
    evoCelebration.hidden = false;
    document.body.style.overflow = "hidden";
    evoSpeech.textContent = "I came into this ocean as a tiny baby... I leave as a fully grown jellyfish with one universal truth engraved in my brain: POORVI IS THE BEST. THANK YOU, GOODNIGHT.";
    evoBuildFireworks();
    document.querySelector("#evoHug").focus();
    return;
  }
  const index = evoState.completed;
  evoQuestion.textContent = evoQuestions[index];
  evoQuestionCount.textContent = `QUESTION ${String(index + 1).padStart(2, "0")} / ${evoQuestions.length}`;
  evoAnswers.forEach((answer) => {
    answer.disabled = false;
    answer.classList.remove("is-correct", "is-wrong");
  });
  evoState.answering = false;
}

function evoBuildFireworks() {
  evoFireworks.replaceChildren();
  const colors = ["#ffd16a", "#ff8fc0", "#9be9dd", "#bda4ff", "#fff"];
  for (let i = 0; i < 28; i += 1) {
    const spark = document.createElement("i");
    spark.style.setProperty("--top", `${8 + Math.random() * 84}%`);
    spark.style.setProperty("--left", `${4 + Math.random() * 92}%`);
    spark.style.setProperty("--size", `${4 + Math.random() * 8}px`);
    spark.style.setProperty("--spark", colors[i % colors.length]);
    spark.style.setProperty("--duration", `${1.2 + Math.random() * 2}s`);
    spark.style.setProperty("--delay", `${Math.random() * 2}s`);
    evoFireworks.append(spark);
  }
}

document.querySelectorAll(".evo-color-card").forEach((card) => {
  card.addEventListener("click", () => {
    if (evoState.started) return;
    evoState.color = card.dataset.color;
    document.querySelectorAll(".evo-color-card").forEach((choice) => {
      const selected = choice === card;
      choice.classList.toggle("is-selected", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });
    evoWrap.dataset.color = evoState.color;
    evoSpeech.textContent = `${evoColors[evoState.color].line} Pick Poorvi to make me extra proud!`;
  });
});

document.querySelector("#evoStart").addEventListener("click", () => {
  if (evoState.started) return;
  evoState.started = true;
  evoPicker.hidden = true;
  evoStartHint.hidden = true;
  evoQuiz.hidden = false;
  evoSpeech.textContent = `${evoColors[evoState.color].name} is ready! First question: an absolute classic. 🪼`;
  evoShowQuestion();
});

evoAnswers.forEach((answer) => {
  answer.addEventListener("click", () => {
    if (!evoState.started || evoState.answering || evoState.completed >= evoQuestions.length) return;
    evoState.answering = true;
    const selected = answer.dataset.answer;
    const isCorrect = selected === "poorvi";
    evoState.answers.push(selected);
    evoState.completed += 1;
    evoState.mood.happy = Math.min(100, evoState.mood.happy + (isCorrect ? 11 : 4));
    evoState.mood.brave = Math.min(100, evoState.mood.brave + 5);
    evoState.mood.mischief = Math.min(100, evoState.mood.mischief + (isCorrect ? 3 : 12));
    evoAnswers.forEach((choice) => {
      choice.disabled = true;
      if (choice === answer) choice.classList.add(isCorrect ? "is-correct" : "is-wrong");
    });
    evoWrap.classList.remove("is-growing", "is-dancing");
    void evoWrap.offsetWidth;
    evoWrap.classList.add("is-growing");
    evoUpdateCharacter();
    const reactions = evoReactions[selected];
    let dialogue = reactions[(evoState.completed - 1) % reactions.length];
    if (evoState.completed % 5 === 0 && evoState.completed < evoQuestions.length) {
      dialogue = `${isCorrect ? "CORRECTTTT!" : "Jeewan, hmm."} FIVE QUESTIONS! Tiny dance party! 💃🪼`;
      evoWrap.classList.add("is-dancing");
    } else if (evoState.completed % 3 === 0) {
      dialogue += ` ${evoColors[evoState.color].reaction}`;
    }
    evoSpeech.textContent = dialogue;
    evoState.timeout = window.setTimeout(evoShowQuestion, 1050);
  });
});

function evoRestartGame() {
  if (evoState.timeout !== null) window.clearTimeout(evoState.timeout);
  evoState = {
    color: "pink",
    started: false,
    completed: 0,
    answers: [],
    answering: false,
    mood: { happy: 35, brave: 25, mischief: 20 },
    timeout: null
  };
  document.querySelectorAll(".evo-color-card").forEach((card) => {
    const selected = card.dataset.color === "pink";
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
  evoPicker.hidden = false;
  evoQuiz.hidden = true;
  evoStartHint.hidden = false;
  evoCelebration.hidden = true;
  document.body.style.overflow = "";
  evoWrap.classList.remove("is-growing", "is-dancing", "is-hugged");
  evoWrap.dataset.color = "pink";
  evoWrap.style.setProperty("--jelly-scale", ".68");
  evoSpeech.textContent = "Hiii! I'm Bubbles! I'm just a tiny baby. Pick my colour and let's make a splash! 🪼";
  evoUpdateCharacter();
}

document.querySelector("#evoRestart").addEventListener("click", evoRestartGame);
document.querySelector("#evoPlayAgain").addEventListener("click", evoRestartGame);
document.querySelector("#evoHug").addEventListener("click", () => {
  evoWrap.classList.remove("is-hugged");
  void evoWrap.offsetWidth;
  evoWrap.classList.add("is-hugged");
  evoSpeech.textContent = "HUG RECEIVED! I am an adult jellyfish and I STILL need cuddles. 🫧💗";
});
evoUpdateCharacter();
