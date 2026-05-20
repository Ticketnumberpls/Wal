
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
    const inputs = form.querySelectorAll(".FormControl");

    // Objeto con las reglas de mensajes personalizados
    const mensajesError = {
        userName: {
            valueMissing: "Escribe tu nombre.",
            tooShort: "El nombre debe tener al menos 2 caracteres."
        },
        userLastName: {
            valueMissing: "Escribe tu primer apellido.",
            tooShort: "El apellido debe tener al menos 2 caracteres."
        },
        userPhone: {
            patternMismatch: "Introduce un número de teléfono válido a 10 dígitos."
        },
        userPassword: {
            valueMissing: "Crea una contraseña.",
            tooShort: "La contraseña debe tener al menos 8 caracteres."
        }
    };

    // Función que evalúa el estado del input y renderiza el texto
    function validarCampo(input) {
        // Buscamos el span de error dentro de su respectivo FormGroup
        const formGroup = input.closest(".FormGroup");
        const errorSpan = formGroup.querySelector(".ErrorMessage");
        
        if (!errorSpan) return;

        if (input.validity.valid) {
            errorSpan.textContent = "";
        } else {
            const id = input.id;
            if (input.validity.valueMissing && mensajesError[id]?.valueMissing) {
                errorSpan.textContent = mensajesError[id].valueMissing;
            } else if (input.validity.tooShort && mensajesError[id]?.tooShort) {
                errorSpan.textContent = mensajesError[id].tooShort;
            } else if (input.validity.patternMismatch && mensajesError[id]?.patternMismatch) {
                errorSpan.textContent = mensajesError[id].patternMismatch;
            } else {
                errorSpan.textContent = "Este campo contiene un error.";
            }
        }
    }

    // Escuchamos en tiempo real ("input") y al perder el foco ("blur")
    inputs.forEach(input => {
        input.addEventListener("input", () => validarCampo(input));
        input.addEventListener("blur", () => validarCampo(input));
    });

    // Control extra: Si intentan dar "Continuar" con errores, frena el envío
    form.addEventListener("submit", (e) => {
        let esValido = true;
        inputs.forEach(input => {
            validarCampo(input);
            if (!input.validity.valid) {
                esValido = false;
                // Forzamos el estado visual de error si el usuario no interactuó con él
                input.classList.add('interacted'); 
            }
        });

        if (!esValido) {
            e.preventDefault();
        }
    });

    // --- Bonus: Funcionalidad del botón Mostrar/Ocultar contraseña ---
    const togglePasswordBtn = document.querySelector(".BtnTogglePassword");
    const passwordInput = document.getElementById("userPassword");

    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener("click", () => {
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                togglePasswordBtn.textContent = "Ocultar";
            } else {
                passwordInput.type = "password";
                togglePasswordBtn.textContent = "Mostrar";
            }
        });
    }

    const authForm = document.querySelector('.AuthForm');

    if (authForm) {
        authForm.addEventListener('submit', (event) => {
            // Prevenimos el comportamiento por defecto del formulario para controlar el flujo
            event.preventDefault();

            const identityInput = document.getElementById('identityField').value;

            // Aquí podrías agregar validaciones en el futuro si lo necesitas
            if (identityInput.trim() !== "") {
                // Redirige a la segunda pantalla del inicio de sesión
                window.location.href = 'InicioSesion2.html';
            }
        });
    }

});
