 const form = document.getElementById("contactForm");

    form.addEventListener("submit", function(e){
      e.preventDefault();

      alert("Message sent successfully!");
      form.reset();
    });

    // Active nav link on scroll

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

      let current = "";

      sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href").includes(current)){
          link.classList.add("active");
        }
      });
    });
    // WATER RIPPLE EFFECT

const hero = document.querySelector(".hero");

hero.addEventListener("click", function(e){

  const ripple = document.createElement("span");

  ripple.classList.add("ripple");

  const rect = hero.getBoundingClientRect();

  const size = 120;

  ripple.style.width = size + "px";
  ripple.style.height = size + "px";

  ripple.style.left =
    e.clientX - rect.left - size / 2 + "px";

  ripple.style.top =
    e.clientY - rect.top - size / 2 + "px";

  hero.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 1000);
});

const words = [
  "Web Developer",
  "Frontend Engineer",
  "UI/UX Designer",
  "JavaScript Expert"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.querySelector(".typing");

function type(){

  currentWord = words[i];

  if(isDeleting){
    typing.textContent =
      currentWord.substring(0, j--);
  }else{
    typing.textContent =
      currentWord.substring(0, j++);
  }

  if(!isDeleting && j === currentWord.length){
    isDeleting = true;

    setTimeout(type, 1200);
    return;
  }

  if(isDeleting && j === 0){
    isDeleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();