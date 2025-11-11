// Función para el botón de cupones por correo
document.addEventListener('DOMContentLoaded', function () {
    const cuponBtn = document.getElementById('cupon-suscribirse');
    if (cuponBtn) {
        cuponBtn.addEventListener('click', function () {
            const nombre = document.getElementById('cupon-nombre').value.trim();
            const email = document.getElementById('cupon-email').value.trim();
            if (!nombre || !email) {
                showAlert('Por favor completa ambos campos.', 'danger');
                return;
            }
            if (!validateEmail(email)) {
                showAlert('Por favor ingresa un correo electrónico válido.', 'danger');
                return;
            }
            showAlert(`¡Gracias ${nombre}! Te enviaremos cupones a ${email}`, 'success');
            document.getElementById('cupon-nombre').value = '';
            document.getElementById('cupon-email').value = '';
        });
    }
});
document.getElementById('newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;



    // Limpiar formulario
    this.reset();
});

// Función para generar cupones
function generateCoupons() {
    console.log('Página cargada correctamente');
}

// Inicializar la página
document.addEventListener('DOMContentLoaded', function () {
    generateCoupons();
    console.log('JavaScript funcionando correctamente');
});

//validar mail
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(String(email).toLowerCase());
}

function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    document.body.appendChild(alert);
    setTimeout(() => {
        alert.remove();
    }, 3000);
}

const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;

        if (!validateEmail(email)) {
            showAlert('Por favor ingresa un correo electrónico válido.', 'danger');
            return;
        }

        showAlert(`¡Gracias ${nombre}! Te enviaremos cupones a ${email}`, 'success');
    });
}
// Insertar después del formulario
if (newsletterForm && typeof alertDiv !== 'undefined' && newsletterForm.parentNode) {
    newsletterForm.parentNode.insertBefore(alertDiv, newsletterForm.nextSibling);

    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (alertDiv && alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}
