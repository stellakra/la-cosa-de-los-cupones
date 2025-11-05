document.getElementById('newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    // ✅ CORREGIDO: Usar backticks `` en lugar de comillas simples ''
    alert(`¡Gracias ${name}! Te enviaremos cupones a ${email}`);
    
    // Limpiar formulario
    this.reset();
});

// Función para generar cupones
function generateCoupons() {
    console.log('Página cargada correctamente');
    // Aquí puedes agregar más funcionalidades si necesitas
}

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    generateCoupons();
    console.log('JavaScript funcionando correctamente');
});