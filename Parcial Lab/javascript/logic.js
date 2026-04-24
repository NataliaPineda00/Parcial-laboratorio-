const formulario = document.getElementById("formNotas");

if(formulario) {
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const nota3 = document.getElementById("nota3");
const nota4 = document.getElementById("nota4");
const promedio = document.getElementById("promedio");
const status = document.getElementById("status");

formulario.addEventListener("submit", function(valido){
    valido.preventDefault();


const valor1 = nota1.value.trim();
const valor2 = nota2.value.trim();
const valor3 = nota3.value.trim();
const valor4 = nota4.value.trim();

if (valor1 === '' || valor2 === '' || valor3 === '' || valor4 === ''){
    alert('¡Todos los campos deben estar llenos!');
    mensaje.textContent = "¡Todos los campos deben estar llenos!"
    return false;
};

const Num1 = Number (valor1);
const Num2 = Number (valor2);
const Num3 = Number (valor3);
const Num4 = Number (valor4);

if (isNaN(Num1) || isNaN(Num2) || isNaN(Num3) || isNaN(Num4)){
    mensaje.textContent = "¡Todas las notas deben ser numeros";
    return false;
}

if (
    Num1 < 0  || Num1 > 100 ||
    Num2 < 0  || Num2 > 100 ||
    Num3 < 0  || Num3 > 100 ||
    Num4 < 0  || Num4 > 100 
) {
    mensaje.textContent = "¡Las notas deben de estar entre el rango de 1 a 100!";
    return false;
}

const promedio = (Num1 + Num2 + Num3 + Num4) / 4;
const promediototal = Math.floor = (promedio);

let status = '';
if(promediototal >= 90 && promediototal <= 100){
    status = 'A';
} else if (promediototal >= 70 && promediototal <= 89){
    status = 'B';
} else if (promediototal >= 60 && promediototal <= 69) {
    status = 'C';
} else if (promediototal >= 50 && promediototal <= 59) {
    status = 'D';
} else {
    status = 'E'
}

alert ('Su promedio es: ' + promediototal + 'Su clasificacion es: ' + status);

promedio.textContent = 'Su promedio es: ' + promediototal;
status.textContent = 'clasificado en: ' + status;
});
}