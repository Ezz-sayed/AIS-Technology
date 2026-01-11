const labelBtn = document.getElementById("burger");
const navBar = document.querySelector(".navBar");
const activeOver = document.querySelector(".overlay");
const homeContent = document.querySelector(".home-content");
const overlay = document.querySelector(".overlay");
const arrowButton = document.getElementById("arrowButton");
window.addEventListener("DOMContentLoaded", () => {
  const element1Height =
    document.querySelector(".home .container").clientHeight;
  const element2Height = document.querySelector(".circles");
  element2Height.style.height = element1Height + "px";
});

labelBtn.addEventListener("click", function () {
  if (this.checked) {
    activeOver.classList.add("activeOver");
    navBar.classList.add("activeNavbar");
    navBar.classList.add("transform-nav");
    overlay.classList.add("transform-over");
  } else {
    overlay.classList.remove("transform-over");
    activeOver.classList.remove("activeOver");
    navBar.classList.remove("activeNabar");
    navBar.classList.remove("transform-nav");
  }
});
function uncheckCheckbox(checkboxId) {
  const checkbox = document.getElementById(checkboxId);
  console.log(checkboxId);
  checkbox.checked = false;
  overlay.classList.remove("transform-over");
  activeOver.classList.remove("activeOver");
  navBar.classList.remove("activeNabar");
  navBar.classList.remove("transform-nav");
}

arrowButton.addEventListener("click", function () {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  arrowButton.classList.add("shadowArow");
  setTimeout(function () {
    arrowButton.classList.remove("shadowArow");
  }, 2000);
});
const section = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");
window.onscroll = function () {
  section.forEach(function (sec) {
    const top = window.scrollY;
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (top >= offset && top < offset + height) {
      navLinks.forEach(function (links) {
        links.classList.remove("active-home");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active-home");
      });
    }
  });
  const header = document.querySelector("header");
  header.classList.toggle("shadow", window.scrollY > 100);
  const arrowButton = document.getElementById("arrowButton");
  if (
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ) {
    arrowButton.classList.add("active");
  } else {
    arrowButton.classList.remove("active");
  }
};
let linkOne = document.getElementById("name-input");
let linktwo = document.getElementById("email-input");
// ----------
ScrollReveal({ reset: true, distance: "80px", duration: 2000, delay: 100 });
// ScrollReveal().reveal('.headline');
let a = document.querySelector(".about a");
// في JavaScript
document.documentElement.style.setProperty(
  "--random-11",
  Math.random() * window.innerWidth + "px"
);
document.documentElement.style.setProperty(
  "--random-12",
  Math.random() * window.innerWidth + "px"
);
// ... تكرار هذا للعناصر الأخرى

// a.style.display = "block"
ScrollReveal().reveal(".home-content, .main-heading", { origin: "top" });
ScrollReveal().reveal(".home-img", { origin: "bottom" });
ScrollReveal().reveal(".footer i", { origin: "top" });
// ScrollReveal().reveal(".about .btn-cv ", { origin: "bottom" });
ScrollReveal().reveal(".portfolio-box.one", { origin: "bottom" });
ScrollReveal().reveal(".portfolio-box.two", { origin: "top" });
ScrollReveal().reveal(".portfolio-box.three", { origin: "bottom" });
ScrollReveal().reveal(".portfolio-box.four", { origin: "top" });
ScrollReveal().reveal(".services-box.three", {
  origin: "bottom",
  distance: "60px",
  delay: 200,
});
ScrollReveal().reveal(linkOne, { origin: "top", distance: "50px" });
ScrollReveal().reveal(linktwo, {
  origin: "bottom",
  distance: "60px",
  delay: 200,
});
ScrollReveal().reveal("#textarea-input", {
  origin: "bottom",
  distance: "80px",
  delay: 200,
});
ScrollReveal().reveal(".about-content", {
  origin: "left",
  distance: "80px",
  delay: 100,
});
//typed js
const typed = new Typed(".typed-Jss", {
  strings: [
    "IT Consulting ",
    "Cloud Solutions",
    "Data Backup & Recovery",
    "Cybersecurity",
    "Infrastructure Solutions",
    "Network Solutions",
  ],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});
// my form
const btnLabel = document.getElementById("btnLabel");
const popubClass = document.querySelector(".popub");
btnLabel.addEventListener("click", function (el) {
  el.preventDefault();
  const myForm = document.getElementById("my-form");
  const name = document.getElementById("name-input").value;
  const email = document.getElementById("email-input").value;
  const number = document.getElementById("number-input").value;
  const text = document.getElementById("text-input").value;
  const message = document.getElementById("textarea-input").value;
  const body =
    "name: " +
    name +
    "<br/>email: " +
    email +
    "<br/>number:" +
    number +
    " <br/> text: " +
    text +
    "<br/> message: " +
    message;
  if (
    name.trim() !== "" &&
    email.trim() !== "" &&
    number.trim() !== "" &&
    text.trim() !== "" &&
    message.trim() !== ""
  ) {
    Email.send({
      SecureToken: "e348e884-9ed9-4d86-aa77-7c7e832ba5b1",
      To: "ezz.rageb@gmail.com",
      From: "ezz.rageb@gmail.com",
      Subject: "This is the subject",
      Body: body,
    }).then(function () {
      myForm.reset();
      popubClass.classList.add("scale");
    });
  } else {
    // إذا كانت القيمة فارغة، قم بعرض رسالة خطأ أو اتخذ الإجراء الذي تروق لك
    alert("يرجى ملء الحقل قبل إرسال البيانات");
  }
});
const buttonPopub = document.getElementById("button-popub");
buttonPopub.addEventListener("click", function () {
  popubClass.classList.remove("scale");
});

// cv pic
// buttonCv = document.querySelector(".btn-cv");
// buttonCv.addEventListener("click", function () {
//   // قم بتحميل الصورة
//   var imageUrl = "+201060989119.pdf";
//   fetch(imageUrl)
//     .then((response) => response.blob())
//     .then((blob) => {
//       saveAs(blob, "Ezz-SaYed");
//     });
// });
// cv pic end
