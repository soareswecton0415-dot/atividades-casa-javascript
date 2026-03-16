// Exercício 1
let tarefas = ["Lavar louça", "Varrer a casa", "Arrumar a cama", "Tirar o lixo"];
 
for (let i = 0; i < tarefas.length; i++) {
    console.log((i + 1) + " - " + tarefas[i]);
}
 
// Exercício 2
for (let i = 5; i >= 1; i--) {
    console.log(i);
}

console.log("ALARME TOCANDO !");


// Exercício 3
let moedas = 10;
let total = 0;

for (let i = 1; i <= moedas; i++) {
    total = total + 1;
}

console.log("Quantidade de moedas" + moedas);
console.log("Valor total: R$" + total + ",00");