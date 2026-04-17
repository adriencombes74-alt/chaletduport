/* =============================================
   LE CHALET DU PORT — JavaScript
   Navigation, scroll reveals, form validation
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ── Navigation scroll effect ──
    const nav = document.getElementById('nav');
    const heroSection = document.getElementById('hero');

    const handleNavScroll = () => {
        const scrollY = window.scrollY;
        if (scrollY > 60) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // ── Mobile navigation toggle ──
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ── Scroll reveal animations ──
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animation slightly based on position
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── Smooth scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Set minimum date on reservation form to today ──
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }

    // ── Reservation form handling ──
    const form = document.getElementById('reservationForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate Tuesday closure
            const dateVal = dateInput.value;
            if (dateVal) {
                const selectedDate = new Date(dateVal + 'T00:00:00');
                if (selectedDate.getDay() === 2) {
                    alert('Désolé, le restaurant est fermé le mardi. Veuillez choisir un autre jour.');
                    dateInput.focus();
                    return;
                }
            }

            // Validate phone format
            const phoneInput = document.getElementById('telephone');
            const phoneVal = phoneInput.value.replace(/\s/g, '');
            if (phoneVal.length < 10) {
                alert('Veuillez saisir un numéro de téléphone valide.');
                phoneInput.focus();
                return;
            }

            // Simulate submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Envoi en cours…</span>';

            setTimeout(() => {
                form.style.display = 'none';
                formSuccess.classList.add('visible');
            }, 1200);
        });
    }

    // ── Hero parallax (subtle) ──
    const heroImg = document.getElementById('heroImg');
    if (heroImg) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroImg.style.transform = `scale(${1.05 + scrollY * 0.0001}) translateY(${scrollY * 0.15}px)`;
            }
        }, { passive: true });
    }

    // ── Active nav link highlight ──
    const sections = document.querySelectorAll('section[id]');
    const navLinkItems = document.querySelectorAll('.nav__links a:not(.nav__cta)');

    const highlightNav = () => {
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinkItems.forEach(link => {
                    link.style.opacity = link.getAttribute('href') === `#${id}` ? '1' : '';
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // ── Menu tab switching ──
    const menuTabs = document.querySelectorAll('.menu__tab');
    const menuPanels = document.querySelectorAll('.menu__panel');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Update active tab
            menuTabs.forEach(t => t.classList.remove('menu__tab--active'));
            tab.classList.add('menu__tab--active');

            // Update visible panel
            menuPanels.forEach(panel => {
                panel.classList.remove('menu__panel--active');
                if (panel.id === `panel-${targetTab}`) {
                    panel.classList.add('menu__panel--active');
                }
            });
        });
    });

});
