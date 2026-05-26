(function () {
  'use strict';

  const PUBLIC_KEY = 'f25iHE1if2xrNaHiZ';
  const SERVICE_ID = 'service_1jffw5c';
  const TEMPLATE_ID = 'template_8tmk8y3';

  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: PUBLIC_KEY });
  }

  const form = document.getElementById('enquiry-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const status = form.querySelector('.form-status');
    const params = {
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('comments').value.trim(),
    };

    if (!params.name || !params.email || !params.message) {
      if (status) {
        status.textContent = 'Please complete all required fields.';
        status.className = 'form-status show error';
      }
      return;
    }

    if (typeof emailjs === 'undefined') {
      gotowhatsapp();
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
      .then(function () {
        form.reset();
        if (status) {
          status.textContent = 'Your message was sent successfully!';
          status.className = 'form-status show success';
        }
      })
      .catch(function () {
        if (status) {
          status.textContent = 'Could not send via email. Try WhatsApp or call us.';
          status.className = 'form-status show error';
        }
      })
      .finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
})();
