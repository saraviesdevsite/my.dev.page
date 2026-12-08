/* ====== EDITA ESTO CON TUS DATOS DE CONTACTO ====== */
const CONTACTO = {
  correo: "tucorreo@ejemplo.com",
  whatsapp: "5210000000000",   // solo números, con código de país
  instagram: "tu_usuario"      // sin @
};
/* =================================================== */

// Efecto de escritura
const palabras = ["a tu gusto", "a mano", "sin límites", "sin aburrimiento"];
const typed = document.getElementById("typed");
let p = 0, c = 0, borrando = false;
(function escribir() {
  const w = palabras[p];
  typed.textContent = w.slice(0, c);
  if (!borrando && c === w.length) { borrando = true; return setTimeout(escribir, 1400); }
  if (borrando && c === 0) { borrando = false; p = (p + 1) % palabras.length; }
  c += borrando ? -1 : 1;
  setTimeout(escribir, borrando ? 40 : 90);
})();

// Aparecer al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Brillo que sigue al cursor + inclinación 3D en tarjetas
const glow = document.getElementById("glow");
addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg);
  });
  card.addEventListener("pointerleave", () => card.style.transform = "");
});

// Fondo de partículas
const cv = document.getElementById("bg"), ctx = cv.getContext("2d");
let W, H, pts = [];
function ajustar() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  const n = Math.min(70, Math.floor(W * H / 20000));
  pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
}
addEventListener("resize", ajustar); ajustar();
(function dibujar() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach((a, i) => {
    a.x += a.vx; a.y += a.vy;
    if (a.x < 0 || a.x > W) a.vx *= -1;
    if (a.y < 0 || a.y > H) a.vy *= -1;
    ctx.fillStyle = "rgba(224,24,60,.7)";
    ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 7); ctx.fill();
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { ctx.strokeStyle = rgba(224,24,60,${.18 * (1 - d / 130)}); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
  });
  requestAnimationFrame(dibujar);
})();

// Contacto
function texto() {
  const n = document.getElementById("nombre").value.trim() || "(sin nombre)";
  const t = document.getElementById("tipo").value;
  const m = document.getElementById("mensaje").value.trim();
  return Hola Saravie, soy ${n}. Me interesa: ${t}.\n\n${m};
}
document.getElementById("wa").onclick = () =>
  open(https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto())}, "_blank");
document.getElementById("mail").onclick = () =>
  location.href = mailto:${CONTACTO.correo}?subject=${encodeURIComponent("Quiero una página web")}&body=${encodeURIComponent(texto())};
document.getElementById("ig").href = https://instagram.com/${CONTACTO.instagram};
document.getElementById("year").textContent = new Date().getFullYear();
