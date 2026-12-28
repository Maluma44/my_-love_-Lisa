(() => {
  'use strict';

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const giftButton = document.querySelector('.hero .button');
  const musicSection = document.getElementById('muziki');
  const player = document.querySelector('.music-player');
  const heart = document.querySelector('.music-player__heart');
  const audio = document.getElementById('love-song');
  const playButton = document.getElementById('play-button');
  const pauseButton = document.getElementById('pause-button');

  if (player && heart && audio instanceof HTMLAudioElement && playButton && pauseButton) {
    const controls = player.querySelector('.music-player__controls');
    const status = document.createElement('p');
    status.className = 'music-player__status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.hidden = true;
    controls?.insertAdjacentElement('afterend', status);

    function showStatus(message) {
      status.textContent = message;
      status.hidden = !message;
    }

    function setPlaying(isPlaying) {
      player.classList.toggle('is-playing', isPlaying);
      heart.classList.toggle('is-playing', isPlaying);
      heart.style.animationPlayState = isPlaying ? 'running' : 'paused';
      playButton.hidden = isPlaying;
      pauseButton.hidden = !isPlaying;
      playButton.textContent = 'Cheza Wimbo';
      pauseButton.textContent = 'Simamisha';
      playButton.setAttribute('aria-label', 'Cheza wimbo');
      pauseButton.setAttribute('aria-label', 'Simamisha wimbo');
    }

    function playbackErrorMessage(error) {
      if (audio.error || error?.name === 'NotSupportedError') {
        return 'Nyimbo “Wewe (Kwa Ajili Yako Lissa)” haijapatikana bado—weka faili assets/music.mp3 ili tuusikilize pamoja.';
      }
      if (error?.name === 'NotAllowedError') {
        return 'Kivinjari kimesitisha uchezaji wa moja kwa moja. Gusa “Cheza Wimbo” ili kuanza.';
      }
      return 'Samahani, wimbo hauwezi kuchezwa kwa sasa. Unaweza kujaribu tena baadaye.';
    }

    async function startMusic() {
      showStatus('Tunajaribu kuanzisha wimbo wetu…');
      try {
        await audio.play();
      } catch (error) {
        setPlaying(false);
        showStatus(playbackErrorMessage(error));
      }
    }

    setPlaying(false);
    playButton.addEventListener('click', () => {
      void startMusic();
    });
    pauseButton.addEventListener('click', () => {
      audio.pause();
      setPlaying(false);
      showStatus('Wimbo umesimama. Ukiwa tayari, gusa “Cheza Wimbo”.');
    });
    audio.addEventListener('playing', () => {
      setPlaying(true);
      showStatus('Wimbo unacheza kwa ajili yako, Lissa.');
    });
    audio.addEventListener('pause', () => {
      setPlaying(false);
    });
    audio.addEventListener('ended', () => {
      setPlaying(false);
      showStatus('Wimbo umeisha, lakini upendo wangu kwako hauishi.');
    });
    audio.addEventListener('error', () => {
      setPlaying(false);
      showStatus(playbackErrorMessage());
    });

    if (giftButton && musicSection) {
      giftButton.addEventListener('click', (event) => {
        event.preventDefault();
        musicSection.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        void startMusic();
      });
    }
  }

  function releaseFloatingHearts(eventTarget) {
    if (reducedMotion) {
      return;
    }

    const bounds = eventTarget.getBoundingClientRect();
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;

    for (let index = 0; index < 7; index += 1) {
      const particle = document.createElement('span');
      const drift = (Math.random() - 0.5) * 150;
      const rise = 95 + Math.random() * 110;
      const duration = 1500 + Math.random() * 900;

      particle.textContent = '♥';
      particle.setAttribute('aria-hidden', 'true');
      particle.style.position = 'fixed';
      particle.style.left = `${originX + (Math.random() - 0.5) * 80}px`;
      particle.style.top = `${originY}px`;
      particle.style.zIndex = '9999';
      particle.style.pointerEvents = 'none';
      particle.style.color = ['#ffd4df', '#f2d18a', '#fffaf5'][index % 3];
      particle.style.fontFamily = 'Georgia, serif';
      particle.style.fontSize = `${14 + Math.random() * 16}px`;
      particle.style.lineHeight = '1';
      document.body.append(particle);

      if (typeof particle.animate === 'function') {
        const animation = particle.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(0.55)', opacity: 0 },
            { transform: 'translate3d(0, -12px, 0) scale(1)', opacity: 0.9, offset: 0.18 },
            { transform: `translate3d(${drift}px, -${rise}px, 0) scale(0.8)`, opacity: 0 },
          ],
          { duration, easing: 'ease-out', fill: 'forwards' },
        );
        animation.onfinish = () => particle.remove();
      } else {
        particle.style.transition = `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`;
        window.requestAnimationFrame(() => {
          particle.style.transform = `translate3d(${drift}px, -${rise}px, 0) scale(0.8)`;
          particle.style.opacity = '0';
        });
        window.setTimeout(() => particle.remove(), duration);
      }
    }
  }

  if (!reducedMotion && giftButton) {
    giftButton.addEventListener('click', () => releaseFloatingHearts(giftButton));
  }

  const memories = document.querySelectorAll('.memory-card img');
  const fallbackPalettes = [
    ['#f7dce4', '#a94e6d'],
    ['#f6e5c4', '#a85a68'],
    ['#f1d6dd', '#75415a'],
    ['#f7e8d1', '#9d4c67'],
  ];

  memories.forEach((image, index) => {
    function showImageFallback() {
      if (image.dataset.fallbackApplied) {
        return;
      }

      image.dataset.fallbackApplied = 'true';
      image.alt = `Kumbukumbu yetu ya ${index + 1}; picha itaongezwa hivi karibuni.`;
      const [light, dark] = fallbackPalettes[index % fallbackPalettes.length];
      const placeholder = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="${light}"/>
              <stop offset="1" stop-color="${dark}"/>
            </linearGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#background)"/>
          <circle cx="170" cy="145" r="5" fill="#fffaf5" opacity=".8"/>
          <circle cx="1000" cy="210" r="4" fill="#f2d18a" opacity=".9"/>
          <circle cx="945" cy="610" r="6" fill="#fffaf5" opacity=".65"/>
          <path d="M600 565C530 500 415 430 415 345c0-78 102-115 185-22 83-93 185-56 185 22 0 85-115 155-185 220Z" fill="#fffaf5" opacity=".86"/>
          <text x="600" y="690" text-anchor="middle" fill="#fffaf5" font-family="Georgia,serif" font-size="52">Kumbukumbu yetu</text>
        </svg>`;
      image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(placeholder)}`;
    }

    image.addEventListener('error', showImageFallback);
    if (image.complete && image.naturalWidth === 0) {
      showImageFallback();
    }
  });

  const celebration = document.querySelector('.celebration-effects');
  const newYearSection = document.getElementById('mwaka-mpya');

  if (!reducedMotion && celebration && newYearSection) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (context) {
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.position = 'absolute';
      canvas.style.inset = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.pointerEvents = 'none';
      celebration.append(canvas);

      const particles = [];
      const colors = ['#f2d18a', '#fff1c7', '#f3a5bb', '#ffffff', '#e7a54b'];
      let width = 0;
      let height = 0;
      let frameId = 0;
      let lastFrameTime = 0;
      let lastBurstTime = 0;
      let isVisible = false;

      function resizeCanvas() {
        const bounds = celebration.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        width = bounds.width;
        height = bounds.height;
        canvas.width = Math.max(1, Math.round(width * pixelRatio));
        canvas.height = Math.max(1, Math.round(height * pixelRatio));
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      }

      function createBurst() {
        const centerX = width * (0.12 + Math.random() * 0.76);
        const centerY = height * (0.18 + Math.random() * 0.48);
        const count = 28;

        for (let index = 0; index < count; index += 1) {
          const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.18;
          const speed = 45 + Math.random() * 115;
          particles.push({
            x: centerX,
            y: centerY,
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,
            gravity: 28 + Math.random() * 35,
            age: 0,
            lifetime: 1.1 + Math.random() * 0.9,
            radius: 1.3 + Math.random() * 2.2,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }

        if (particles.length > 224) {
          particles.splice(0, particles.length - 224);
        }
      }

      function drawFrame(timestamp) {
        frameId = 0;
        if (!isVisible || document.hidden) {
          return;
        }

        const delta = lastFrameTime ? Math.min((timestamp - lastFrameTime) / 1000, 0.04) : 0;
        lastFrameTime = timestamp;

        if (timestamp - lastBurstTime > 850) {
          createBurst();
          lastBurstTime = timestamp;
        }

        context.clearRect(0, 0, width, height);
        for (let index = particles.length - 1; index >= 0; index -= 1) {
          const particle = particles[index];
          particle.age += delta;
          if (particle.age >= particle.lifetime) {
            particles.splice(index, 1);
            continue;
          }

          particle.x += particle.velocityX * delta;
          particle.y += particle.velocityY * delta;
          particle.velocityY += particle.gravity * delta;
          context.globalAlpha = 1 - particle.age / particle.lifetime;
          context.fillStyle = particle.color;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.fill();
        }
        context.globalAlpha = 1;
        frameId = window.requestAnimationFrame(drawFrame);
      }

      function startCelebration() {
        if (frameId || !isVisible || document.hidden) {
          return;
        }
        lastFrameTime = 0;
        lastBurstTime = performance.now() - 700;
        frameId = window.requestAnimationFrame(drawFrame);
      }

      function stopCelebration() {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      }

      resizeCanvas();
      if ('ResizeObserver' in window) {
        new ResizeObserver(resizeCanvas).observe(celebration);
      } else {
        window.addEventListener('resize', resizeCanvas, { passive: true });
      }

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) {
            startCelebration();
          } else {
            stopCelebration();
          }
        });
        observer.observe(newYearSection);
      } else {
        isVisible = true;
        startCelebration();
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          stopCelebration();
        } else {
          startCelebration();
        }
      });
    }
  }
})();