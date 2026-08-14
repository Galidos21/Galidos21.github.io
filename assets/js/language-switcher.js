(function () {
  function getValueByPath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split('.');
    var current = obj;
    for (var i = 0; i < parts.length; i++) {
      if (current == null || typeof current !== 'object' || !(parts[i] in current)) {
        return undefined;
      }
      current = current[parts[i]];
    }
    return current;
  }

  function cacheDefaults() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].dataset.i18nDefault) {
        nodes[i].dataset.i18nDefault = nodes[i].textContent;
      }
    }

    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholders.length; j++) {
      if (!placeholders[j].dataset.i18nPlaceholderDefault) {
        placeholders[j].dataset.i18nPlaceholderDefault = placeholders[j].getAttribute('placeholder') || '';
      }
    }
  }

  function applyDataI18n(lang, data) {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var translated = getValueByPath(data, key);
      if (typeof translated === 'string') {
        nodes[i].textContent = translated;
      } else if (lang === 'en') {
        nodes[i].textContent = nodes[i].dataset.i18nDefault || nodes[i].textContent;
      }
    }

    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholders.length; j++) {
      var placeholderKey = placeholders[j].getAttribute('data-i18n-placeholder');
      var translatedPlaceholder = getValueByPath(data, placeholderKey);
      if (typeof translatedPlaceholder === 'string') {
        placeholders[j].setAttribute('placeholder', translatedPlaceholder);
      } else if (lang === 'en') {
        placeholders[j].setAttribute('placeholder', placeholders[j].dataset.i18nPlaceholderDefault || '');
      }
    }
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && typeof value === 'string') {
      el.textContent = value;
    }
  }

  function setStrongText(id, value) {
    var el = document.getElementById(id);
    if (el && typeof value === 'string') {
      el.innerHTML = '<strong>' + value + '</strong>';
    }
  }

  function renderNav(navItems) {
    var links = document.querySelectorAll('#navbarNav .navbar-nav .nav-link');
    if (!links || !navItems || !navItems.length) return;
    for (var i = 0; i < links.length && i < navItems.length; i++) {
      links[i].textContent = navItems[i].text;
    }
  }

  function renderExperience(list, containerId) {
    var container = document.getElementById(containerId);
    if (!container || !Array.isArray(list)) return;

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (!item.visibility) continue;
      var logo = item.company_logo || item.college_logo || '';
      var title = item.designation || item.college_degree || '';
      var name = item.company_name || item.college_name || '';
      var url = item.company_url || item.college_url || '#';
      var desc = item.description || '';

      html += '' +
        '<article class="experience-item reveal-on-scroll is-visible">' +
        '  <div class="experience-dot">' + (i + 1) + '</div>' +
        '  <div class="experience-content">' +
        '    <div class="experience-meta">' +
        '      <img src="' + base_url + '/assets/img/' + logo + '" class="experience-logo" alt="' + name + ' logo" />' +
        '      <div>' +
        '        <h3 class="experience-title">' + title + '</h3>' +
        '        <p class="experience-company"><a href="' + url + '" target="_blank" rel="noopener">' + name + '</a></p>' +
        '      </div>' +
        '    </div>' +
        '    <p class="experience-summary">' + desc + '</p>' +
        '  </div>' +
        '</article>';
    }

    container.innerHTML = html;
  }

  function renderProjects(list, label) {
    var container = document.getElementById('portfolio-grid');
    if (!container || !Array.isArray(list)) return;

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p.visibility) continue;
      html += '' +
        '<article class="portfolio-card reveal-on-scroll is-visible">' +
        '  <img src="' + base_url + '/assets/img/' + p.project_thumbnail + '" class="portfolio-image" alt="' + p.project_title + ' thumbnail" />' +
        '  <div class="portfolio-content">' +
        '    <h3>' + p.project_title + '</h3>' +
        '    <p>' + p.project_description + '</p>' +
        '    <a href="' + p.project_url + '" class="portfolio-link" target="_blank" rel="noopener">' + label + '</a>' +
        '  </div>' +
        '</article>';
    }

    container.innerHTML = html;
  }

  function applyLang(lang) {
    var data = window.siteLanguageData && window.siteLanguageData[lang];
    if (!data) return;

    localStorage.setItem('site-language', lang);
    document.documentElement.setAttribute('lang', lang === 'es' ? 'es' : 'en');

    var enBtn = document.getElementById('lang-en');
    var esBtn = document.getElementById('lang-es');
    if (enBtn && esBtn) {
      enBtn.classList.toggle('is-active', lang === 'en');
      esBtn.classList.toggle('is-active', lang === 'es');
    }

    renderNav(data.nav);
    applyDataI18n(lang, data);

    setText('hero-chip-text', data.hero_chip);
    setText('hero-log-title', data.hero_log_title);
    setText('typewriteText', data.typewrite_text);
    setText('hero-main-title', data.hero_title);
    setText('hero-bio-text', data.hero_bio);
    setStrongText('hero-btn-experience', data.hero_btn_experience);
    setStrongText('hero-btn-portfolio', data.hero_btn_portfolio);

    setText('experience-kicker', data.section_experience_kicker);
    setText('experience-title', data.section_experience_title);
    setText('experience-description', data.section_experience_desc);
    setText('education-kicker', data.section_education_kicker);
    setText('education-title', data.section_education_title);
    setText('education-description', data.section_education_desc);
    setText('portfolio-kicker', data.section_portfolio_kicker);
    setText('portfolio-title', data.section_portfolio_title);
    setText('portfolio-description', data.section_portfolio_desc);

    setText('cta-title', data.cta_title);
    setText('cta-description', data.cta_desc);
    setStrongText('cta-contact-btn', data.cta_btn_contact);
    setText('cv-btn-text', data.cv_btn);

    renderExperience(data.experiences, 'experience-timeline');
    renderExperience(data.education, 'education-timeline');
    renderProjects(data.projects, data.portfolio_link_label);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var enBtn = document.getElementById('lang-en');
    var esBtn = document.getElementById('lang-es');

    if (!enBtn || !esBtn || !window.siteLanguageData) return;

    cacheDefaults();

    enBtn.addEventListener('click', function () { applyLang('en'); });
    esBtn.addEventListener('click', function () { applyLang('es'); });

    var saved = localStorage.getItem('site-language');
    applyLang(saved === 'es' ? 'es' : 'en');
  });
})();
