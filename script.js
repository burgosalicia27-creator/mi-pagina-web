// Validación del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario-contacto');
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const motivoInput = document.getElementById('motivo');
    const mensajeInput = document.getElementById('mensaje');

    // Función para mostrar errores
    function mostrarError(campo, mensaje) {
        const errorElement = document.getElementById(`error-${campo}`);
        errorElement.textContent = mensaje;
        errorElement.style.display = 'block';
    }

    // Función para limpiar errores
    function limpiarError(campo) {
        const errorElement = document.getElementById(`error-${campo}`);
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }

    // Validación en tiempo real
    nombreInput.addEventListener('input', function() {
        if (nombreInput.value.trim().length < 2) {
            mostrarError('nombre', 'El nombre debe tener al menos 2 caracteres');
        } else {
            limpiarError('nombre');
        }
    });

    emailInput.addEventListener('input', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            mostrarError('email', 'Por favor ingresa un email válido');
        } else {
            limpiarError('email');
        }
    });

    motivoInput.addEventListener('change', function() {
        if (motivoInput.value === '') {
            mostrarError('motivo', 'Por favor selecciona un motivo');
        } else {
            limpiarError('motivo');
        }
    });

    mensajeInput.addEventListener('input', function() {
        if (mensajeInput.value.trim().length < 10) {
            mostrarError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
        } else {
            limpiarError('mensaje');
        }
    });

    // Validación al enviar el formulario
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let esValido = true;

        // Validar nombre
        if (nombreInput.value.trim().length < 2) {
            mostrarError('nombre', 'El nombre debe tener al menos 2 caracteres');
            esValido = false;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            mostrarError('email', 'Por favor ingresa un email válido');
            esValido = false;
        }

        // Validar motivo
        if (motivoInput.value === '') {
            mostrarError('motivo', 'Por favor selecciona un motivo');
            esValido = false;
        }

        // Validar mensaje
        if (mensajeInput.value.trim().length < 10) {
            mostrarError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
            esValido = false;
        }

        // Si todo es válido, mostrar mensaje de éxito
        if (esValido) {
            alert('¡Mensaje enviado correctamente! Te contactaré pronto.');
            formulario.reset();
            
            // Limpiar todos los mensajes de error
            limpiarError('nombre');
            limpiarError('email');
            limpiarError('motivo');
            limpiarError('mensaje');
        }
    });

    // Efectos interactivos adicionales
    const elementosInteractivos = document.querySelectorAll('.lista-hobbies li, .lista-tareas li, .red-social');
    
    elementosInteractivos.forEach(elemento => {
        elemento.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        elemento.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Animación de carga suave para las secciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Aplicar animación a todas las secciones
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Función para mostrar la hora actual
function mostrarHoraActual() {
    const ahora = new Date();
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return ahora.toLocaleDateString('es-ES', opciones);
}

// Mostrar hora actual en el header si se desea
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header .container');
    const fechaElement = document.createElement('p');
    fechaElement.style.marginTop = '1rem';
    fechaElement.style.opacity = '0.8';
    fechaElement.textContent = `Hoy es ${mostrarHoraActual()}`;
    header.appendChild(fechaElement);
});