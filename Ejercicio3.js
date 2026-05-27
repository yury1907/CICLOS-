const saldoInicial = 500000;

let saldo = saldoInicial;

let continuar = true;

while (continuar) {

    let retiro = parseInt(prompt("Saldo disponible: $" + saldo + "\nIngrese el valor a retirar"));

    if (retiro <= saldo) {

        saldo = saldo - retiro;

        alert("Retiro exitoso\nNuevo saldo: $" + saldo);

    } else {

        alert("Error: fondos insuficientes");
    }

    continuar = confirm("¿Desea realizar otro retiro?");
}