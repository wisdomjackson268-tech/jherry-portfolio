/*
=========================================
 Jherry Portfolio Website
 Main JavaScript
 Part 3.1
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
      SELECTORS
    =========================================*/

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const navMenu = document.querySelector(".navbar-collapse");
    const menuToggle = document.querySelector(".navbar-toggler");

    const themeToggle = document.getElementById("theme-toggle");



    /*=========================================
      MOBILE MENU
    =========================================*/

    // Close mobile menu after clicking a link
    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (navMenu.classList.contains("show")) {

                const bsCollapse = bootstrap.Collapse.getInstance(navMenu);

                if (bsCollapse) {
                    bsCollapse.hide();
                }

            }

        });

    });



    /*=========================================
      CLOSE MENU WHEN CLICKING OUTSIDE
    =========================================*/

    document.addEventListener("click", (event) => {

        if (!navMenu || !menuToggle) return;

        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (
            navMenu.classList.contains("show") &&
            !clickedInsideMenu &&
            !clickedToggle
        ) {

            const bsCollapse = bootstrap.Collapse.getInstance(navMenu);

            if (bsCollapse) {
                bsCollapse.hide();
            }

        }

    });



    /*=========================================
      LIGHT / DARK MODE
    =========================================*/

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        if (themeToggle) {
            themeToggle.innerHTML =
                '<i class="bi bi-sun-fill"></i>';
        }

    }

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("dark-mode");

            const darkMode =
                document.body.classList.contains("dark-mode");

            localStorage.setItem(
                "theme",
                darkMode ? "dark" : "light"
            );

            themeToggle.innerHTML = darkMode
                ? '<i class="bi bi-sun-fill"></i>'
                : '<i class="bi bi-moon-stars-fill"></i>';

        });

    }



    /*=========================================
      SMOOTH SCROLL
    =========================================*/

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const href = this.getAttribute("href");

            if (!href.startsWith("#")) return;

            e.preventDefault();

            const target = document.querySelector(href);

            if (!target) return;

            const navbarHeight = navbar.offsetHeight;

            const targetPosition =
                target.offsetTop - navbarHeight;

            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        });

    });

});

/*=========================================
  STICKY NAVBAR
=========================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("navbar-scrolled");

    } else {

        navbar.classList.remove("navbar-scrolled");

    }

});



/*=========================================
  ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section[id]");

const activateNav = () => {

    const scrollY = window.pageYOffset;

    sections.forEach(section => {

        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute("id");

        const currentLink = document.querySelector(
            '.nav-link[href="#' + sectionId + '"]'
        );

        if (!currentLink) return;

        if (
            scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link =>
                link.classList.remove("active")
            );

            currentLink.classList.add("active");

        }

    });

};

window.addEventListener("scroll", activateNav);



/*=========================================
  SCROLL REVEAL
=========================================*/

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.2
    }

);

revealElements.forEach(element => {

    revealObserver.observe(element);

});

/*=========================================
BACK TO TOP
=========================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        backToTop.classList.add("show");

    }else{

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});



/*=========================================
TYPEWRITER
=========================================*/

const typingElement=document.getElementById("typing");

const words=[

    "Jherry",

    "Web Developer",

    "UI/UX Designer",

    "Creative Thinker"

];

let wordIndex=0;

let letterIndex=0;

let deleting=false;

function typeEffect(){

    const currentWord=words[wordIndex];

    if(!deleting){

        typingElement.textContent=currentWord.substring(0,letterIndex++);

        if(letterIndex>currentWord.length){

            deleting=true;

            setTimeout(typeEffect,1200);

            return;

        }

    }else{

        typingElement.textContent=currentWord.substring(0,letterIndex--);

        if(letterIndex<0){

            deleting=false;

            wordIndex=(wordIndex+1)%words.length;

        }

    }

    setTimeout(typeEffect,deleting?60:120);

}

typeEffect();



/*=========================================
COUNTER
=========================================*/

const counters=document.querySelectorAll(".counter");

const counterObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter=entry.target;

            const target=+counter.dataset.target;

            let count=0;

            const speed=target/120;

            function updateCounter(){

                count+=speed;

                if(count<target){

                    counter.innerText=Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText=target;

                }

            }

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

/*=========================================
    LIGHT / DARK MODE
=========================================*/

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");

    themeToggle.checked = true;

}

themeToggle.addEventListener("change",function(){

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(

        "theme",

        document.body.classList.contains("dark-mode")

        ? "dark"

        : "light"

    );

});

themeToggle.addEventListener("change", () => {

    document.body.classList.toggle("dark-mode");

    console.log(document.body.className);

});

/*=========================================
    SKILL ANIMATION
=========================================*/

const skillSection = document.querySelector(".skills");

const progressBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            progressBars.forEach(bar=>{

                const width = bar.style.width || window.getComputedStyle(bar).width;

                const target = bar.classList.contains("html") ? "98%" :
                               bar.classList.contains("css") ? "95%" :
                               bar.classList.contains("js") ? "90%" :
                               bar.classList.contains("php") ? "94%" :
                               bar.classList.contains("mysql") ? "90%" :
                               "96%";

                bar.style.width = target;

            });

            skillObserver.unobserve(skillSection);

        }

    });

});

skillObserver.observe(skillSection);

/*=========================================
        COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter");

const speed = 40;

const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            counters.forEach(counter=>{

                const update = ()=>{

                    const target = +counter.dataset.target;

                    const count = +counter.innerText;

                    const increment = Math.ceil(target/speed);

                    if(count<target){

                        counter.innerText = count + increment;

                        setTimeout(update,40);

                    }else{

                        counter.innerText = target;

                    }

                };

                update();

            });

            counterObserver.unobserve(entry.target);

        }

    });

});

counterObserver.observe(document.querySelector(".stats"));