// Accordion
document.querySelectorAll('.accordion__header').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var item = this.closest('.accordion__item');
    var isOpen = item.classList.contains('accordion__item--open');

    // закрыть все
    document.querySelectorAll('.accordion__item').forEach(function(i) {
      i.classList.remove('accordion__item--open');
    });

    // открыть текущий если он не был открыт
    if (!isOpen) {
      item.classList.add('accordion__item--open');
    }
  });
});

// Scroll reveal
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.features__card, .accordion__item, .about__item, .tasks__item, .blog__card'
).forEach(function(el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
