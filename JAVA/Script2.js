document.addEventListener('DOMContentLoaded', () => {

    // ------------------------------------
    // 1. Lógica del Modo Oscuro
    // ------------------------------------
    const body = document.body;
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = darkModeToggle.querySelector('i');
    const localStorageKey = 'darkModeEnabled';

    /**
     * Aplica o remueve la clase 'dark' del body y actualiza el icono/localStorage.
     * @param {boolean} isEnabled - true para modo oscuro, false para modo claro.
     */
    const setDarkMode = (isEnabled) => {
        if (isEnabled) {
            body.classList.add('dark');
            darkModeIcon.classList.remove('fa-moon');
            darkModeIcon.classList.add('fa-sun');
            localStorage.setItem(localStorageKey, 'enabled');
        } else {
            body.classList.remove('dark');
            darkModeIcon.classList.remove('fa-sun');
            darkModeIcon.classList.add('fa-moon');
            localStorage.setItem(localStorageKey, 'disabled');
        }
    };

    /**
     * Inicializa el modo oscuro basado en localStorage o en la preferencia del sistema.
     */
    const initDarkMode = () => {
        const storedPreference = localStorage.getItem(localStorageKey);
        let shouldEnableDark = false;

        if (storedPreference === 'enabled') {
            shouldEnableDark = true;
        } else if (storedPreference === null) {
            // Auto-detecta si el sistema prefiere el modo oscuro
            shouldEnableDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }

        setDarkMode(shouldEnableDark);
    };

    // Inicializar al cargar la página
    initDarkMode();

    // Event Listener para el botón toggle
    darkModeToggle.addEventListener('click', () => {
        const isEnabled = body.classList.contains('dark');
        setDarkMode(!isEnabled);
    });

    // ------------------------------------
    // 2. Smooth Scroll para la Navegación
    // ------------------------------------

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });

                    // Cierra el navbar colapsable en móviles (Bootstrap JS)
                    const navbarCollapse = document.getElementById('navbarNav');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

    // ------------------------------------
    // 3. Formulario de Contacto (Simulación)
    // ------------------------------------
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Detiene el envío real

        // Simulación de envío con alerta simple
        const name = document.getElementById('name').value;
        alert(`¡Mensaje enviado por ${name}! ??\n\nPronto me pondré en contacto contigo.`);

        // Limpiar formulario
        contactForm.reset();
    });

});