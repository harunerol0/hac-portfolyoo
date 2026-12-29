document.addEventListener("DOMContentLoaded", () => {
  initDhikrCounter();
  initContactForm();
  initFooterYear();
});

function initDhikrCounter() {
  const countEl = document.getElementById("dhikrCount");
  const phraseEl = document.getElementById("dhikrPhrase");
  const targetEl = document.getElementById("dhikrTarget");
  const incBtn = document.getElementById("dhikrInc");
  const decBtn = document.getElementById("dhikrDec");
  const resetBtn = document.getElementById("dhikrReset");
  const presetBtns = document.querySelectorAll(".preset-btn");

  if (!countEl || !incBtn) return;

  const STORAGE_KEY = "hac_portfolyo_dhikr_v1";
  let state = {
    phrase: "Sübhanallah",
    target: 33,
    count: 0,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.count === "number") {
      state = { ...state, ...saved };
    }
  } catch (e) {
    // localStorage erişilemezse varsayılan durum kullanılır
  }

  function render() {
    countEl.textContent = state.count;
    if (phraseEl) phraseEl.textContent = state.phrase;
    if (targetEl) targetEl.textContent = `Hedef: ${state.target}`;
    presetBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.phrase === state.phrase);
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  incBtn.addEventListener("click", () => {
    state.count += 1;
    render();
  });

  decBtn?.addEventListener("click", () => {
    if (state.count > 0) state.count -= 1;
    render();
  });

  resetBtn?.addEventListener("click", () => {
    state.count = 0;
    render();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.phrase = btn.dataset.phrase || "Zikir";
      state.target = Number(btn.dataset.target) || 33;
      state.count = 0;
      render();
    });
  });

  render();
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      statusEl.className = "status-msg error";
      statusEl.textContent = "Lütfen ad soyad, e-posta ve mesaj alanlarını doldurun.";
      return;
    }

    if (!emailRegex.test(email)) {
      statusEl.className = "status-msg error";
      statusEl.textContent = "Lütfen geçerli bir e-posta adresi girin.";
      return;
    }

    statusEl.className = "status-msg success";
    statusEl.textContent = `Teşekkürler ${name}, mesajınız başarıyla alındı.`;
    form.reset();
  });
}

function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}