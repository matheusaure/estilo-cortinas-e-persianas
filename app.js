const productSelect = document.querySelector('#product');
const menu = document.querySelector('.mobile-nav');
const lightControl = document.querySelector('.light-control');
const scene = document.querySelector('.scene');

document.querySelectorAll('[data-product]').forEach((link) => {
  link.addEventListener('click', () => {
    const option = Array.from(productSelect.options).find(
      (item) => item.textContent === link.dataset.product
    );

    if (option) {
      productSelect.value = option.value;
      requestAnimationFrame(() => {
        productSelect.focus({ preventScroll: true });
      });
    }
  });
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.open = false;
  });
});

menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

lightControl.addEventListener('change', (event) => {
  scene.classList.toggle('soft-light', event.target.value === 'soft');
});

lightControl.hidden = false;


if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));
}

if ('IntersectionObserver' in window) {
  const floatingContact = document.querySelector('.floating-contact');
  const contactSections = new Set();
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        contactSections.add(entry.target);
      } else {
        contactSections.delete(entry.target);
      }
    });
    floatingContact.classList.toggle('is-redundant', contactSections.size > 0);
  }, { threshold: 0.25 });

  document.querySelectorAll('#quote-form, footer').forEach((element) => contactObserver.observe(element));
}
