(function () {
  var form = document.querySelector('.rt-form');
  if (!form) return;
  var status = form.querySelector('.rt-form__status');
  var button = form.querySelector('button[type="submit"]');

  function done() {
    var box = document.createElement('div');
    box.className = 'rt-form__done';
    box.setAttribute('role', 'status');
    box.innerHTML = '<p style="font-size: 22px; font-weight: 600;">Thanks — message received.</p>' +
      '<p style="color: #0B2A18;">We will get back to you shortly.</p>';
    form.replaceWith(box);
  }

  if (/[?&]sent=1/.test(location.search)) done();

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    })
      .then(function (response) {
        if (!response.ok) throw new Error('Netlify responded ' + response.status);
        done();
      })
      .catch(function () {
        button.disabled = false;
        button.textContent = 'Get in touch';
        status.textContent = 'That did not go through. Please try again.';
      });
  });
})();
