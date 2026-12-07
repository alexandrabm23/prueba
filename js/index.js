const mensaje = document.getElementById('mensaje');
let modoOscuro = false;

mensaje.addEventListener('click', () => {
    modoOscuro = !modoOscuro;
    
    if (modoOscuro) {
        document.body.style.backgroundColor = '#1e1e2e';
        document.body.style.color = '#ffffff';
    } else {
        document.body.style.backgroundColor = '#f4f4f9';
        document.body.style.color = '#333333';
    }
});