const input = document.getElementById('meuInput');
const btnExibir = document.getElementById('meuBotao');
const mensagem = document.getElementById('exibirMsg');

 btnExibir.addEventListener("click", () => {

    const nomeDigitado = input.value;

    if (nomeDigitado) {
        mensagem.innerText = `Olá, ${nomeDigitado}! Bem-vindo.`;
    } else {
        mensagem.innerText = "Por favor, digite um nome.";
    }
});