:root {
  --bg: #f6f2ec;
  --paper: #fdfbf7;
  --ink: #2b2623;
  --muted: #6e655e;
  --accent: #3d352e;
  --radius: 10px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  background-color: var(--bg);
  color: var(--ink);
  overflow-x: hidden;
}

/* --- SECCIÓN 1: HERO / VINILO A GRAN ESCALA --- */
.hero {
  min-height: 100dvh;
  padding: 28px 16px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  text-align: center;
}

.eyebrow {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
}

.record-stage {
  width: 100%;
  max-width: 1120px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 0;
}

.record-sleeve {
  position: relative;
  /* Ocupa el máximo posible dentro del alto y ancho disponibles */
  width: min(560px, 62dvh, 84vw);
  aspect-ratio: 1 / 1;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.record-sleeve.is-open {
  transform: translateX(-24%);
}

.sleeve-front {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 6px;
  overflow: hidden;
  z-index: 2;
  background: var(--paper);
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.22);
}

.sleeve-front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.vinyl-disc {
  position: absolute;
  top: 2.5%;
  left: 2.5%;
  width: 95%;
  height: 95%;
  border-radius: 50%;
  z-index: 1;
  transform: translateX(0) rotate(0deg);
  transition: transform 0.95s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.24);
}

.vinyl-disc img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
}

.record-sleeve.is-open .vinyl-disc {
  transform: translateX(58%) rotate(125deg);
}

.hint {
  margin: 2px 0 0;
  font-size: 0.92rem;
  color: var(--muted);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.toggle-btn {
  padding: 10px 22px;
  border: 1px solid rgba(43, 38, 35, 0.25);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.toggle-btn:hover {
  background-color: rgba(43, 38, 35, 0.06);
}

.scroll-cue {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.82rem;
  color: var(--muted);
  text-decoration: none;
  letter-spacing: 0.04em;
}

.scroll-cue:hover {
  color: var(--ink);
}

/* --- SECCIÓN 2: DETALLES EDITORIALES --- */
.details {
  padding: 76px 24px 96px;
  background: var(--paper);
  border-top: 1px solid rgba(43, 38, 35, 0.08);
}

.details-inner {
  max-width: 980px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.details-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.names {
  margin: 0;
  font-size: clamp(2.1rem, 5vw, 3.3rem);
  font-weight: normal;
  letter-spacing: 0.01em;
}

.date-line {
  margin: 0;
  font-size: 1.05rem;
  color: var(--muted);
}

/* Dos columnas: photostrip a la izquierda, tarjetas apiladas a la derecha */
.editorial-grid {
  display: grid;
  grid-template-columns: minmax(260px, 1.05fr) minmax(280px, 1fr);
  gap: 32px;
  align-items: stretch;
}

.photostrip-wrap {
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.12);
  background: var(--bg);
}

.photostrip-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.info-stack {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.info-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  padding: 26px 22px;
  border: 1px solid rgba(43, 38, 35, 0.1);
  border-radius: var(--radius);
  background: var(--bg);
}

.info-card h2 {
  margin: 0 0 8px;
  font-size: 1.2rem;
  font-weight: normal;
}

.info-card p {
  margin: 4px 0;
  font-size: 0.96rem;
  line-height: 1.5;
}

.muted {
  color: var(--muted);
}

.rsvp-box {
  padding: 36px 24px;
  width: 100%;
  text-align: center;
  border-radius: var(--radius);
  background: var(--bg);
  border: 1px solid rgba(43, 38, 35, 0.1);
}

.rsvp-box h2 {
  margin: 0 0 8px;
  font-weight: normal;
}

.rsvp-box p {
  margin: 0 0 20px;
}

.rsvp-btn {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 999px;
  background-color: var(--accent);
  color: #fff;
  text-decoration: none;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.88rem;
  letter-spacing: 0.04em;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.rsvp-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.final-photo-wrap {
  margin: 0;
  width: 100%;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.14);
  background: var(--bg);
}

.final-photo-wrap img {
  width: 100%;
  max-height: 580px;
  object-fit: cover;
  display: block;
}

/* Ajuste para móvil */
@media (max-width: 760px) {
  .record-sleeve {
    width: min(340px, 68vw);
  }

  .record-sleeve.is-open {
    transform: translateX(-20%);
  }

  .record-sleeve.is-open .vinyl-disc {
    transform: translateX(52%) rotate(125deg);
  }

  .editorial-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .photostrip-wrap img {
    max-height: 620px;
  }
}
