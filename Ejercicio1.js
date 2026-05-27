alert("NÚMEROS PRIMOS DEL 1 AL 50");

for (let numero = 2; numero <= 50; numero++) {

    let primo = true;

    for (let i = 2; i < numero; i++) {

        if (numero % i === 0) {
            primo = false;
        }
    }

    if (primo) {
        alert("Número primo: " + numero);
    }
}