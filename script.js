/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

/*===== LOGO SOCIALS SHOW / HIDE =====*/
const navLogoBtn = document.getElementById('nav-logo-btn'),
    logoSocials = document.getElementById('logo-socials')

if (navLogoBtn && logoSocials) {
    navLogoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        logoSocials.classList.toggle('show-socials');
    })
}

// Close the social popup if user clicks outside of it
window.addEventListener('click', (e) => {
    if (logoSocials && logoSocials.classList.contains('show-socials') && e.target !== navLogoBtn && !navLogoBtn.contains(e.target) && e.target !== logoSocials && !logoSocials.contains(e.target)) {
        logoSocials.classList.remove('show-socials');
    }
})

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive() {
    const scrollY = window.pageYOffset

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        } else {
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
    const nav = document.getElementById('header')
    // When the scroll is greater than 80 viewport height, add the scroll-header class to the header tag
    if (this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if (this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'fa-sun' // The icon class we want to toggle (sun)
// Note: The HTML starts with fa-moon. We toggle fa-sun. 
// However, to strictly switch, we should toggle both or handle it better.
// Let's stick to the user's request: Dark Mode -> Sun Icon, Light Mode -> Moon Icon.

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'

// We validate if the user previously chose a topic
if (selectedTheme) {
    // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
    // If dark mode is selected, we want the SUN icon to show. 
    // If light mode is selected, we want the MOON icon to show.
    if (selectedTheme === 'dark') {
        themeButton.classList.remove('fa-moon')
        themeButton.classList.add('fa-sun')
    } else {
        themeButton.classList.add('fa-moon')
        themeButton.classList.remove('fa-sun')
    }
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)

    // Toggle icons
    themeButton.classList.toggle('fa-moon')
    themeButton.classList.toggle('fa-sun')

    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', themeButton.classList.contains('fa-moon') ? 'fa-moon' : 'fa-sun')
})

/*==================== CONTACT FORM VALIDATION ====================*/
const contactForm = document.querySelector('.contact__form');
const contactName = document.querySelector('.contact__form-input[placeholder="Insert your name"]');
const contactEmail = document.querySelector('.contact__form-input[placeholder="Insert your email"]');
const contactProject = document.querySelector('.contact__form-input[placeholder="Write your project"]');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Simple validation
        if (contactName.value === '' || contactEmail.value === '' || contactProject.value === '') {
            isValid = false;
            alert('Please fill in all fields');
        }

        if (isValid) {
            // Visualize success
            alert('Message sent successfully! (Demo)');
            contactForm.reset();
        }
    });
}

/*==================== QUALIFICATION TABS ====================*/
// const tabs = document.querySelectorAll('[data-target]'),
//       tabContents = document.querySelectorAll('[data-content]')

// tabs.forEach(tab => {
//     tab.addEventListener('click', () => {
//         const target = document.querySelector(tab.dataset.target)

//         tabContents.forEach(tabContent => {
//             tabContent.classList.remove('qualification__active')
//         })
//         target.classList.add('qualification__active')

//         tabs.forEach(t => {
//             t.classList.remove('qualification__active')
//         })
//         tab.classList.add('qualification__active')
//     })
// })

/*==================== PROJECT MODAL ====================*/
const projectModal = document.getElementById('project-modal'),
    openModalBtn = document.getElementById('open-project-modal'),
    closeModalBtn = document.getElementById('project-modal-close');

if (openModalBtn && projectModal && closeModalBtn) {
    // Open modal
    openModalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        projectModal.classList.add('active-modal');
    });

    // Close modal
    closeModalBtn.addEventListener('click', () => {
        projectModal.classList.remove('active-modal');
    });

    // Close modal when clicking completely outside of the modal content
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.remove('active-modal');
        }
    });
}
