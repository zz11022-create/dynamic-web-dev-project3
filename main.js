
const POOLS = {
    "2xx": [200, 201, 202, 204, 206],
    "3xx": [301, 302, 304, 307, 308],
    "4xx": [400, 401, 403, 404, 405, 408, 418, 429],
    "5xx": [500, 501, 502, 503, 504, 508],
  };
  
  const RARE = {
    "2xx": [207, 208, 226],
    "3xx": [300, 305, 306],
    "4xx": [402, 406, 409, 410, 414, 415, 451],
    "5xx": [505, 506, 507, 510, 511],
  };
  
  const DEFAULT_WEIGHTS = [
    { key: "2xx", w: 40 },
    { key: "3xx", w: 15 },
    { key: "4xx", w: 30 },
    { key: "5xx", w: 15 },
  ];
  
  const dogImg = document.getElementById("dogImg");
  const skeleton = document.getElementById("skeleton");
  const codeBadge = document.getElementById("codeBadge");
  
  const dogName = document.getElementById("dogName");
  const dogGroup = document.getElementById("dogGroup");
  const dogPronouns = document.getElementById("dogPronouns");
  const dogBreed = document.getElementById("dogBreed");
  const dogPersonality = document.getElementById("dogPersonality");
  const dogCatchphrase = document.getElementById("dogCatchphrase");
  const dogSkill = document.getElementById("dogSkill");
  const dogTreat = document.getElementById("dogTreat");
  const dogNote = document.getElementById("dogNote");
  
  const generateBtn = document.getElementById("generateBtn");
  const againBtn = document.getElementById("againBtn");
  const saveBtn = document.getElementById("saveBtn");
  const shareBtn = document.getElementById("shareBtn");
  
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  
  const rareToggle = document.getElementById("rareToggle");
  const tabs = Array.from(document.querySelectorAll(".tab"));
  
  const favList = document.getElementById("favList");
  const clearFavBtn = document.getElementById("clearFavBtn");
  
  let filter = "all";
  let history = [];
  let historyIndex = -1;
  
  let favorites = loadFavorites();
  
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  function weightedPick(items) {
    const total = items.reduce((acc, it) => acc + it.w, 0);
    let r = Math.random() * total;
    for (const it of items) {
      r -= it.w;
      if (r <= 0) return it.key;
    }
    return items[items.length - 1].key;
  }
  
  function groupFromCode(code) {
    const s = String(code);
    if (s.startsWith("2")) return "2xx";
    if (s.startsWith("3")) return "3xx";
    if (s.startsWith("4")) return "4xx";
    return "5xx";
  }
  
  function codePoolForFilter() {
    const useRare = rareToggle.checked;
  
    const mergePool = (k) => {
      const base = POOLS[k].slice();
      if (useRare) base.push(...(RARE[k] || []));
      return base;
    };
  
    if (filter === "all") {
      return {
        weights: DEFAULT_WEIGHTS,
        pools: {
          "2xx": mergePool("2xx"),
          "3xx": mergePool("3xx"),
          "4xx": mergePool("4xx"),
          "5xx": mergePool("5xx"),
        },
      };
    }
  
    return {
      weights: [{ key: filter, w: 100 }],
      pools: { [filter]: mergePool(filter) },
    };
  }
  
  function pickRandomCode() {
    const { weights, pools } = codePoolForFilter();
    const group = weightedPick(weights);
    const arr = pools[group];
    return arr[randInt(0, arr.length - 1)];
  }
  
  function makeImageUrl(code, ext = "jpg") {
    return `https://http.dog/${code}.${ext}`;
  }
  
  function setLoading(isLoading) {
    if (isLoading) {
      skeleton.style.display = "grid";
      dogImg.style.display = "none";
      generateBtn.disabled = true;
      againBtn.disabled = true;
      saveBtn.disabled = true;
      shareBtn.disabled = true;
    } else {
      skeleton.style.display = "none";
      dogImg.style.display = "block";
      generateBtn.disabled = false;
      againBtn.disabled = false;
      saveBtn.disabled = false;
      shareBtn.disabled = false;
    }
  }
  
  const NAME_FIRST = ["Mochi", "Pudding", "Boba", "Peach", "Luna", "Mimi", "Coco", "Nini", "Taro", "Tofu", "Pinku", "Yuzu"];
  const NAME_LAST = ["Paw", "Bean", "Snout", "Wiggles", "Sprinkles", "Buttons", "Noodles", "Cupcake", "Biscuit", "Dumpling"];
  
  const TREATS = ["strawberry cookie", "milk foam", "honey toast", "blueberry muffin", "salmon bite", "marshmallow", "peanut butter", "cheese cube", "apple slice"];
  const BREEDS = {
    "2xx": ["Sunny Retriever", "Goodest Corgi", "Success Shiba", "Helpful Poodle"],
    "3xx": ["Redirect Husky", "Shortcut Beagle", "Navigator Spaniel", "Wander Pug"],
    "4xx": ["Boundary Corgi", "Security Shepherd", "Sassy Shiba", "Rulekeeper Terrier"],
    "5xx": ["Overworked Akita", "Server Saint Bernard", "Brave Bulldog", "Tired but Trying Maltese"],
  };
  
  const PERSONALITY = {
    "2xx": ["gentle", "reliable", "sparkly", "supportive", "optimistic"],
    "3xx": ["curious", "fast", "social", "playful", "always guiding"],
    "4xx": ["sassy", "protective", "principled", "independent", "needs clarity"],
    "5xx": ["soft", "sleepy", "responsible", "sensitive", "still trying"],
  };
  
  const CATCHPHRASE = {
    "2xx": ["All good!", "We did it!", "You got this!", "Success snack time!"],
    "3xx": ["This way—follow me!", "Oops, rerouting!", "Try this door!", "Shortcut unlocked!"],
    "4xx": ["Who are you?", "Nope—show your pass.", "That’s not allowed!", "Please check your request."],
    "5xx": ["I’m doing my best…", "Give me a moment…", "Tiny break, then we try again.", "Sending hugs, not errors."],
  };
  
  const SKILLS = {
    "2xx": ["delivers results", "makes things smooth", "high-five expert", "instant comfort mode"],
    "3xx": ["finds shortcuts", "guides lost humans", "map-reading wizard", "door-to-door helper"],
    "4xx": ["sets boundaries", "guards the gate", "detects nonsense", "keeps rules adorable"],
    "5xx": ["keeps trying", "protects the system", "recovers gracefully", "turns chaos into calm"],
  };
  
  function explainStatus(code) {
    const group = groupFromCode(code);
    const special = {
      200: "Everything is OK! This pup is the ‘good news’ messenger ✨",
      201: "Created! This pup loves making new things from scratch 🧁",
      204: "No content… but still polite. Quiet pup energy 🤫",
      301: "Moved permanently. This pup already packed its tiny suitcase 🧳",
      302: "Found (temporarily)! This pup loves quick detours 🌀",
      304: "Not modified. This pup refuses unnecessary drama 😌",
      400: "Bad request. This pup needs clearer instructions 📝",
      401: "Unauthorized. This pup wants an ID badge first 🪪",
      403: "Forbidden. This pup is protecting a secret cookie jar 🍪",
      404: "Not found… but it found YOU 🥺",
      405: "Method not allowed. This pup prefers a different approach 💡",
      418: "I’m a teapot. This pup makes tiny tea and big jokes 🫖",
      429: "Too many requests. This pup says ‘slow down, bestie’ 🧘",
      500: "Server error. This pup is tired but still loyal 💗",
      502: "Bad gateway. This pup got stuck between two doors 🚪🚪",
      503: "Service unavailable. This pup is taking a nap—back soon 😴",
      504: "Gateway timeout. This pup waited… and waited… ⏳",
    };
    if (special[code]) return special[code];
  
    const general = {
      "2xx": "Success! This pup is calm, warm, and super dependable 🌼",
      "3xx": "Redirect! This pup loves leading you to the right place 🧭",
      "4xx": "Client-side issue. This pup sets boundaries and asks for clarity 🛑",
      "5xx": "Server-side issue. This pup needs support—but won’t give up 🧸",
    };
    return general[group];
  }
  
  function makeProfile(code) {
    const group = groupFromCode(code);
  
    const name = `${pick(NAME_FIRST)} ${pick(NAME_LAST)}`;
    const breed = pick(BREEDS[group]);
    const personality = shuffle(PERSONALITY[group]).slice(0, 3).join(" • ");
    const catchphrase = pick(CATCHPHRASE[group]);
    const skill = shuffle(SKILLS[group]).slice(0, 2).join(" + ");
    const treat = pick(TREATS);
  
    const pronouns = randomPronouns();
    const note = explainStatus(code);
  
    return {
      id: `${code}-${Date.now()}`,
      code,
      group,
      name,
      breed,
      personality,
      catchphrase,
      skill,
      treat,
      pronouns,
    };
  }
  
  function randomPronouns() {
    const options = ["HE/HIM", "SHE/HER", "THEY/THEM"];
    return pick(options);
  }
  
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  
  function setTabActive(targetFilter) {
    tabs.forEach((t) => {
      const is = t.dataset.filter === targetFilter;
      t.classList.toggle("is-active", is);
      t.setAttribute("aria-selected", is ? "true" : "false");
    });
  }
  
  function updateNavButtons() {
    prevBtn.disabled = historyIndex <= 0;
    nextBtn.disabled = historyIndex < 0 || historyIndex >= history.length - 1;
  }
  
  function updateUI(item) {
    if (!item) return;
  
    codeBadge.textContent = String(item.code);
    dogName.textContent = item.name;
    dogGroup.textContent = item.group.toUpperCase();
    dogPronouns.textContent = item.pronouns;
    dogBreed.textContent = item.breed;
    dogPersonality.textContent = item.personality;
    dogCatchphrase.textContent = `“${item.catchphrase}”`;
    dogSkill.textContent = item.skill;
    dogTreat.textContent = item.treat;
    dogNote.textContent = explainStatus(item.code);
  
    againBtn.disabled = false;
    saveBtn.disabled = false;
    shareBtn.disabled = false;
  
    updateNavButtons();
  }
  
  async function loadDogImage(code) {
    return new Promise((resolve, reject) => {
      const tryUrl = (url, fallbackUrl = null) => {
        dogImg.onload = () => resolve(url);
        dogImg.onerror = () => {
          if (fallbackUrl) {
            dogImg.src = fallbackUrl;
            dogImg.onerror = () => reject(new Error("Image failed to load"));
          } else {
            reject(new Error("Image failed to load"));
          }
        };
        dogImg.src = url;
      };
  
      tryUrl(makeImageUrl(code, "jpg"), makeImageUrl(code, "png"));
    });
  }
  
  async function generateDog({ pushHistory = true } = {}) {
    const code = pickRandomCode();
    const profile = makeProfile(code);
  
    setLoading(true);
  
    try {
      await loadDogImage(code);
  
      setLoading(false);
  
      if (pushHistory) {
        if (historyIndex < history.length - 1) {
          history = history.slice(0, historyIndex + 1);
        }
        history.push(profile);
        historyIndex = history.length - 1;
      }
  
      updateUI(profile);
    } catch (err) {
      setLoading(false);
      generateDog({ pushHistory });
    }
  }
  
  function showFromHistory(idx) {
    if (idx < 0 || idx >= history.length) return;
    historyIndex = idx;
    const item = history[historyIndex];
  
    setLoading(true);
    loadDogImage(item.code)
      .then(() => {
        setLoading(false);
        updateUI(item);
      })
      .catch(() => {
        setLoading(false);
        updateUI(item);
      });
  }
  
  const FAV_KEY = "httpdog_favorites_v1";
  
  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      return [];
    }
  }
  
  function saveFavorites() {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }
  
  function isFavorited(code) {
    return favorites.some((f) => f.code === code);
  }
  
  function renderFavorites() {
    favList.innerHTML = "";
  
    if (favorites.length === 0) {
      const div = document.createElement("div");
      div.className = "fav-empty";
      div.textContent = "No favorites yet. Save a pup 💗";
      favList.appendChild(div);
      return;
    }
  
    favorites.slice().reverse().forEach((f) => {
      const btn = document.createElement("button");
      btn.className = "fav-item";
      btn.type = "button";
      btn.title = `Open ${f.code}`;
  
      const img = document.createElement("img");
      img.src = makeImageUrl(f.code, "jpg");
      img.alt = `Favorite dog ${f.code}`;
      img.onerror = () => (img.src = makeImageUrl(f.code, "png"));
  
      const meta = document.createElement("div");
      meta.className = "fav-meta";
      meta.innerHTML = `
        <span class="fav-name">${escapeHtml(f.name.split(" ")[0])}</span>
        <span class="fav-code">${f.code}</span>
      `;
  
      btn.appendChild(img);
      btn.appendChild(meta);
  
      btn.addEventListener("click", () => {
        const idx = history.findIndex((h) => h.code === f.code);
        if (idx !== -1) {
          showFromHistory(idx);
        } else {
          
          const temp = makeProfile(f.code);
          temp.name = f.name;
          temp.pronouns = f.pronouns || temp.pronouns;
          temp.breed = f.breed || temp.breed;
          temp.personality = f.personality || temp.personality;
          temp.catchphrase = f.catchphrase || temp.catchphrase;
          temp.skill = f.skill || temp.skill;
          temp.treat = f.treat || temp.treat;
  
          setLoading(true);
          loadDogImage(temp.code)
            .then(() => {
              setLoading(false);
              updateUI(temp);
            })
            .catch(() => {
              setLoading(false);
              updateUI(temp);
            });
        }
      });
  
      favList.appendChild(btn);
    });
  }
  
  function addCurrentToFavorites() {
    if (historyIndex < 0) return;
    const item = history[historyIndex];
    if (isFavorited(item.code)) return;
  
    favorites.push({
      code: item.code,
      name: item.name,
      pronouns: item.pronouns,
      breed: item.breed,
      personality: item.personality,
      catchphrase: item.catchphrase,
      skill: item.skill,
      treat: item.treat,
    });
  
    saveFavorites();
    renderFavorites();
  }
  
  function clearFavorites() {
    favorites = [];
    saveFavorites();
    renderFavorites();
  }
  
  async function shareCurrent() {
    if (historyIndex < 0) return;
    const item = history[historyIndex];
    const urlJpg = makeImageUrl(item.code, "jpg");
    const urlPng = makeImageUrl(item.code, "png");
  
    const text =
      `I adopted ${item.name} (${item.code}) 🐶\n` +
      `Group: ${item.group}\n` +
      `Adoption Note: ${explainStatus(item.code)}\n` +
      `Image: ${urlJpg} (or ${urlPng})`;
  
    try {
      await navigator.clipboard.writeText(text);
      flashButton(shareBtn, "Copied! ✅", 900);
    } catch {
      window.prompt("Copy this:", text);
    }
  }
  
  function flashButton(btn, label, ms = 800) {
    const old = btn.textContent;
    btn.textContent = label;
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = old;
      btn.disabled = false;
    }, ms);
  }
  
  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
  

  generateBtn.addEventListener("click", () => generateDog({ pushHistory: true }));
  againBtn.addEventListener("click", () => generateDog({ pushHistory: true }));
  
  prevBtn.addEventListener("click", () => showFromHistory(historyIndex - 1));
  nextBtn.addEventListener("click", () => showFromHistory(historyIndex + 1));
  
  saveBtn.addEventListener("click", () => addCurrentToFavorites());
  shareBtn.addEventListener("click", () => shareCurrent());
  
  clearFavBtn.addEventListener("click", () => clearFavorites());
  
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      filter = t.dataset.filter;
      setTabActive(filter);
      generateDog({ pushHistory: true });
    });
  });
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      if (!prevBtn.disabled) showFromHistory(historyIndex - 1);
    }
    if (e.key === "ArrowRight") {
      if (!nextBtn.disabled) showFromHistory(historyIndex + 1);
    }
  });
  

  setTabActive(filter);
  renderFavorites();
  
  generateDog({ pushHistory: true });
  
