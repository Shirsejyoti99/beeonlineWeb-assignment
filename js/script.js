const items = document.querySelectorAll(".testimonial-item");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const count = document.getElementById("count");

let index = 0;

function showSlide(i) {
  items.forEach(item => item.classList.remove("active"));
  items[i].classList.add("active");
  count.innerText = `${i + 1} / ${items.length}`;
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % items.length;
  showSlide(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + items.length) % items.length;
  showSlide(index);
});


  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-menu");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
