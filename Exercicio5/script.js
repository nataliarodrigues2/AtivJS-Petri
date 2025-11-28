function calcularValor() {

    // pega os valores que foram digitados
    let valor15 = Number(document.getElementById("valor15").value);
    let tempo = Number(document.getElementById("tempo").value);

    // faz os cálculos 
    let blocos = Math.ceil(tempo / 15);
    let total = blocos * valor15;

    // mostra o resultado na tela 
    document.getElementById("resposta").innerText =
        `Valor total à pagar: R$ ${total.toFixed(2)}`;
} 