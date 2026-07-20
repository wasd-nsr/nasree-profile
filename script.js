// Renderers
const Renderers = {
  about(section) {
    const itemsHtml = section.items.map(item => `
      <div class="about__item">
        <h3 class="about__label">${item.label}</h3>
        ${item.content ? `<p>${item.content}</p>` : ''}
        ${item.list ? `<ul class="interest__list">${item.list.map(li => `<li>${li}</li>`).join('')}</ul>` : ''}
      </div>
    `).join('');

    return `
      <section class="section ${section.altBackground ? 'section--alt' : ''}" id="${section.id}">
        <div class="container">
          <h2 class="section__title">${section.title}</h2>
          <div class="about__grid">
            ${itemsHtml}
          </div>
        </div>
      </section>
    `;
  },

  timeline(section) {
    const itemsHtml = section.items.map(item => `
      <article class="timeline__item">
        <span class="timeline__date">${item.date}</span>
        <div class="timeline__body">
          <h3 class="timeline__heading">${item.heading}</h3>
          ${item.org ? `<p class="timeline__org">${item.org}</p>` : ''}
          ${item.loc ? `<p class="timeline__loc">${item.loc}</p>` : ''}
          ${item.note ? `<p class="timeline__note">${item.note}</p>` : ''}
          ${item.detail ? `<p class="timeline__detail">${item.detail}</p>` : ''}
        </div>
      </article>
    `).join('');

    return `
      <section class="section ${section.altBackground ? 'section--alt' : ''}" id="${section.id}">
        <div class="container">
          <h2 class="section__title">${section.title}</h2>
          <div class="timeline">
            ${itemsHtml}
          </div>
        </div>
      </section>
    `;
  },

  gallery(section) {
    const itemsHtml = section.items.map(item => `
      <figure class="gallery__item">
        <img src="${item.src}" alt="${item.alt}" loading="lazy">
        <figcaption>${item.caption}</figcaption>
      </figure>
    `).join('');

    return `
      <section class="section ${section.altBackground ? 'section--alt' : ''}" id="${section.id}">
        <div class="container">
          <h2 class="section__title">${section.title}</h2>
          <div class="gallery">
            ${itemsHtml}
          </div>
        </div>
      </section>
    `;
  }
};

// Main App Logic
async function init() {
  try {
    const response = await fetch('data/profile.json');
    if (!response.ok) throw new Error('Failed to load profile data');
    const data = await response.json();
    renderApp(data);
    setupInteractions();
  } catch (error) {
    document.getElementById('app').innerHTML = `<div class="container loading"><p>Error loading profile data: ${error.message}</p></div>`;
  }
}

function renderApp(data) {
  const app = document.getElementById('app');
  let html = '';

  // Render Hero
  if (data.hero) {
    const actionsHtml = data.hero.actions.map(action => 
      `<a href="${action.href}" class="btn btn--${action.type}">${action.label}</a>`
    ).join('');
    
    html += `
      <header class="hero" id="hero">
        <div class="container hero__layout">
          <div class="hero__photo">
            <img src="${data.hero.photo.src}" alt="${data.hero.photo.alt}" width="${data.hero.photo.width}" height="${data.hero.photo.height}" id="hero-photo">
          </div>
          <div class="hero__text">
            <p class="hero__greeting">${data.hero.greeting}</p>
            <h1 class="hero__name">${data.hero.name}</h1>
            <p class="hero__role">${data.hero.role}</p>
            <p class="hero__bio">${data.hero.bio}</p>
            <div class="hero__actions">
              ${actionsHtml}
            </div>
          </div>
        </div>
      </header>
    `;
  }

  // Render Sections
  if (data.sections) {
    data.sections.forEach(section => {
      if (Renderers[section.type]) {
        html += Renderers[section.type](section);
      }
    });
  }

  // Render Contact
  if (data.contact) {
    const linksHtml = data.contact.links.map(link => 
      `<li><a href="${link.url}" class="contact__link" target="${link.target}" ${link.target === '_blank' ? 'rel="noopener noreferrer"' : ''}>${link.label}</a></li>`
    ).join('');
    
    html += `
      <section class="section" id="contact">
        <div class="container">
          <h2 class="section__title">Contact</h2>
          <p class="contact__intro">${data.contact.intro}</p>
          <ul class="contact__list">
            ${linksHtml}
          </ul>
        </div>
      </section>
    `;
  }
  
  // Render Footer
  if (data.footer) {
    html += `
      <footer class="footer" id="footer">
        <div class="container">
          <p>${data.footer.text}</p>
        </div>
      </footer>
    `;
  }

  app.innerHTML = html;

  // Render Nav
  if (data.nav) {
    const navLinks = document.getElementById('nav-links');
    navLinks.innerHTML = data.nav.map(link => `<li><a href="${link.href}" class="nav__link">${link.label}</a></li>`).join('');
  }
  
  // Update Meta tags
  if (data.meta) {
    if (data.meta.title) document.title = data.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && data.meta.description) descMeta.content = data.meta.description;
  }
}

function setupInteractions() {
  // Mobile Nav Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-active');
  });

  // Close Mobile Nav on Click
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-active');
    }
  });

  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section, .hero, .timeline__item, .about__item, .gallery__item').forEach(el => {
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', init);
