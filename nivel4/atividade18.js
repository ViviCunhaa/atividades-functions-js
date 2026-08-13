function criarMensagem(nome, curso) {
    return `Olá, ${nome}! Você está matriculada no curso de dança.${curso}`;
}
let nome= "victoria";
let curso= " jazz";

console.log(criarMensagem(nome, curso));