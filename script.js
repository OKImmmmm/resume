function toggleMenu() {
  const menuLinks = document.getElementById("menuLinks");
  const icon = document.querySelector(".hamburger-icon");
  menuLinks.classList.toggle("open");
  icon.classList.toggle("open");
}

/* scroll progress */
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  document.getElementById("scrollbarFill").style.width = scrolled + "%";
});

/* typing words */
(function typing() {
  const words = ["smart", "smooth", "AI-ready", "clean", "fast"];
  const el = document.getElementById("typeText");
  if (!el) return;

  let w = 0, i = 0, deleting = false;

  setInterval(() => {
    const word = words[w];

    if (!deleting) {
      i++;
      el.textContent = word.slice(0, i);
      if (i >= word.length) deleting = true;
    } else {
      i--;
      el.textContent = word.slice(0, i);
      if (i <= 0) {
        deleting = false;
        w = (w + 1) % words.length;
      }
    }
  }, 120);
})();

/* particles */
(function particles() {
  const wrap = document.getElementById("particles");
  if (!wrap) return;

  const count = 28;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "p";
    const size = Math.random() * 6 + 3;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = Math.random() * 100 + "%";
    p.style.top = Math.random() * 100 + "%";
    p.style.background = "rgba(0,229,255,.55)";
    p.style.opacity = (Math.random() * 0.35 + 0.15).toFixed(2);

    const dur = Math.random() * 12 + 10;
    const dx = (Math.random() * 120 - 60).toFixed(0);
    const dy = (Math.random() * 120 - 60).toFixed(0);

    p.animate(
      [
        { transform: "translate(0,0)" },
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: "translate(0,0)" },
      ],
      { duration: dur * 1000, iterations: Infinity, easing: "ease-in-out" }
    );

    wrap.appendChild(p);
  }
})();

/* project spotlight follow cursor */
document.querySelectorAll(".spotlight").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty("--x", `${x}%`);
    card.style.setProperty("--y", `${y}%`);
  });
});
