let continuar = true;

while (continuar) {

    let numero = parseInt(prompt("Ingrese un número"));

    for (let i = 1; i <= 12; i++) {

        let resultado = numero * i;

        alert(numero + " x " + i + " = " + resultado);
    }

    continuar = confirm("¿Desea consultar otra tabla?");
}