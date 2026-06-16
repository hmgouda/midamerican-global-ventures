document.addEventListener('DOMContentLoaded', function () {
  initNav();
  initTabs();
  initFaq();
  initForm();
});

function initNav() {
  var burger = document.getElementById('navBurger');
  var mobile = document.getElementById('navMobile');
  if (!burger || !mobile) return;
  burger.addEventListener('click', function () {
    var isHidden = mobile.hasAttribute('hidden');
    if (isHidden) {
      mobile.removeAttribute('hidden');
      burger.setAttribute('aria-expanded', 'true');
    } else {
      mobile.setAttribute('hidden', '');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

function initTabs() {
  var invBtn = document.getElementById('tabInvestors');
  var devBtn = document.getElementById('tabDevelopers');
  var invPanel = document.getElementById('panelInvestors');
  var devPanel = document.getElementById('panelDevelopers');
  if (!invBtn || !devBtn || !invPanel || !devPanel) return;

  function showTab(tab) {
    if (tab === 'developers') {
      devBtn.classList.add('active');
      invBtn.classList.remove('active');
      devPanel.style.display = 'block';
      invPanel.style.display = 'none';
    } else {
      invBtn.classList.add('active');
      devBtn.classList.remove('active');
      invPanel.style.display = 'block';
      devPanel.style.display = 'none';
    }
  }

  var hash = (window.location.hash || '').replace('#', '').toLowerCase();
  showTab(hash === 'developers' ? 'developers' : 'investors');

  invBtn.addEventListener('click', function () {
    showTab('investors');
    history.replaceState(null, '', '#investors');
  });
  devBtn.addEventListener('click', function () {
    showTab('developers');
    history.replaceState(null, '', '#developers');
  });
}

function initFaq() {
  var items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(function (item) {
    var trigger = item.querySelector('.faq-trigger');
    var body = item.querySelector('.faq-body');
    var icon = item.querySelector('.faq-icon');
    if (!trigger || !body || !icon) return;
    trigger.addEventListener('click', function () {
      var wasOpen = body.style.display === 'block';
      items.forEach(function (it) {
        var b = it.querySelector('.faq-body');
        var ic = it.querySelector('.faq-icon');
        if (b) b.style.display = 'none';
        if (ic) ic.style.transform = 'rotate(0)';
      });
      if (!wasOpen) {
        body.style.display = 'block';
        icon.style.transform = 'rotate(45deg)';
      }
    });
  });

  // Open first item by default
  var first = items[0];
  if (first) {
    var fb = first.querySelector('.faq-body');
    var fi = first.querySelector('.faq-icon');
    if (fb) fb.style.display = 'block';
    if (fi) fi.style.transform = 'rotate(45deg)';
  }
}

function initForm() {
  var form = document.getElementById('consultForm');
  if (!form) return;
  var formWrap = document.getElementById('formWrap');
  var successEl = document.getElementById('formSuccess');

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();

    var fFirst = document.getElementById('fieldFirstName');
    var fLast = document.getElementById('fieldLastName');
    var fEmail = document.getElementById('fieldEmail');
    var fCountry = document.getElementById('fieldCountry');

    var eFirst = document.getElementById('errFirstName');
    var eLast = document.getElementById('errLastName');
    var eEmail = document.getElementById('errEmail');
    var eCountry = document.getElementById('errCountry');

    var valid = true;

    function setErr(field, errEl, msg) {
      errEl.textContent = msg;
      field.style.borderColor = msg ? '#d99' : '#d6dee7';
      if (msg) valid = false;
    }

    setErr(fFirst, eFirst, fFirst.value.trim() ? '' : 'Please enter your first name.');
    setErr(fLast, eLast, fLast.value.trim() ? '' : 'Please enter your last name.');

    var email = fEmail.value.trim();
    if (!email) {
      setErr(fEmail, eEmail, 'Please enter your email.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr(fEmail, eEmail, 'Please enter a valid email address.');
      valid = false;
    } else {
      setErr(fEmail, eEmail, '');
    }

    setErr(fCountry, eCountry, fCountry.value.trim() ? '' : 'Please enter your country of residence.');

    if (!valid) return;

    if (formWrap) formWrap.style.display = 'none';
    if (successEl) successEl.style.display = 'block';
  });
}
