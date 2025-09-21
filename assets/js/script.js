
    document.addEventListener('DOMContentLoaded', function() {
        const sidebarToggle = document.getElementById('sidebarToggle');
        const mainNav = document.getElementById('mainNav');
        const overlay = document.getElementById('overlay');

        if (sidebarToggle && mainNav && overlay) {
            // Función para abrir/cerrar el menú
            function toggleMenu() {
                mainNav.classList.toggle('active');
                overlay.classList.toggle('active');
            }

            // Evento para el botón de toggle
            sidebarToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleMenu();
            });

            // Cerrar el menú al hacer clic en el overlay
            overlay.addEventListener('click', function() {
                toggleMenu();
            });

            // Cerrar el menú al hacer clic en un enlace del menú (opcional)
            const navLinks = mainNav.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    toggleMenu();
                });
            });
        }
    });
