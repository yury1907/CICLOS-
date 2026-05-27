let total = 0;

let continuar = true;

while (continuar) {

    let producto = prompt("Ingrese el nombre del producto");

    let precio = parseFloat(prompt("Ingrese el precio del producto"));

    total = total + precio;

    continuar = confirm("¿Desea comprar otro producto?");
}

if (total > 100000) {

    let descuento = total * 0.10;

    total = total - descuento;

    alert("Se aplicó un descuento del 10%");
}

alert("Total a pagar: $" + total);