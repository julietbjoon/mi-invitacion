document.addEventListener("DOMContentLoaded", () => {
  const sleeve = document.querySelector(".record-sleeve");
  const toggleBtn = document.querySelector(".toggle-btn");
  if (!sleeve) return;

  const setOpen = (open) => {
    sleeve.classList.toggle("is-open", open);
    sleeve.setAttribute("aria-expanded", String(open));
    if (toggleBtn) {
      toggleBtn.textContent = open ? "Guardar disco" : "Sacar disco";
    }
  };

  // Mantener clic / botón por si alguien quiere guardarlo o volver a sacarlo
  sleeve.addEventListener("click", () => {
    const next = !sleeve.classList.contains("is-open");
    setOpen(next);
  });

  // Apertura automática con animación al entrar (móvil y escritorio)
  requestAnimationFrame(() => {
    setTimeout(() => {
      setOpen(true);
    }, 450);
  });
});
(function () {
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxhjYJXQtYgtZlva8QtEFUPyqG_-gYt5_6_Id4F5fspy6nGwO3b3OQtyJqqvMSGTXjH_w/exec';

  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  if (!btnYes || !btnNo) return;

  const backBtns = document.querySelectorAll('.std-btn-back');
  const choices = document.getElementById('std-choices');
  const yesForm = document.getElementById('std-yes-form');
  const noForm = document.getElementById('std-no-form');
  const thanksYes = document.getElementById('std-thanks-yes');
  const thanksNo = document.getElementById('std-thanks-no');
  const errorMsg = document.getElementById('std-error');
  const submitYes = document.getElementById('submit-yes');
  const submitNo = document.getElementById('submit-no');
  const btnCal = document.getElementById('btn-calendar');

  const radiosIntolerancias = document.querySelectorAll('input[name="tiene_intolerancias"]');
  const detalleWrap = document.getElementById('intolerancias-detalle-wrap');
  const detalleInput = document.getElementById('intolerancias');

  radiosIntolerancias.forEach(function (radio) {
    radio.addEventListener('change', function () {
      if (this.value === 'Sí') {
        detalleWrap.style.display = 'block';
        detalleInput.required = true;
        detalleInput.focus();
      } else {
        detalleWrap.style.display = 'none';
        detalleInput.required = false;
        detalleInput.value = '';
      }
    });
  });

  btnYes.addEventListener('click', function () {
    choices.style.display = 'none';
    noForm.style.display = 'none';
    errorMsg.style.display = 'none';
    yesForm.style.display = 'block';
  });

  btnNo.addEventListener('click', function () {
    choices.style.display = 'none';
    yesForm.style.display = 'none';
    errorMsg.style.display = 'none';
    noForm.style.display = 'block';
  });

  backBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      yesForm.style.display = 'none';
      noForm.style.display = 'none';
      errorMsg.style.display = 'none';
      choices.style.display = 'flex';
    });
  });

  async function sendToSheet(payload, buttonEl) {
    const originalText = buttonEl.textContent;
    buttonEl.disabled = true;
    buttonEl.textContent = 'Enviando...';
    errorMsg.style.display = 'none';

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (err) {
      errorMsg.style.display = 'block';
      buttonEl.disabled = false;
      buttonEl.textContent = originalText;
      return false;
    }
  }

  yesForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(yesForm);
    const tieneIntol = formData.get('tiene_intolerancias');
    const valorIntol = tieneIntol === 'Sí'
      ? (formData.get('intolerancias') || '').trim()
      : 'Ninguna';

    const payload = {
      asistencia: 'Sí asiste',
      nombre: (formData.get('nombre') || '').trim(),
      intolerancias: valorIntol,
      telefono: (formData.get('telefono') || '').trim(),
      email: (formData.get('email') || '').trim(),
      consentimiento: formData.get('consentimiento') ? 'Aceptado' : 'No aceptado'
    };

    const ok = await sendToSheet(payload, submitYes);
    if (ok) {
      yesForm.style.display = 'none';
      thanksYes.style.display = 'block';
    }
  });

  noForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(noForm);
    const payload = {
      asistencia: 'No asiste',
      nombre: (formData.get('nombre_no') || '').trim(),
      intolerancias: '',
      telefono: '',
      email: '',
      consentimiento: ''
    };

    const ok = await sendToSheet(payload, submitNo);
    if (ok) {
      noForm.style.display = 'none';
      thanksNo.style.display = 'block';
    }
  });

  btnCal.addEventListener('click', function () {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Save The Date//ES',
      'BEGIN:VEVENT',
      'DTSTART:20280423T150000Z',
      'DTEND:20280423T210000Z',
      'SUMMARY:Boda de Andrea y Bea',
      'DESCRIPTION:¡Nos casamos! Más adelante recibirás la invitación con todos los detalles.',
      'LOCATION:Por confirmar',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'save-the-date-boda.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
})();

(function () {
  const stage = document.querySelector('[data-strip-stickers]');
  if (!stage) return;

  if (!('IntersectionObserver' in window)) {
    stage.classList.add('is-inview');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stage.classList.add('is-inview');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  observer.observe(stage);
})();
