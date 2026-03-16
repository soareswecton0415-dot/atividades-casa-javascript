// Exercício 1

// pedir a temperatura
let temperatura = 20;
 
// classificação
if (temperatura < 15) {
    console.log("Frio");
} 
else if (temperatura >= 15 && temperatura <= 25) {
    console.log("Agradável");
} 
else if (temperatura >= 26 && temperatura <= 35) {
    console.log("Quente");
} 
else if (temperatura > 35) {
    console.log("Muito Quente");
}

// Exercício 2
let idade = 20;

if (idade >= 18) {
    console.log("A pessoa é maior de idade");
} else {
    console.log("A pessoa é menor de idade");
}
 
// Exercício 3

let salario = 2700;
let novoSalario;
 
if (salario <= 2000) {
    novoSalario = salario + (salario * 0.10);
} else if (salario <= 5000) {
    novoSalario = salario + (salario * 0.07);
} else {
    novoSalario = salario + (salario * 0.05);
}
 
console.log("O novo salário é: R$ " + novoSalario.toFixed(2));
