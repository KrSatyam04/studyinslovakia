(function () {
  const dataLayer = window.dataLayer = window.dataLayer || [];

  function pushEvent(eventName, payload = {}) {
    dataLayer.push({ event: eventName, ...payload });

    // PLACEHOLDER: Replace with your Google Ads conversion event snippet if needed.
    // Example:
    // if (typeof gtag === 'function') {
    //   gtag('event', 'conversion', { 'send_to': 'AW-XXXXXXX/YYYYYYY' });
    // }
  }

  function showThankYouState(form) {
    const thankYou = form.parentElement.querySelector('.thank-you');
    form.hidden = true;
    if (thankYou) {
      thankYou.hidden = false;
    }
  }

  function validateForm(form) {
    if (form.checkValidity()) return true;
    form.reportValidity();
    return false;
  }

  document.querySelectorAll('.lead-form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;

      const formData = new FormData(form);
      const formId = form.getAttribute('data-form-id') || 'unknown';

      pushEvent('form_submit', {
        form_id: formId,
        country: formData.get('country') || '',
        intake: formData.get('intake') || ''
      });

      showThankYouState(form);
    });
  });

  document.querySelectorAll('[data-track="whatsapp_click"]').forEach((element) => {
    element.addEventListener('click', () => {
      pushEvent('whatsapp_click', {
        location: window.location.pathname
      });
    });
  });

  document.querySelectorAll('[data-track="phone_click"]').forEach((element) => {
    element.addEventListener('click', () => {
      pushEvent('phone_click', {
        location: window.location.pathname
      });
    });
  });

  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
})();
