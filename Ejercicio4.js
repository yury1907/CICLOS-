for (let estudiante = 1; estudiante <= 5; estudiante++) {

    alert("Estudiante " + estudiante);

    let nota1 = parseFloat(prompt("Ingrese nota 1"));
    let nota2 = parseFloat(prompt("Ingrese nota 2"));
    let nota3 = parseFloat(prompt("Ingrese nota 3"));

    let promedio = (nota1 + nota2 + nota3) / 3;

    alert("Promedio: " + promedio);

    if (promedio >= 3.0) {

        alert("Aprueba");

    } else {

        alert("Reprueba");
    }
}