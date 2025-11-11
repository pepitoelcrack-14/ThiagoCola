// Contact form submission using EmailJS (https://www.emailjs.com/) as an example
// Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_USER_ID with your actual EmailJS info

// Uncomment and setup EmailJS to make the form functional
/*
(function(){
    emailjs.init("YOUR_USER_ID");
})();
*/

document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'Enviando...';

    // Datos del formulario
    const nombre = this.nombre.value;
    const email = this.email.value;
    const mensaje = this.mensaje.value;

    // Simulación de envío (reemplaza esto con integración real, por ejemplo EmailJS)
    setTimeout(() => {
        status.textContent = '¡Mensaje enviado! Nos contactaremos pronto.';
        this.reset();
    }, 1500);

    // Ejemplo de integración con EmailJS:
    /*
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        from_name: nombre,
        from_email: email,
        message: mensaje
    })
    .then(
        function(response) {
            status.textContent = '¡Mensaje enviado! Nos contactaremos pronto.';
            document.getElementById('contactForm').reset();
        },
        function(error) {
            status.textContent = 'Error al enviar. Probá de nuevo más tarde.';
        }
    );
    */
});