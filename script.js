// Declare noisePollution app
const noisePollution = {};

// Select elements for menu & footer functions
noisePollution.menuOpen = document.querySelector('.menuOpen');
noisePollution.menuOpenP = document.querySelector('.menuOpenP');
noisePollution.menuLink = document.querySelectorAll('.menuLink');
noisePollution.footerP = document.querySelector('.footerP');

// Show/hide mobile menu function
noisePollution.mobileMenu = (eventType) => {
    noisePollution.menuOpen.addEventListener(eventType, function(){
        if (noisePollution.menuLink[0].className === 'menuLink hideMenu') {
            noisePollution.menuOpenP.innerText = 'Close Menu';
            for (let i=0; i < noisePollution.menuLink.length; i++) {
                noisePollution.menuLink[i].className = 'menuLink showMenu';
            }
        } else if (noisePollution.menuLink[0].className === 'menuLink showMenu') {
            noisePollution.menuOpenP.innerText = 'Menu';
            for (let i=0; i < noisePollution.menuLink.length; i++) {
                noisePollution.menuLink[i].className = 'menuLink hideMenu';
            }        
        }
    });
}

// Footer Year function
noisePollution.footerYear = () => {
    let currentYear = new Date().getFullYear();
    noisePollution.footerP.innerHTML = `© Noise Pollution Rock School / Matt Ellis, ${currentYear}`;
}

// Formspree code to clear contact form after submission
noisePollution.formspreeClear = () => {
    window.onbeforeunload = () => {
        for(const form of document.getElementsByTagName('form')) {
          form.reset();
        }
    }
}

// Quote slider function
noisePollution.quoteSlider = () => {
    const slides = document.querySelectorAll('.quoteSlide');
    const dotsBox = document.querySelector('.quoteDots');
    const slider = document.querySelector('.quoteSlider');
    if (!slides.length) return;

    let current = 0;
    let timer;

    // Build one dot button per quote
    const dots = [...slides].map((slide, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Show quote ${i + 1}`);
        dot.addEventListener('click', () => {
            showSlide(i);
            restart();
        });
        dotsBox.appendChild(dot);
        return dot;
    });

    const showSlide = (index) => {
        slides[current].classList.remove('activeQuote');
        dots[current].classList.remove('activeDot');
        current = index;
        slides[current].classList.add('activeQuote');
        dots[current].classList.add('activeDot');
    };

    let hovered = false;
    let focused = false;

    const next = () => showSlide((current + 1) % slides.length);
    const stop = () => clearInterval(timer);
    const start = () => {
        stop(); // always clear first so only one timer ever runs
        if (!hovered && !focused) {
            timer = setInterval(next, 5000);
        }
    };
    const restart = start;

    // Pause while hovered or focused so people can finish reading
    slider.addEventListener('mouseenter', () => { hovered = true; stop(); });
    slider.addEventListener('mouseleave', () => { hovered = false; start(); });
    slider.addEventListener('focusin', (e) => {
        // Only pause for keyboard focus, not mouse clicks on the dots
        if (!e.target.matches(':focus-visible')) return;
        focused = true;
        stop();
    });    slider.addEventListener('focusout', (e) => {
        // Ignore focus moving between dots inside the slider
        if (slider.contains(e.relatedTarget)) return;
        focused = false;
        start();
    });

    showSlide(0);
    start();
}

// Initialize noisePollution
noisePollution.init = () => {

    // Call all functions
    noisePollution.footerYear();
    noisePollution.formspreeClear();
    noisePollution.mobileMenu('click');
    noisePollution.mobileMenu('keypress');
    noisePollution.quoteSlider();
}

// Call noisePollution initialization
noisePollution.init();