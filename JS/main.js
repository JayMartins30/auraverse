function toggleMenu() {
    document.querySelector('nav').classList.toggle('active');
    document.querySelector('.burger').classList.toggle('active');
};


const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      // entry.target.classList.remove('show'); // remove if you want the animation to repeat
    }
  });
}, { threshold: 0.4 }); // 0.2 means it triggers when 20% of the element is visible


const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

