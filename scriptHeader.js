document.addEventListener('DOMContentLoaded', () => {

    // 1. Redirección del Logo a la Página Principal
    const btnHome = document.getElementById('btnHome');
    if (btnHome) {
        btnHome.addEventListener('click', (e) => {
            e.preventDefault(); // Evita el comportamiento por defecto del enlace interno <a>
            window.location.href = 'PantallaPrincipal.html';
        });
    }

    // 2. Redirección al Inicio de Sesión
    const btnCuenta = document.getElementById('btnCuenta');
    if (btnCuenta) {
        btnCuenta.addEventListener('click', () => {
            window.location.href = 'InicioSesion.html';
        });
    }

    // 3. Redirección al Carrito de Compras
    const btnCarrito = document.getElementById('btnCarrito');
    if (btnCarrito) {
        btnCarrito.addEventListener('click', () => {
            window.location.href = 'Carrito.html'; // Asegúrate de que este sea el nombre de tu archivo del carrito
        });
    }

});