// Exercício 1

// Preço do produto
let preco = 100; // exemplo: R$100

// Percentual de desconto
let desconto = 15;

// Cálculo do desconto
let valorDesconto = preco * (desconto / 100);

// Preço final
let precoFinal = preco - valorDesconto;

// Resultado
console.log("Preço original: R$ " + preco.toFixed(2));
console.log("Desconto: " + desconto + "%");
console.log("Preço final com desconto: R$ " + precoFinal.toFixed(2));

// Exercício 2

// Conversor de Celsius para Fahrenheit

// Temperatura em Celsius
let celsius = 25;

// Fórmula de conversão
let fahrenheit = (celsius * 9 / 5) + 32;

// Exibindo o resultado
console.log("Temperatura em Celsius:", celsius);
console.log("Temperatura em Fahrenheit:", fahrenheit);

// Exercício 3

// Usuário e senha cadastrados no sistema
let usuarioCorreto = "admin";
let senhaCorreta = "1234";

// Dados digitados pelo usuário
let usuario = ("Digite o usuário:");
let senha = ("Digite a senha:");

// Verificação
if (usuario === usuarioCorreto && senha === senhaCorreta) {
    ("Login realizado com sucesso!");
} else {
    alert("Usuário ou senha incorretos.");
}

// Exercício 4

// Sistema de Notas de Alunos

// notas do aluno
let nota1 = 8;
let nota2 = 6;
let nota3 = 7;
let nota4 = 5;

// cálculo da média
let media = (nota1 + nota2 + nota3 + nota4) / 4;

// mostrar média
console.log("Média:", media);

// verificar situação do aluno
if (media >= 7) {
    console.log("Situação: Aprovado");
} else if (media >= 5) {
    console.log("Situação: Recuperação");
} else {
    console.log("Situação: Reprovado");
}