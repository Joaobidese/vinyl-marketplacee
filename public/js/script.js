


const botao = document.getElementById("botao");

botao.addEventListener("click", async () => {

    const resposta = await fetch("/api/mensagem");

    const dados = await resposta.json();

    console.log(dados);

});