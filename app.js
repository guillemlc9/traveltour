// slider images array
const sliderImgs = ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg", "img5.jpg", "img6.jpg"];
const sliderImage = document.querySelector('.background-image');
const sliderGrids = [...document.querySelectorAll('.grid-item')];

if (sliderImage && sliderGrids.length) {
    let currentImage = 0;

    const changeSliderImage = () => {
        sliderGrids.forEach((gridItem, index) => {

            setTimeout(() => {

                gridItem.classList.remove('hide');

                setTimeout(() => {
                    if (index === sliderGrids.length - 1) {
                        currentImage = currentImage >= sliderImgs.length - 1 ? 0 : currentImage + 1;
                        sliderImage.src = `img/${sliderImgs[currentImage]}`;

                        sliderGrids.forEach((item, i) => {
                            setTimeout(() => {
                                item.classList.add('hide');
                            }, i * 100);
                        });
                    }
                }, 100);
            }, index * 100);
        });
    };
    setInterval(changeSliderImage, 5000);
}

// Comportament intel·ligent de la barra de navegació amb el scroll
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Lògica per canviar el fons de la barra
    if (scrollTop > 100) {
        navbar.classList.add('bg');
    } else {
        navbar.classList.remove('bg');
    }

    // Lògica per amagar/mostrar la barra
    if (scrollTop > lastScrollTop && scrollTop > navbar.offsetHeight) {
        // Scroll cap a baix: amaga la barra
        navbar.classList.add('navbar-hidden');
    } else {
        // Scroll cap a dalt: mostra la barra
        navbar.classList.remove('navbar-hidden');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Codi que s'executa un cop la pàgina s'ha carregat completament
window.addEventListener('load', () => {
    // 1. Inicialitza la llibreria d'animacions (AOS) si està disponible
    if (window.AOS) {
        AOS.init();
    }

    // 2. Lògica per al menú d'hamburguesa en mòbils
    const navToggle = document.querySelector('.nav-toggle');
    const linksContainer = document.querySelector('.links-container');
    const languageSwitcher = document.querySelector('.language-switcher');

    if (navToggle && linksContainer) {
        // Comprova si el language switcher existeix abans de clonar-lo
        if (languageSwitcher) {
            const mobileLangSwitcher = languageSwitcher.cloneNode(true);
            mobileLangSwitcher.classList.add('mobile-lang-switcher'); // <-- AFEGEIX AQUESTA LÍNIA
            linksContainer.appendChild(mobileLangSwitcher);
        }

        const closeMobileMenu = () => {
            linksContainer.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        };
        
        navToggle.addEventListener('click', () => {
                        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            const nextState = !isExpanded;
            navToggle.setAttribute('aria-expanded', String(nextState));
            linksContainer.classList.toggle('active', nextState);
            navToggle.classList.toggle('active', nextState);
        });

        linksContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 768) {
                    closeMobileMenu();
                }
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                closeMobileMenu();
            }
        });
    }

    // 3. Ressalta l'enllaç de navegació de la pàgina activa
    const navLinks = document.querySelectorAll('.links-container .link-item a');
    const currentURL = window.location.href;

    navLinks.forEach(link => {
        if (link.href === currentURL) {
            link.classList.add('active');
        }
    });
});