const usuarioCorrecto = "admin";
const contraseñaCorrecta = "1234";

let intentos = 0;
let acceso = false;

while (intentos < 3 && acceso === false) {

    let usuario = prompt("Ingrese usuario");
    let contraseña = prompt("Ingrese contraseña");

    if (usuario === usuarioCorrecto && contraseña === contraseñaCorrecta) {

        acceso = true;

        alert("Bienvenido");

    } else {

        intentos++;

        alert("Datos incorrectos");
    }
}

if (acceso === false) {

    alert("Acceso denegado");
}