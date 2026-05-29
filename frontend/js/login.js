const formulario = document.getElementById('form-login');

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const correo = document.getElementById('correo').value;
    const password = document.getElementById('password').value;

    try {

        const respuesta = await fetch('http://localhost:3004/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correo,
                password
            })
        });

        const data = await respuesta.json();

        if (data.ok) {

            localStorage.setItem('token', data.token);
            localStorage.setItem('usuario', JSON.stringify(data.usuario));

            window.location.href = 'dashboard.html';

        } else {

            alert(data.mensaje || 'Error al iniciar sesión');
        }

    } catch (error) {

        console.error(error);
        alert('Error al iniciar sesión');
    }
});