/**
 * ================================================================
 * دعوة كتب كتاب عابد و شيماء
 * سكريبت التفاعلات: الشاشة الافتتاحية، الموسيقى، العد التنازلي، والتمرير التلقائي
 * ================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initIntroAndMusic();
  initCountdown();
  initRsvpForm();
  initScrollTop();
  initAutoScroll();
});

/* ================================================================
   1. الشاشة الافتتاحية وتشغيل الموسيقى (Intro & HTML5 Audio)
   ================================================================ */
function initIntroAndMusic() {
  const introEl = document.getElementById('intro-screen');
  const introPlayBtn = document.getElementById('intro-play-btn');
  const musicBtn = document.getElementById('music-toggle-btn');
  const bgMusic = document.getElementById('bg-music');

  let isMusicPlaying = false;
  let hasOpened = false;

  if (bgMusic) {
    bgMusic.volume = 0.8;
    bgMusic.loop = true;
  }

  function playMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.8;
    bgMusic.play().then(() => {
      isMusicPlaying = true;
      if (musicBtn) {
        musicBtn.classList.add('is-playing');
        musicBtn.setAttribute('aria-label', 'إيقاف الموسيقى');
        musicBtn.innerHTML = '♫';
      }
    }).catch(() => {});
  }

  function pauseMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    isMusicPlaying = false;
    if (musicBtn) {
      musicBtn.classList.remove('is-playing');
      musicBtn.setAttribute('aria-label', 'تشغيل الموسيقى');
      musicBtn.innerHTML = '♪';
    }
  }

  function toggleMusic() {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMusic();
    });
  }

  function openInvitation() {
    if (hasOpened) return;
    hasOpened = true;

    playMusic();

    finishIntro();
  }

  function finishIntro() {
    if (!introEl) return;
    introEl.classList.add('is-open');
    document.body.classList.add('invitation-open');
    document.body.style.overflow = '';

    if (typeof window.__startAutoScroll === 'function') {
      window.__startAutoScroll();
    }

    setTimeout(() => {
      introEl.style.display = 'none';
    }, 900);
  }

  if (introPlayBtn) {
    introPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openInvitation();
    });
  }

  if (introEl) {
    document.body.style.overflow = 'hidden';
  }
}


/* ================================================================
   2. العد التنازلي التفاعلي (Countdown to 26 December 2026)
   ================================================================ */
function initCountdown() {
  // تاريخ المناسبة: 26 ديسمبر 2026 الساعة 6:30 مساءً بتوقيت القاهرة
  const targetDate = new Date("2026-12-26T18:30:00+02:00").getTime();

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function update() {
    const now = Date.now();
    const distance = Math.max(0, targetDate - now);

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(minutes);
    secsEl.textContent = pad(seconds);
  }

  update();
  setInterval(update, 1000);
}

/* ================================================================
   3. نموذج تأكيد الحضور (RSVP Form) — عرض محلي فقط بدون إرسال
   ================================================================ */
function initRsvpForm() {
  const form = document.getElementById('rsvp-form');
  const successMsg = document.getElementById('rsvp-success-msg');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput    = form.querySelector('input[name="guest_name"]');
    const statusInput  = form.querySelector('input[name="attending"]:checked');
    const submitBtn    = form.querySelector('button[type="submit"]');

    const guestName = nameInput ? nameInput.value.trim() : '';
    const attending = statusInput ? statusInput.value : 'yes';

    if (!guestName) {
      if (nameInput) nameInput.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.textContent = 'جاري الإرسال...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
    }
    if (successMsg) {
      successMsg.style.display = 'none';
      successMsg.style.color = '';
    }

    // لا يوجد إرسال لأي بريد أو سيرفر — الرد يظهر على الشاشة فقط
    setTimeout(function() {
      if (successMsg) {
        if (attending === 'yes') {
          successMsg.textContent = `✨ أهلاً وسهلاً بك يا ${guestName || 'ضيفنا العزيز'}! سعداء جداً بتشريفك لحفل زفافنا.`;
        } else {
          successMsg.textContent = `شكراً لك يا ${guestName || 'عزيزنا'} على تهنئتك الرقيقة، تمنينا تواجدك معنا!`;
        }
        successMsg.style.display = 'block';
      }
      if (submitBtn) {
        submitBtn.textContent = 'تم إرسال الرد بنجاح ✓';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    }, 500);
  });
}

function getScrollEl() {
  return (document.scrollingElement || document.body);
}

function setScrollTop(val) {
  const el = getScrollEl();
  if (el === document.body) {
    window.scrollTo(0, val);
    document.body.scrollTop = val;
    document.documentElement.scrollTop = val;
  } else {
    el.scrollTop = val;
  }
}

function getScrollTop() {
  const el = getScrollEl();
  return el === document.body ? (window.pageYOffset || document.documentElement.scrollTop) : el.scrollTop;
}

/* ================================================================
   4. زر الصعود لأعلى (Back To Top Button)
   ================================================================ */
function initScrollTop() {
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (getScrollTop() > 400) {
      scrollTopBtn.classList.add('is-visible');
    } else {
      scrollTopBtn.classList.remove('is-visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    const st = getScrollTop();
    const duration = 300;
    const startTime = performance.now();
    function animateScroll(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const newScroll = st * (1 - ease);
      setScrollTop(newScroll);
      if (progress < 1) requestAnimationFrame(animateScroll);
    }
    requestAnimationFrame(animateScroll);
  });
}

/* ================================================================
   5. محرك التمرير التلقائي السينمائي (Cinematic Auto-Scroll Engine)
   ================================================================ */
function initAutoScroll() {
  const node = document.getElementById("invite-scroll");
  let cfg = { enabled: true, speed: "fast", delay: 2.5, loop: false };
  if (node) {
    try {
      cfg = Object.assign(cfg, JSON.parse(node.textContent));
    } catch (e) {}
  }
  if (!cfg.enabled) return;

  // سرعة التمرير (بكسل في الثانية)
  const SCROLL_PPS = { slow: 22, normal: 36, fast: 56 };
  const speed = SCROLL_PPS[cfg.speed] || 56;
  const delay = Math.max(0, Number(cfg.delay) || 2.5) * 1000;
  const loop = !!cfg.loop;

  let running = false;
  let raf = null;
  let last = 0;
  let carry = 0;
  let startTimer = null;
  let stoppedByUser = false;

  const btn = document.getElementById("autoscroll-btn");

  function atBottom() {
    const el = getScrollEl();
    const st = getScrollTop();
    return st + window.innerHeight >= el.scrollHeight - 4;
  }

  function frame(now) {
    if (!running) return;
    if (!last) last = now;
    const dt = Math.min(now - last, 100);
    last = now;

    carry += (speed * dt) / 1000;
    const step = Math.floor(carry);
    if (step >= 1) {
      carry -= step;
      setScrollTop(getScrollTop() + step);
    }

    if (atBottom()) {
      if (loop) {
        setScrollTop(0);
        carry = 0;
      } else {
        stop(true);
        return;
      }
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || stoppedByUser) return;
    running = true;
    last = 0;
    carry = 0;
    if (btn) {
      btn.classList.remove("is-paused");
      btn.setAttribute("aria-label", "إيقاف التمرير التلقائي");
    }
    raf = requestAnimationFrame(frame);
  }

  function stop(finished) {
    running = false;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = null;
    }
    if (startTimer) {
      clearTimeout(startTimer);
      startTimer = null;
    }
    if (btn) {
      btn.classList.add("is-paused");
      btn.setAttribute("aria-label", "تشغيل التمرير التلقائي");
      if (finished && !loop) {
        btn.style.opacity = "0.45";
      }
    }
  }

  // أي لمس أو تحريك بالماوس أو لوحة المفاتيح من الضيف يوقف التمرير فوراً
  function userStop(e) {
    if (e && e.target && btn && btn.contains(e.target)) return;
    stoppedByUser = true;
    stop(false);
  }

  ["wheel", "touchstart", "pointerdown", "keydown"].forEach((ev) => {
    window.addEventListener(ev, userStop, { passive: true });
  });

  // الزر العائم لتشغيل وإيقاف التمرير التلقائي
  if (btn) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (running) {
        stoppedByUser = true;
        stop(false);
      } else {
        stoppedByUser = false;
        btn.style.opacity = "1";
        start();
      }
    });
  }

  function schedule() {
    if (startTimer) clearTimeout(startTimer);
    stoppedByUser = false;
    startTimer = setTimeout(start, delay);
  }

  // تصدير دالة البدء لاستدعائها عند فتح الظرف
  window.__startAutoScroll = schedule;
}
