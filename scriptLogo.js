document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionar el contenedor del logo por su ID
    const logoButton = document.getElementById('btnLogo');

    // Verificar que el elemento exista en la página para evitar errores
    if (logoButton) {
        logoButton.addEventListener('click', () => {
            // Redirigir a la pantalla principal
            window.location.href = 'PantallaPrincipal.html';
        });
    }

});